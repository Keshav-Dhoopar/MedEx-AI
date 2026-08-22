"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface Report {
    id: number;
    filename: string;
    upload_date: string;
    parameter_count: number;
}

export default function HistoryPage() {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchReports() {
            try {
                const res = await fetch(`${API_BASE}/api/reports`);
                const data = await res.json();
                setReports(data.reports);
            } catch (err) {
                console.error("Failed to fetch reports:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchReports();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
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
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="skeleton h-24 w-full rounded-2xl" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-[var(--color-text-main)] font-['Playfair_Display']">
                        Clinical Archive
                    </h1>
                    <p className="text-[14px] text-[var(--color-text-muted)] mt-1.5 font-['Inter']">
                        {reports.length} report{reports.length !== 1 ? "s" : ""} securely stored
                    </p>
                </div>
                <Link
                    href="/"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--color-text-main)] text-white text-sm font-semibold hover:bg-[var(--color-accent-hover)] transition-all shadow-md shadow-gray-200"
                >
                    Upload New
                </Link>
            </motion.div>

            {reports.length === 0 ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-16 text-center bg-[var(--color-bg-subtle)]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-16 h-16 mx-auto text-[var(--color-border-strong)] mb-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    <p className="text-[16px] font-medium text-[var(--color-text-main)]">No Records Found</p>
                    <p className="text-[13px] text-[var(--color-text-muted)] mt-2">
                        Upload your first lab report to initiate your health archive.
                    </p>
                    <Link
                        href="/"
                        className="mt-6 inline-block px-8 py-3 rounded-full bg-[var(--color-text-main)] text-white text-[13px] font-semibold hover:bg-[var(--color-accent-hover)] transition-all shadow-sm"
                    >
                        Upload Report
                    </Link>
                </motion.div>
            ) : (
                <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-4">
                    {reports.map((report, index) => (
                        <motion.div key={report.id} variants={itemVariants}>
                            <Link
                                href={`/results/${report.id}`}
                                className="glass-card p-6 block bg-[var(--color-bg-base)] hover:bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] transition-all hover:shadow-md hover:-translate-y-0.5"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] flex items-center justify-center text-[var(--color-text-main)] shadow-sm">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="text-[15px] font-bold text-[var(--color-text-main)] font-['Inter']">
                                                {report.filename}
                                            </h3>
                                            <p className="text-[12px] text-[var(--color-text-muted)] mt-1 font-medium">
                                                {new Date(report.upload_date).toLocaleDateString("en-US", {
                                                    month: "long",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-[15px] font-black text-[var(--color-accent-hover)] tracking-tight">
                                                {report.parameter_count}
                                            </p>
                                            <p className="text-[11px] uppercase tracking-widest font-semibold text-[var(--color-text-faint)]">parameters</p>
                                        </div>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="w-5 h-5 text-[var(--color-text-faint)]"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
