"use client";

import { useEffect, useState } from "react";
import TrendChart from "@/components/TrendChart";

const API_BASE = "http://localhost:8000";

interface DataPoint {
    date: string;
    value: number;
    status: string;
    report_id: number;
}

interface TrendData {
    term: string;
    unit: string;
    ref_range: string;
    ref_min: number | null;
    ref_max: number | null;
    trend: string;
    data_points: DataPoint[];
}

export default function DashboardPage() {
    const [trends, setTrends] = useState<TrendData[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>("all");

    useEffect(() => {
        async function fetchTrends() {
            try {
                const res = await fetch(`${API_BASE}/api/trends`);
                const data = await res.json();
                setTrends(data.trends);
            } catch (err) {
                console.error("Failed to fetch trends:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchTrends();
    }, []);

    // Get unique terms for filter
    const allTerms = trends.map((t) => t.term);
    const filteredTrends =
        filter === "all" ? trends : trends.filter((t) => t.term === filter);

    // Summary stats
    const totalParams = trends.length;
    const improvingCount = trends.filter((t) => {
        // Parameters where trend is "down" and latest status isn't abnormal could be improving
        // Or where trend is "up" and it was previously below range
        const latest = t.data_points[t.data_points.length - 1];
        return latest?.status === "normal";
    }).length;
    const attentionCount = trends.filter((t) => {
        const latest = t.data_points[t.data_points.length - 1];
        return latest?.status === "abnormal" || latest?.status === "borderline";
    }).length;

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="skeleton h-72 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                    Health Trends Dashboard
                </h1>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    Track how your health values change across multiple reports
                </p>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="glass-card p-5 text-center">
                    <p className="text-3xl font-bold text-[var(--color-accent-light)]">{totalParams}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">Parameters Tracked</p>
                </div>
                <div className="glass-card p-5 text-center">
                    <p className="text-3xl font-bold text-[var(--color-green)]">{improvingCount}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">In Normal Range</p>
                </div>
                <div className="glass-card p-5 text-center">
                    <p className="text-3xl font-bold text-[var(--color-yellow)]">{attentionCount}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">Need Attention</p>
                </div>
            </div>

            {/* Filter */}
            <div className="mb-6 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-[var(--color-text-muted)] font-medium">Filter:</span>
                <button
                    onClick={() => setFilter("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === "all"
                        ? "bg-[var(--color-accent)] text-white"
                        : "bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]"
                        }`}
                >
                    All ({totalParams})
                </button>
                {allTerms.map((term) => (
                    <button
                        key={term}
                        onClick={() => setFilter(term)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === term
                            ? "bg-[var(--color-accent)] text-white"
                            : "bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]"
                            }`}
                    >
                        {term}
                    </button>
                ))}
            </div>

            {/* Charts grid */}
            {filteredTrends.length === 0 ? (
                <div className="glass-card p-12 text-center">
                    <div className="text-4xl mb-4">📊</div>
                    <p className="text-lg text-[var(--color-text-secondary)]">No trend data yet</p>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">
                        Upload 2 or more reports to see your health trends
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredTrends.map((trend, index) => (
                        <div
                            key={trend.term}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <TrendChart {...trend} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
