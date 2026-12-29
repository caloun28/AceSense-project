import React, { useState, useMemo } from 'react';
import { Activity, Gauge, Zap, Target } from 'lucide-react';
import { formatStrokeCount } from '../utils/formatters';
import PlayerRadarChart from '../components/PlayerRadarChart';

const RALLY_GAP_MS = 10 * 1000;

export default function StatsPage({ todayStrokes, allHistory }) {
    const [statsScope, setStatsScope] = useState('today');

    const detailedStats = useMemo(() => {
        const source = statsScope === 'today' ? todayStrokes : allHistory;
        const total = source.length;
        if (total === 0) return null;

        const fhStrokes = source.filter((s) => s.side === 'Forhend');
        const bhStrokes = source.filter((s) => s.side === 'Bekhend');

        const topspinCount = source.filter((s) => s.type === 'Topspin').length;
        const sliceCount = source.filter((s) => s.type === 'Slice').length;
        const volleyCount = source.filter((s) => s.type === 'Volej').length;

        const avg = (arr) => arr.length ? Math.round(arr.reduce((sum, s) => sum + s.speed, 0) / arr.length) : 0;
        const max = (arr) => arr.length ? Math.max(...arr.map((s) => s.speed)) : 0;

        const avgSweetSpot = (arr) => {
            const valid = arr.filter((s) => s.sweetSpot !== null && s.sweetSpot !== undefined);
            return valid.length ? Math.round(valid.reduce((sum, s) => sum + s.sweetSpot, 0) / valid.length) : null;
        };

        const rallies = [];
        let currentRally = [];

        for (let i = 0; i < source.length; i++) {
            const stroke = source[i];
            if (currentRally.length === 0) {
                currentRally.push(stroke);
            } else {
                const prev = currentRally[currentRally.length - 1];
                const gapMs = Math.abs(prev.realDate - stroke.realDate);
                if (stroke.rallyId !== prev.rallyId || gapMs > RALLY_GAP_MS) {
                    rallies.push(currentRally);
                    currentRally = [stroke];
                } else {
                    currentRally.push(stroke);
                }
            }
        }
        if (currentRally.length > 0) rallies.push(currentRally);

        const rallyCount = rallies.length;
        const longestRally = Math.max(...rallies.map((r) => r.length));
        const avgRallyLength = (total / rallyCount).toFixed(1).replace('.', ',');

        const finishCounts = {};
        rallies.forEach((r) => {
            const lastStroke = r[0];
            const label = `${lastStroke.side} ${lastStroke.type}`.trim();
            finishCounts[label] = (finishCounts[label] || 0) + 1;
        });

        let topFinishLabel = '--';
        let topFinishCount = 0;
        Object.entries(finishCounts).forEach(([label, count]) => {
            if (count > topFinishCount) {
                topFinishLabel = label;
                topFinishCount = count;
            }
        });
        const topFinishPct = rallyCount > 0 ? Math.round((topFinishCount / rallyCount) * 100) : 0;
        const numericAvgRally = total / rallyCount;
        const radarData = [
            { label: 'Síla FH', value: Math.min(100, Math.round((avg(fhStrokes) / 95) * 100)) },
            { label: 'Síla BH', value: Math.min(100, Math.round((avg(bhStrokes) / 85) * 100)) },
            { label: 'Topspin', value: Math.round((topspinCount / total) * 100) },
            { label: 'Čistota', value: avgSweetSpot(source) ?? 0 },
            { label: 'Výdrž', value: Math.min(100, Math.round((numericAvgRally / 8) * 100)) },
        ];

        return {
            total,
            avgSpeed: avg(source),
            maxSpeed: max(source),
            avgSweetSpot: avgSweetSpot(source),
            fhSweetSpot: avgSweetSpot(fhStrokes),
            bhSweetSpot: avgSweetSpot(bhStrokes),
            fhCount: fhStrokes.length,
            bhCount: bhStrokes.length,
            fhPct: Math.round((fhStrokes.length / total) * 100),
            bhPct: Math.round((bhStrokes.length / total) * 100),
            fhAvgSpeed: avg(fhStrokes),
            bhAvgSpeed: avg(bhStrokes),
            topspinCount,
            sliceCount,
            volleyCount,
            topspinPct: Math.round((topspinCount / total) * 100),
            slicePct: Math.round((sliceCount / total) * 100),
            volleyPct: Math.round((volleyCount / total) * 100),
            rallyCount,
            longestRally,
            avgRallyLength,
            topFinishLabel,
            topFinishPct,
            radarData
        };
    }, [statsScope, todayStrokes, allHistory]);

    const overallRadarData = useMemo(() => {
        const total = allHistory.length;
        if (total === 0) return null;

        const fh = allHistory.filter((s) => s.side === 'Forhend');
        const bh = allHistory.filter((s) => s.side === 'Bekhend');
        const topspinCount = allHistory.filter((s) => s.type === 'Topspin').length;

        const avg = (arr) => arr.length ? Math.round(arr.reduce((sum, s) => sum + s.speed, 0) / arr.length) : 0;
        const validSweet = allHistory.filter((s) => s.sweetSpot !== null && s.sweetSpot !== undefined);
        const avgSweet = validSweet.length
            ? Math.round(validSweet.reduce((sum, s) => sum + s.sweetSpot, 0) / validSweet.length)
            : 0;

        let rallyCount = 1;
        for (let i = 1; i < total; i++) {
            const prev = allHistory[i - 1];
            const curr = allHistory[i];
            if (curr.rallyId !== prev.rallyId || Math.abs(prev.realDate - curr.realDate) > RALLY_GAP_MS) {
                rallyCount++;
            }
        }
        const avgRally = total / rallyCount;

        return [
            { label: 'Síla FH', value: Math.min(100, Math.round((avg(fh) / 95) * 100)) },
            { label: 'Síla BH', value: Math.min(100, Math.round((avg(bh) / 85) * 100)) },
            { label: 'Topspin', value: Math.round((topspinCount / total) * 100) },
            { label: 'Čistota', value: avgSweet },
            { label: 'Výdrž', value: Math.min(100, Math.round((avgRally / 8) * 100)) },
        ];
    }, [allHistory]);

    return (
        <>
            <div className="card filter-bar">
                <div className="filter-group">
                    <button
                        className={`filter-pill ${statsScope === 'today' ? 'active' : ''}`}
                        onClick={() => setStatsScope('today')}
                    >
                        Dnešní trénink
                    </button>
                    <button
                        className={`filter-pill ${statsScope === 'all' ? 'active' : ''}`}
                        onClick={() => setStatsScope('all')}
                    >
                        Celková historie
                    </button>
                </div>
            </div>

            {(detailedStats || overallRadarData) && (
                <div className="dashboard-top-grid">
                    {detailedStats ? (
                        <section className="card stats-card">
                            <span className="card-title">
                                ANALÝZA VÝMĚN ({detailedStats.rallyCount} {detailedStats.rallyCount === 1 ? 'výměna' : detailedStats.rallyCount < 5 ? 'výměny' : 'výměn'})
                            </span>
                            <div className="rally-stats-stack">
                                <div className="rally-stat-item">
                                    <span className="rally-stat-label">Průměrná délka</span>
                                    <strong className="rally-stat-value">{detailedStats.avgRallyLength} <small>úderů</small></strong>
                                </div>
                                <div className="rally-stat-item">
                                    <span className="rally-stat-label">Nejdelší výměna</span>
                                    <strong className="rally-stat-value clay">{formatStrokeCount(detailedStats.longestRally)}</strong>
                                </div>
                                <div className="rally-stat-item">
                                    <span className="rally-stat-label">Nejčastější poslední úder</span>
                                    <strong className="rally-stat-value">{detailedStats.topFinishLabel} <small>({detailedStats.topFinishPct} %)</small></strong>
                                </div>
                            </div>
                        </section>
                    ) : (
                        <section className="card stats-card">
                            <span className="card-title">ANALÝZA VÝMĚN</span>
                            <p className="placeholder-text">Pro zvolené období zatím nejsou žádné výměny.</p>
                        </section>
                    )}

                    {overallRadarData && (
                        <section className="card stats-card">
                            <span className="card-title">CELKOVÝ PROFIL HRÁČE</span>
                            <PlayerRadarChart data={overallRadarData} />
                        </section>
                    )}
                </div>
            )}

            {!detailedStats ? (
                <div className="card">
                    <p className="placeholder-text">Zatím nejsou k dispozici žádná data pro výpočet statistik.</p>
                </div>
            ) : (
                <>
                    <div className="kpi-grid four-cols">
                        <div className="card kpi-card">
                            <div className="kpi-header">
                                <span className="card-title">CELKEM ÚDERŮ</span>
                                <div className="kpi-icon"><Activity size={16} /></div>
                            </div>
                            <div className="kpi-value">{detailedStats.total}</div>
                        </div>

                        <div className="card kpi-card">
                            <div className="kpi-header">
                                <span className="card-title">PRŮMĚRNÁ RYCHLOST</span>
                                <div className="kpi-icon"><Gauge size={16} /></div>
                            </div>
                            <div className="kpi-value">{detailedStats.avgSpeed} <small>km/h</small></div>
                        </div>

                        <div className="card kpi-card">
                            <div className="kpi-header">
                                <span className="card-title">MAXIMÁLNÍ RYCHLOST</span>
                                <div className="kpi-icon clay"><Zap size={16} /></div>
                            </div>
                            <div className="kpi-value clay">{detailedStats.maxSpeed} <small>km/h</small></div>
                        </div>

                        <div className="card kpi-card">
                            <div className="kpi-header">
                                <span className="card-title">PRŮMĚRNÁ ČISTOTA ZÁSAHU</span>
                                <div className="kpi-icon"><Target size={16} /></div>
                            </div>
                            <div className="kpi-value">
                                {detailedStats.avgSweetSpot !== null ? <>{detailedStats.avgSweetSpot} <small>%</small></> : '--'}
                            </div>
                        </div>
                    </div>

                    <div className="dashboard-top-grid">
                        <section className="card stats-card">
                            <span className="card-title">POMĚR FORHEND VS. BEKHEND</span>
                            <div className="stat-bar-block">
                                <div className="stat-bar-labels">
                                    <span>Forhend ({detailedStats.fhCount} • {detailedStats.fhAvgSpeed} km/h)</span>
                                    <strong>{detailedStats.fhPct} %</strong>
                                </div>
                                <div className="stat-track">
                                    <div className="stat-fill fh" style={{ width: `${detailedStats.fhPct}%` }} />
                                </div>
                            </div>

                            <div className="stat-bar-block">
                                <div className="stat-bar-labels">
                                    <span>Bekhend ({detailedStats.bhCount} • {detailedStats.bhAvgSpeed} km/h)</span>
                                    <strong>{detailedStats.bhPct} %</strong>
                                </div>
                                <div className="stat-track">
                                    <div className="stat-fill bh" style={{ width: `${detailedStats.bhPct}%` }} />
                                </div>
                            </div>

                            {detailedStats.avgSweetSpot !== null && (
                                <>
                                    <span className="card-title" style={{ marginTop: 6 }}>PRŮMĚRNÁ KVALITA ZÁSAHU (SWEET-SPOT)</span>
                                    <div className="stat-bar-block">
                                        <div className="stat-bar-labels">
                                            <span>Forhend čistota</span>
                                            <strong>{detailedStats.fhSweetSpot ?? '--'} %</strong>
                                        </div>
                                        <div className="stat-track">
                                            <div className="stat-fill volley" style={{ width: `${detailedStats.fhSweetSpot || 0}%` }} />
                                        </div>
                                    </div>
                                    <div className="stat-bar-block">
                                        <div className="stat-bar-labels">
                                            <span>Bekhend čistota</span>
                                            <strong>{detailedStats.bhSweetSpot ?? '--'} %</strong>
                                        </div>
                                        <div className="stat-track">
                                            <div className="stat-fill volley" style={{ width: `${detailedStats.bhSweetSpot || 0}%` }} />
                                        </div>
                                    </div>
                                </>
                            )}
                        </section>

                        <section className="card stats-card">
                            <span className="card-title">TYPY ÚDERŮ</span>
                            <div className="stat-bar-block">
                                <div className="stat-bar-labels">
                                    <span>Topspin ({detailedStats.topspinCount})</span>
                                    <strong>{detailedStats.topspinPct} %</strong>
                                </div>
                                <div className="stat-track">
                                    <div className="stat-fill fh" style={{ width: `${detailedStats.topspinPct}%` }} />
                                </div>
                            </div>

                            <div className="stat-bar-block">
                                <div className="stat-bar-labels">
                                    <span>Slice ({detailedStats.sliceCount})</span>
                                    <strong>{detailedStats.slicePct} %</strong>
                                </div>
                                <div className="stat-track">
                                    <div className="stat-fill bh" style={{ width: `${detailedStats.slicePct}%` }} />
                                </div>
                            </div>

                            <div className="stat-bar-block">
                                <div className="stat-bar-labels">
                                    <span>Volej ({detailedStats.volleyCount})</span>
                                    <strong>{detailedStats.volleyPct} %</strong>
                                </div>
                                <div className="stat-track">
                                    <div className="stat-fill volley" style={{ width: `${detailedStats.volleyPct}%` }} />
                                </div>
                            </div>
                        </section>
                    </div>
                </>
            )}
        </>
    );
}
