import React from 'react';

export default function PlayerRadarChart({ data }) {
    const size = 260;
    const center = size / 2;
    const radius = 84;
    const levels = [25, 50, 75, 100];
    const angleStep = (Math.PI * 2) / data.length;

    const getPoint = (value, index) => {
        const angle = index * angleStep - Math.PI / 2;
        const r = (Math.max(0, Math.min(100, value)) / 100) * radius;
        return {
            x: center + r * Math.cos(angle),
            y: center + r * Math.sin(angle),
        };
    };

    const getPolygonPoints = (val) =>
        data
            .map((_, i) => {
                const p = getPoint(val, i);
                return `${p.x},${p.y}`;
            })
            .join(' ');

    const dataPolygonPoints = data
        .map((d, i) => {
            const p = getPoint(d.value, i);
            return `${p.x},${p.y}`;
        })
        .join(' ');

    return (
        <div className="radar-wrapper">
            <svg viewBox={`0 0 ${size} ${size}`} className="radar-svg">
                {levels.map((lvl) => (
                    <polygon
                        key={lvl}
                        points={getPolygonPoints(lvl)}
                        className="radar-grid-poly"
                    />
                ))}

                {data.map((_, i) => {
                    const outer = getPoint(100, i);
                    return (
                        <line
                            key={i}
                            x1={center}
                            y1={center}
                            x2={outer.x}
                            y2={outer.y}
                            className="radar-axis"
                        />
                    );
                })}

                <polygon points={dataPolygonPoints} className="radar-area" />

                {data.map((d, i) => {
                    const p = getPoint(d.value, i);
                    return <circle key={i} cx={p.x} cy={p.y} r="4.5" className="radar-dot" />;
                })}

                {data.map((d, i) => {
                    const p = getPoint(126, i);
                    return (
                        <text
                            key={i}
                            x={p.x}
                            y={p.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="radar-label"
                        >
                            {d.label} ({d.value})
                        </text>
                    );
                })}
            </svg>
        </div>
    );
}
