import { useState, useCallback, useEffect, useRef } from 'react';

const SERVICE_UUID = "19b10000-e8f2-537e-4f6c-d104768a1214";
const TX_CHAR_UUID = "19b10001-e8f2-537e-4f6c-d104768a1214";
const RX_CHAR_UUID = "19b10002-e8f2-537e-4f6c-d104768a1214";

const BATTERY_SERVICE = "battery_service";
const BATTERY_LEVEL_CHAR = "battery_level";

export function useAceSenseBLE(onStrokeReceived) {
    const [device, setDevice] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [batteryLevel, setBatteryLevel] = useState(null);

    const strokeCallbackRef = useRef(onStrokeReceived);
    const intentionalDisconnectRef = useRef(false);

    const txCharRef = useRef(null);
    const rxCharRef = useRef(null);
    const notificationHandlerRef = useRef(null);
    const reconnectingRef = useRef(false);
    const reconnectTimerRef = useRef(null);

    useEffect(() => {
        strokeCallbackRef.current = onStrokeReceived;
    }, [onStrokeReceived]);

    const parseStroke = (payload) => {
        const parts = payload.trim().split('|');
        const seqId = parts.length > 0 ? parseInt(parts[0], 10) : 0;
        const data = parts.length > 1 ? parts[1] : '';
        const deltaMs = parts.length > 2 ? parseInt(parts[2], 10) : 0;

        const dataParts = data.split(' ');
        const code = dataParts[0] || '';
        const speedRaw = dataParts[1] || '0';
        const speed = parseInt(speedRaw, 10) || 0;
        const rallyId = parseInt(dataParts[2], 10) || 1;
        const sweetSpot = dataParts[3] !== undefined ? parseInt(dataParts[3], 10) : null;

        let side = code.startsWith('BH') ? 'Bekhend' : 'Forhend';
        let type = 'Úder';

        /* [WIP - SERVIS A SMEČ] Mapování pro nadhlavové údery (zatím zakomentováno)
        if (code.startsWith('BH')) {
            side = 'Bekhend';
        } else if (code.startsWith('SE')) {
            side = 'Servis';
            type = '';
        } else if (code.startsWith('SM')) {
            side = 'Smeč';
            type = '';
        } else {
            side = 'Forhend';
        }
        */

        if (code.includes('-T')) type = 'Topspin';
        else if (code.includes('-S')) type = 'Slice';
        else if (code.includes('-V')) type = 'Volej';

        const realStrokeDate = new Date(Date.now() - deltaMs);

        return {
            id: seqId,
            rallyId: rallyId,
            realDate: realStrokeDate,
            timestamp: realStrokeDate.toLocaleTimeString('cs-CZ'),
            side,
            type,
            speed,
            sweetSpot,
        };
    };

    const setupGattConnection = async (bleDevice) => {
        const server = await bleDevice.gatt.connect();

        const service = await server.getPrimaryService(SERVICE_UUID);
        const txCharacteristic = await service.getCharacteristic(TX_CHAR_UUID);
        const rxCharacteristic = await service.getCharacteristic(RX_CHAR_UUID);

        if (txCharRef.current && notificationHandlerRef.current) {
            try {
                txCharRef.current.removeEventListener('characteristicvaluechanged', notificationHandlerRef.current);
            } catch (e) {
                console.warn("Chyba při odstraňování listeneru", e);
            }
        }

        const handler = async (e) => {
            const text = new TextDecoder().decode(e.target.value).trim();
            if (text && text !== 'Ready') {
                const parsed = parseStroke(text);
                if (parsed.id > 0) {
                    strokeCallbackRef.current?.(parsed);

                    if (rxCharRef.current) {
                        try {
                            const ackMsg = new TextEncoder().encode(`ACK ${parsed.id}`);
                            await rxCharRef.current.writeValueWithoutResponse(ackMsg);
                        } catch (err) {
                            console.error("Chyba při odesílání ACK:", err);
                        }
                    }
                }
            }
        };

        txCharacteristic.addEventListener('characteristicvaluechanged', handler);
        txCharRef.current = txCharacteristic;
        rxCharRef.current = rxCharacteristic;
        notificationHandlerRef.current = handler;
        await txCharacteristic.startNotifications();

        try {
            const batteryService = await server.getPrimaryService(BATTERY_SERVICE);
            const batteryChar = await batteryService.getCharacteristic(BATTERY_LEVEL_CHAR);

            const initialValue = await batteryChar.readValue();
            setBatteryLevel(initialValue.getUint8(0));

            await batteryChar.startNotifications();
            batteryChar.addEventListener('characteristicvaluechanged', (e) => {
                setBatteryLevel(e.target.value.getUint8(0));
            });
        } catch (err) {
            console.warn("Služba pro baterii není dostupná:", err);
        }

        setDevice(bleDevice);
        setIsConnected(true);
        reconnectingRef.current = false;
    };

    const connect = useCallback(async () => {
        try {
            setIsSearching(true);
            intentionalDisconnectRef.current = false;

            const bleDevice = await navigator.bluetooth.requestDevice({
                filters: [
                    { namePrefix: 'AceSense' },
                    { namePrefix: 'Arduino' }
                ],
                optionalServices: [SERVICE_UUID, BATTERY_SERVICE]
            });

            bleDevice.addEventListener('gattserverdisconnected', () => {
                setIsConnected(false);

                if (intentionalDisconnectRef.current) {
                    console.log('Záměrné odpojení.');
                    return;
                }

                if (reconnectingRef.current) return;
                reconnectingRef.current = true;
                console.warn('Spojení přerušeno. Zkouším reconnect...');

                let attemptDelay = 1500;

                const attemptReconnect = async () => {
                    if (!bleDevice || bleDevice.gatt.connected || intentionalDisconnectRef.current) {
                        reconnectingRef.current = false;
                        return;
                    }

                    try {
                        console.log('Pokus o připojení...');
                        await setupGattConnection(bleDevice);
                        console.log('Úspěšně připojeno.');
                    } catch (err) {
                        console.error('Reconnect selhal:', err);
                        attemptDelay = Math.min(attemptDelay * 1.5, 10000);
                        reconnectTimerRef.current = setTimeout(attemptReconnect, attemptDelay);
                    }
                };

                clearTimeout(reconnectTimerRef.current);
                reconnectTimerRef.current = setTimeout(attemptReconnect, attemptDelay);
            });

            await setupGattConnection(bleDevice);
        } catch (err) {
            if (err.name !== 'NotFoundError') {
                console.error('BLE connection error:', err);
            }
            setIsConnected(false);
            setDevice(null);
            setBatteryLevel(null);
        } finally {
            setIsSearching(false);
        }
    }, []);

    const disconnect = useCallback(() => {
        intentionalDisconnectRef.current = true;
        clearTimeout(reconnectTimerRef.current);
        reconnectingRef.current = false;

        if (device && device.gatt && device.gatt.connected) {
            device.gatt.disconnect();
        }
        setIsConnected(false);
        setDevice(null);
        setBatteryLevel(null);
    }, [device]);

    useEffect(() => {
        const handleBeforeUnload = () => {
            intentionalDisconnectRef.current = true;
            if (device && device.gatt && device.gatt.connected) {
                device.gatt.disconnect();
            }
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [device]);

    return { connect, disconnect, isConnected, isSearching, batteryLevel };
}