import React, {
    useMemo,
    useState,
    useCallback,
    useRef,
    useEffect,
} from "react";
import {
    LineChart as ReLineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    ReferenceArea,
} from "recharts";
import * as htmlToImage from "html-to-image";
import { formatDate } from "../../../utils/formatDate";
import { LineChartProps } from "./types";
import styles from "./LineChart.module.css";

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;

    return (
        <div className={styles.tooltipBox}>
            <div className={styles.tooltipDate}>{formatDate(label)}</div>
            {payload
                .sort((a: any, b: any) => b.value - a.value)
                .map((item: any) => (
                    <div key={item.name} className={styles.tooltipRow}>
                        <span
                            className={styles.tooltipDot}
                            style={{ backgroundColor: item.color }}
                        />
                        <span className={styles.tooltipName}>{item.name}</span>
                        <span className={styles.tooltipValue}>
                            {item.value?.toFixed(2)}%
                        </span>
                    </div>
                ))}
        </div>
    );
};

const CustomCursor = ({ points }: any) => {
    if (!points?.length) return null;
    const { x } = points[0];
    return (
        <line
            x1={x}
            x2={x}
            y1={0}
            y2="100%"
            stroke="var(--secondary-text)"
            strokeDasharray="3 3"
        />
    );
};

const LineChart: React.FC<LineChartProps> = ({ data, selected, colors }) => {
    const getChartHeight = () => {
        const w = window.innerWidth;
        if (w < 600) return 280;
        if (w < 1400) return 420;
        if (w < 1800) return 520;
        if (w < 2300) return 620;
        return 720;
    };

    const chartRef = useRef<HTMLDivElement>(null);

    const exportPNG = async () => {
        if (!chartRef.current) return;

        const root = chartRef.current;

        const isDark = document.documentElement.getAttribute("data-theme") === "dark";

        const textColor = isDark ? "#E5E7EB" : "#1F2937";
        const bgColor = isDark ? "#111827" : "#ffffff";

        const svgTexts = root.querySelectorAll("text");
        const oldColors: string[] = [];

        svgTexts.forEach((t: any) => {
            oldColors.push(t.getAttribute("fill") || "");
            t.setAttribute("fill", textColor);
        });

        try {
            const dataUrl = await htmlToImage.toPng(root, {
                backgroundColor: bgColor,
                pixelRatio: 2,
                cacheBust: true,
            });

            const link = document.createElement("a");
            link.href = dataUrl;
            link.download = "chart.png";
            link.click();
        } finally {
            svgTexts.forEach((t: any, i) => {
                if (oldColors[i]) t.setAttribute("fill", oldColors[i]);
            });
        }
    };


    const [zoom, setZoom] = useState<{ start: string | null; end: string | null }>({
        start: null,
        end: null,
    });

    const [filtered, setFiltered] = useState(data);

    useEffect(() => {
        setFiltered(data);
    }, [data]);

    const isPanning = useRef(false);
    const lastX = useRef<number | null>(null);
    const velocity = useRef(0);
    const frameRef = useRef<any>(null);

    const applyPan = (shift: number) => {
        setFiltered((prev) => {
            const arr = [...prev];
            const full = data;

            if (shift > 0) {
                arr.shift();
                const last = arr[arr.length - 1];
                const nextIndex = full.indexOf(last) + 1;
                if (full[nextIndex]) arr.push(full[nextIndex]);
            } else {
                arr.pop();
                const first = arr[0];
                const prevIndex = full.indexOf(first) - 1;
                if (full[prevIndex]) arr.unshift(full[prevIndex]);
            }

            return arr;
        });
    };

    const inertiaStep = () => {
        if (Math.abs(velocity.current) < 0.5) return;

        applyPan(velocity.current > 0 ? 1 : -1);
        velocity.current *= 0.92;
        frameRef.current = requestAnimationFrame(inertiaStep);
    };

    const startPan = (e: any) => {
        isPanning.current = true;
        lastX.current = e?.chartX ?? null;
        velocity.current = 0;
        if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };

    const movePan = (e: any) => {
        if (!isPanning.current || lastX.current == null) return;
        if (!e || e.chartX === undefined) return;

        const dx = e.chartX - lastX.current;
        velocity.current = dx * 0.7;

        if (Math.abs(dx) > 6) applyPan(dx > 0 ? 1 : -1);

        lastX.current = e.chartX;
    };

    const endPan = () => {
        isPanning.current = false;
        lastX.current = null;
        frameRef.current = requestAnimationFrame(inertiaStep);
    };

    const onMouseDown = useCallback((e: any) => {
        if (!e?.activeLabel) return;
        startPan(e);
        setZoom({ start: String(e.activeLabel), end: null });
    }, []);

    const onMouseMove = useCallback(
        (e: any) => {
            if (zoom.start && !isPanning.current) {
                if (e?.activeLabel) {
                    setZoom({ start: zoom.start, end: String(e.activeLabel) });
                }
            }
            movePan(e);
        },
        [zoom.start]
    );

    const onMouseUp = useCallback(() => {
        if (zoom.start && zoom.end && zoom.start !== zoom.end) {
            const startIdx = data.findIndex((d) => d.date === zoom.start);
            const endIdx = data.findIndex((d) => d.date === zoom.end);

            if (startIdx !== -1 && endIdx !== -1) {
                const min = Math.min(startIdx, endIdx);
                const max = Math.max(startIdx, endIdx);
                setFiltered(data.slice(min, max + 1));
            }
        }
        endPan();
        setZoom({ start: null, end: null });
    }, [zoom, data]);

    const resetZoom = () => setFiltered(data);

    const yDomain = useMemo(() => {
        const values: number[] = [];
        filtered.forEach((p) => {
            selected.forEach((name) => {
                if (typeof p[name] === "number") values.push(p[name] as number);
            });
        });
        if (!values.length) return [0, 100];
        return [Math.min(...values) - 2, Math.max(...values) + 2];
    }, [filtered, selected]);

    const stepLeft = () => applyPan(-1);
    const stepRight = () => applyPan(1);

    return (
        <div className={styles.wrapper}>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginBottom: 10 }}>
                <button className={styles.resetZoomBtn} onClick={stepLeft}>◀</button>
                <button className={styles.resetZoomBtn} onClick={stepRight}>▶</button>
                <button className={styles.resetZoomBtn} onClick={resetZoom}>Reset Zoom</button>
                <button className={styles.resetZoomBtn} onClick={exportPNG}>Export PNG</button>
            </div>

            <div ref={chartRef}>
                <ResponsiveContainer width="100%" height={getChartHeight()}>
                    <ReLineChart
                        data={filtered}
                        margin={{ top: 30, right: 40, left: 20, bottom: 10 }}
                        onMouseDown={onMouseDown}
                        onMouseMove={onMouseMove}
                        onMouseUp={onMouseUp}
                        onMouseLeave={endPan}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />

                        <XAxis
                            dataKey="date"
                            tickFormatter={formatDate}
                            tick={{ fill: "var(--secondary-text)", fontSize: 12 }}
                            stroke="var(--secondary-text)"
                        />

                        <YAxis
                            domain={yDomain}
                            tickFormatter={(v) => `${v}%`}
                            tick={{ fill: "var(--secondary-text)", fontSize: 12 }}
                            stroke="var(--secondary-text)"
                        />

                        <Tooltip content={CustomTooltip} cursor={<CustomCursor />} />

                        {zoom.start && zoom.end && (
                            <ReferenceArea x1={zoom.start} x2={zoom.end} strokeOpacity={0.3} />
                        )}

                        {selected.map((name) => (
                            <Line
                                key={name}
                                type="monotone"
                                dataKey={name}
                                stroke={colors[name]}
                                strokeWidth={selected.length === 1 ? 3 : 2}
                                dot={false}
                                connectNulls
                                animationDuration={350}
                            />
                        ))}
                    </ReLineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default LineChart;
