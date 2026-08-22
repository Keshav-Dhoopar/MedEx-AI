"use client";

import { useEffect, useState } from "react";
import TrendChart from "@/components/TrendChart";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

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

export default function ProfilePage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [trends, setTrends] = useState<TrendData[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>("all");

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
            return;
        }

        if (status === "authenticated") {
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
        }
    }, [status, router]);

    const allTerms = trends.map((t) => t.term);
    const filteredTrends = filter === "all" ? trends : trends.filter((t) => t.term === filter);

    const totalParams = trends.length;
    const improvingCount = trends.filter((t) => {
        const latest = t.data_points[t.data_points.length - 1];
        return latest?.status === "normal";
    }).length;

    const attentionCount = trends.filter((t) => {
        const latest = t.data_points[t.data_points.length - 1];
        return latest?.status === "abnormal" || latest?.status === "borderline";
    }).length;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
    };

    if (loading || status === "loading") {
        return (
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="skeleton h-72 w-full rounded-2xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (!session) return null;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-[var(--color-text-main)] font-['Playfair_Display']">
                        Welcome back, {session.user?.name || "User"}
                    </h1>
                    <p className="text-[14px] text-[var(--color-text-muted)] mt-1.5 font-['Inter']">
                        Review your personalized longitudinal health trajectory
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] flex items-center justify-center shadow-sm">
                        <span className="font-['Playfair_Display'] font-bold text-[var(--color-text-main)] text-xl">
                            {session.user?.name?.charAt(0) || "U"}
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Summary stats */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-3 gap-6 mb-12">
                <motion.div variants={itemVariants} className="glass-card p-6 text-center bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] shadow-sm">
                    <p className="text-4xl font-black text-[var(--color-accent-hover)] font-['Inter'] tracking-tighter">{totalParams}</p>
                    <p className="text-[11px] text-[var(--color-text-faint)] mt-2 uppercase tracking-widest font-semibold">Tracked</p>
                </motion.div>
                <motion.div variants={itemVariants} className="glass-card p-6 text-center bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] shadow-sm">
                    <p className="text-4xl font-black text-[var(--color-status-success)] font-['Inter'] tracking-tighter">{improvingCount}</p>
                    <p className="text-[11px] text-[var(--color-text-faint)] mt-2 uppercase tracking-widest font-semibold">Stable</p>
                </motion.div>
                <motion.div variants={itemVariants} className="glass-card p-6 text-center bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] shadow-sm">
                    <p className="text-4xl font-black text-[var(--color-status-danger)] font-['Inter'] tracking-tighter">{attentionCount}</p>
                    <p className="text-[11px] text-[var(--color-text-faint)] mt-2 uppercase tracking-widest font-semibold">Action Required</p>
                </motion.div>
            </motion.div>

            {/* Filter */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-8 flex items-center gap-2 flex-wrap pb-4 border-b border-[var(--color-border-subtle)]">
                <span className="text-[11px] uppercase tracking-widest font-semibold text-[var(--color-text-faint)] mr-2">Filter</span>
                <button
                    onClick={() => setFilter("all")}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${filter === "all"
                        ? "bg-[var(--color-text-main)] text-white"
                        : "bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]"
                        }`}
                >
                    All ({totalParams})
                </button>
                {allTerms.map((term) => (
                    <button
                        key={term}
                        onClick={() => setFilter(term)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${filter === term
                            ? "bg-[var(--color-text-main)] text-white"
                            : "bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)]"
                            }`}
                    >
                        {term}
                    </button>
                ))}
            </motion.div>

            {/* Charts grid */}
            {filteredTrends.length === 0 ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-16 text-center bg-[var(--color-bg-subtle)]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 mx-auto text-[var(--color-border-strong)] mb-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                    </svg>
                    <p className="text-[16px] font-medium text-[var(--color-text-main)]">Awaiting Temporal Data</p>
                    <p className="text-[13px] text-[var(--color-text-muted)] mt-2">
                        Upload 2 or more reports tracking the same biomarker to visualize vectors.
                    </p>
                </motion.div>
            ) : (
                <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredTrends.map((trend, index) => (
                        <motion.div key={trend.term} variants={itemVariants}>
                            <TrendChart {...trend} />
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
