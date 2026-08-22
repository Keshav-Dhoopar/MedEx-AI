"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_BASE = "http://localhost:8000";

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

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="skeleton h-24 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                        Report History
                    </h1>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                        {reports.length} report{reports.length !== 1 ? "s" : ""} uploaded
                    </p>
                </div>
                <Link
                    href="/"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-[var(--color-accent-light)] transition-colors"
                >
                    <span>+</span> New Upload
                </Link>
            </div>

            {reports.length === 0 ? (
                <div className="glass-card p-12 text-center">
                    <div className="text-4xl mb-4">📋</div>
                    <p className="text-lg text-[var(--color-text-secondary)]">No reports yet</p>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">
                        Upload your first lab report to get started
                    </p>
                    <Link
                        href="/"
                        className="mt-6 inline-block px-6 py-2.5 rounded-xl bg-[var(--color-accent)] text-white text-sm font-medium hover:bg-[var(--color-accent-light)] transition-colors"
                    >
                        Upload Report
                    </Link>
                </div>
            ) : (
                <div className="space-y-3">
                    {reports.map((report, index) => (
                        <Link
                            key={report.id}
                            href={`/results/${report.id}`}
                            className="glass-card p-5 block hover:bg-[var(--color-surface-hover)] transition-all animate-fade-in-up"
                            style={{ animationDelay: `${index * 60}ms` }}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 flex items-center justify-center text-xl">
                                        📄
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-[var(--color-text-primary)]">
                                            {report.filename}
                                        </h3>
                                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                                            {new Date(report.upload_date).toLocaleDateString("en-US", {
                                                month: "long",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-[var(--color-accent-light)]">
                                            {report.parameter_count}
                                        </p>
                                        <p className="text-xs text-[var(--color-text-muted)]">parameters</p>
                                    </div>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-5 h-5 text-[var(--color-text-muted)]"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
