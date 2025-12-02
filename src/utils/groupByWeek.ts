import { ChartDataPoint } from "../hooks/useChartData";

interface RawDay {
    date: string;
    visits: Record<string, number>;
    conversions: Record<string, number>;
}

function getISOWeek(dateStr: string) {
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    const week1 = new Date(d.getFullYear(), 0, 4);
    return (
        1 +
        Math.round(
            ((d.getTime() - week1.getTime()) / 86400000 -
                3 +
                ((week1.getDay() + 6) % 7)) /
            7
        )
    );
}

export function groupByWeek(raw: RawDay[], idToName: Record<string, string>): ChartDataPoint[] {
    const weekMap: Record<string, Record<string, { visits: number; conv: number }>> = {};

    raw.forEach(day => {
        const date = new Date(day.date);
        const year = date.getFullYear();
        const week = getISOWeek(day.date);
        const key = `${year}-W${String(week).padStart(2, "0")}`;

        if (!weekMap[key]) weekMap[key] = {};

        Object.entries(day.visits).forEach(([id, visits]) => {
            const conv = day.conversions[id] || 0;

            if (!weekMap[key][id]) {
                weekMap[key][id] = { visits: 0, conv: 0 };
            }

            weekMap[key][id].visits += visits;
            weekMap[key][id].conv += conv;
        });
    });

    const result: ChartDataPoint[] = [];

    Object.keys(weekMap)
        .sort()
        .forEach(key => {
            const point: ChartDataPoint = { date: key };

            Object.entries(weekMap[key]).forEach(([id, vals]) => {
                const name = idToName[id];
                if (!name) return;

                if (vals.visits === 0) point[name] = null;
                else point[name] = Number(((vals.conv / vals.visits) * 100).toFixed(2));
            });

            result.push(point);
        });

    return result;
}
