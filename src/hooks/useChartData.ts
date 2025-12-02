import { useMemo, useState } from "react";
import raw from "../data/data.json";
import { prepareData } from "../utils/prepareData";
import { groupByWeek } from "../utils/groupByWeek";

export type Mode = "day" | "week";

export interface ChartDataPoint {
    date: string;
    [variation: string]: number | string | null;
}

interface RawDay {
    date: string;
    visits: Record<string, number>;
    conversions: Record<string, number>;
}

interface Variation {
    id?: number;
    name: string;
}

export function useChartData() {
    const { variations, data } = raw as {
        variations: Variation[];
        data: RawDay[];
    };

    const variationNames = variations.map((v) => v.name);

    const [mode, setMode] = useState<Mode>("day");
    const [selected, setSelected] = useState<string[]>(variationNames);

    const toggleVariation = (name: string) => {
        setSelected((prev) => {
            if (prev.includes(name)) {
                if (prev.length === 1) return prev;
                return prev.filter((v) => v !== name);
            }
            return [...prev, name];
        });
    };

    const idToName: Record<string, string> = {};
    variations.forEach((v) => {
        const key = v.id !== undefined ? String(v.id) : "0";
        idToName[key] = v.name;
    });

    const daily = useMemo(
        () => prepareData(variations, data),
        []
    );

    const weekly = useMemo(
        () => groupByWeek(data, idToName),
        []
    );

    const finalData = mode === "day" ? daily : weekly;

    const filteredData = useMemo(() => {
        return finalData.map((d) => {
            const copy: ChartDataPoint = { date: d.date };
            selected.forEach((name) => {
                copy[name] = d[name] !== undefined ? (d[name] as number | null) : null;
            });
            return copy;
        });
    }, [finalData, selected]);

    const colors: Record<string, string> = {
        "Original": "#4E75FF",
        "Variation A": "#FF3D68",
        "Variation B": "#00C49F",
        "Variation C": "#FFBB28"
    };

    return {
        mode,
        setMode,
        selected,
        toggleVariation,
        data: filteredData,
        colors,
        variations: variationNames
    };
}
