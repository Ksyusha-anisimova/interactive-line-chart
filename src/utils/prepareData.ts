import { ChartDataPoint } from "../hooks/useChartData";

interface Variation {
    id?: number;
    name: string;
}

interface RawDay {
    date: string;
    visits: Record<string, number>;
    conversions: Record<string, number>;
}

export function prepareData(variations: Variation[], raw: RawDay[]): ChartDataPoint[] {
    const idToName: Record<string, string> = {};
    variations.forEach(v => {
        const key = v.id !== undefined ? String(v.id) : "0";
        idToName[key] = v.name;
    });

    return raw.map(day => {
        const point: ChartDataPoint = {
            date: day.date
        };

        Object.entries(day.visits).forEach(([id, visits]) => {
            const conv = day.conversions[id];
            const name = idToName[id];

            if (!name) return;

            if (!visits || visits === 0) {
                point[name] = null as number | null;
            } else {
                const rate = (conv / visits) * 100;
                point[name] = Number(rate.toFixed(2));
            }
        });

        variations.forEach(v => {
            const name = v.name;
            if (point[name] === undefined) {
                point[name] = null as number | null;
            }
        });

        return point;
    });
}
