"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceArea,
    ResponsiveContainer,
} from "recharts";

interface DataPoint {
    date: string;
    value: number;
    status: string;
}

interface TrendChartProps {
    term: string;
    unit: string;
    trend: string;
    ref_min: number | null;
    ref_max: number | null;
    data_points: DataPoint[];
}

export default function TrendChart({
    term,
    unit,
    trend,
    ref_min,
    ref_max,
    data_points,
}: TrendChartProps) {
    const trendConfig: Record<string, { icon: string; label: string; class: string }> = {
        up: { icon: "↗", label: "Trending Up", class: "trend-up" },
        down: { icon: "↘", label: "Trending Down", class: "trend-down" },
        stable: { icon: "→", label: "Stable", class: "trend-stable" },
    };

    const { icon, label, class: trendClass } = trendConfig[trend] || trendConfig.stable;

    // Format dates for chart
    const chartData = data_points.map((dp) => ({
        ...dp,
        dateLabel: new Date(dp.date).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
        }),
    }));

    // Calculate Y-axis domain
    const values = data_points.map((dp) => dp.value);
    const allValues = [...values, ...(ref_min !== null ? [ref_min] : []), ...(ref_max !== null ? [ref_max] : [])];
    const minVal = Math.min(...allValues);
    const maxVal = Math.max(...allValues);
    const padding = (maxVal - minVal) * 0.2 || 10;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tooltipFormatter = (value: any) => [`${value} ${unit}`, term];

    return (
        <div className="glass-card p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-base font-bold text-[var(--color-text-primary)]">
                        {term}
                    </h3>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                        {unit} • {data_points.length} readings
                    </p>
                </div>
                <div className={`flex items-center gap-1.5 text-sm font-semibold ${trendClass}`}>
                    <span className="text-xl">{icon}</span>
                    <span>{label}</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                        dataKey="dateLabel"
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                        tickLine={false}
                    />
                    <YAxis
                        domain={[Math.floor(minVal - padding), Math.ceil(maxVal + padding)]}
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                        tickLine={false}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#1e293b",
                            border: "1px solid rgba(59, 130, 246, 0.2)",
                            borderRadius: "12px",
                            color: "#f1f5f9",
                            fontSize: "13px",
                        }}
                        formatter={tooltipFormatter}
                        labelStyle={{ color: "#94a3b8" }}
                    />
                    {/* Reference range band */}
                    {ref_min !== null && ref_max !== null && (
                        <ReferenceArea
                            y1={ref_min}
                            y2={ref_max}
                            fill="rgba(16, 185, 129, 0.08)"
                            stroke="rgba(16, 185, 129, 0.2)"
                            strokeDasharray="4 4"
                        />
                    )}
                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#3b82f6"
                        strokeWidth={2.5}
                        dot={{
                            fill: "#3b82f6",
                            stroke: "#1e293b",
                            strokeWidth: 2,
                            r: 5,
                        }}
                        activeDot={{
                            fill: "#60a5fa",
                            stroke: "#3b82f6",
                            strokeWidth: 2,
                            r: 7,
                        }}
                    />
                </LineChart>
            </ResponsiveContainer>

            {/* Latest value */}
            {data_points.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex items-center justify-between">
                    <span className="text-xs text-[var(--color-text-muted)]">Latest value</span>
                    <span className="text-sm font-bold text-[var(--color-accent-light)]">
                        {data_points[data_points.length - 1].value} {unit}
                    </span>
                </div>
            )}
        </div>
    );
}
