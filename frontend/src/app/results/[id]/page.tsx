"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ParameterCard from "@/components/ParameterCard";
import Link from "next/link";
import { motion } from "framer-motion";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Parameter {
    id: number;
    term: string;
    value: number | null;
    unit: string;
    ref_range: string;
    status: string;
    simple_meaning: string;
    why_it_matters: string;
    questions: string[];
}

interface ReportData {
    id: number;
    filename: string;
    upload_date: string;
    parameters: Parameter[];
}

export default function ResultsPage() {
    const params = useParams();
    const [report, setReport] = useState<ReportData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchReport() {
            try {
                const res = await fetch(`${API_BASE}/api/reports/${params.id}`);
                if (!res.ok) throw new Error("Report not found");
                const data = await res.json();
                setReport(data);
            } catch (err: unknown) {
                const message = err instanceof Error ? err.message : "Failed to load report";
                setError(message);
            } finally {
                setLoading(false);
            }
        }
        fetchReport();
    }, [params.id]);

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

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="skeleton h-48 w-full rounded-2xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (error || !report) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <div className="glass-card p-8 bg-[var(--color-bg-base)]">
                    <p className="text-lg text-[var(--color-status-danger)] font-semibold">{error || "Report not found"}</p>
                    <Link href="/" className="mt-4 inline-block text-[var(--color-text-main)] underline hover:text-[var(--color-accent-hover)] font-medium">
                        ← Return to Upload
                    </Link>
                </div>
            </div>
        );
    }

    // Count statuses
    const statusCounts = report.parameters.reduce(
        (acc, p) => {
            acc[p.status] = (acc[p.status] || 0) + 1;
            return acc;
        },
        {} as Record<string, number>
    );

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 overflow-hidden">
            {/* Report header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
                <Link
                    href="/history"
                    className="text-[12px] uppercase font-bold tracking-widest text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] transition-colors mb-6 inline-block"
                >
                    ← Back to Archive
                </Link>
                <div className="glass-card p-8 bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] shadow-sm">
                    <div className="flex items-start justify-between gap-6 flex-wrap">
                        <div>
                            <h1 className="text-3xl font-bold text-[var(--color-text-main)] font-['Playfair_Display']">
                                Clinical Analysis
                            </h1>
                            <p className="text-[14px] text-[var(--color-text-muted)] mt-1.5 font-medium font-['Inter'] flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
                                {report.filename} • {new Date(report.upload_date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                            </p>
                        </div>
                        <div className="flex gap-4">
                            {statusCounts.normal && (
                                <div className="text-center bg-[var(--color-bg-base)] px-4 py-2 border border-[var(--color-border-subtle)] rounded-xl shadow-sm">
                                    <p className="text-2xl font-black text-[var(--color-status-success)] tracking-tighter">{statusCounts.normal}</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-text-faint)] mt-1">Normal</p>
                                </div>
                            )}
                            {statusCounts.borderline && (
                                <div className="text-center bg-[var(--color-bg-base)] px-4 py-2 border border-[var(--color-border-subtle)] rounded-xl shadow-sm">
                                    <p className="text-2xl font-black text-[var(--color-status-warning)] tracking-tighter">{statusCounts.borderline}</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-text-faint)] mt-1">Borderline</p>
                                </div>
                            )}
                            {statusCounts.abnormal && (
                                <div className="text-center bg-[var(--color-bg-base)] px-4 py-2 border border-[var(--color-border-subtle)] rounded-xl shadow-sm">
                                    <p className="text-2xl font-black text-[var(--color-status-danger)] tracking-tighter">{statusCounts.abnormal}</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--color-text-faint)] mt-1">Abnormal</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Parameter cards */}
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
                {report.parameters.map((param, index) => (
                    <motion.div key={param.id} variants={itemVariants}>
                        <ParameterCard {...param} index={index} />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
