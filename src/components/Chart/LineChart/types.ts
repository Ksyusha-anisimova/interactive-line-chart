import { ChartDataPoint } from "../../../hooks/useChartData";

export interface LineChartProps {
    data: ChartDataPoint[];
    selected: string[];
    colors: Record<string, string>;
}
