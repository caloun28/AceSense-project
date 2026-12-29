export const formatStrokeCount = (count) => {
    if (count === 1) return '1 úder';
    if (count >= 2 && count <= 4) return `${count} údery`;
    return `${count} úderů`;
};

export function getSweetSpotInfo(pct) {
    if (pct === null || pct === undefined) return null;
    if (pct >= 80) return { label: 'Čistý střed', tier: 'good' };
    if (pct >= 55) return { label: 'Dobrý zásah', tier: 'mid' };
    return { label: 'Mimo střed', tier: 'low' };
}