"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ParameterCard from "@/components/ParameterCard";
import Link from "next/link";

const API_BASE = "http://localhost:8000";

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

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="skeleton h-48 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    if (error || !report) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <div className="glass-card p-8">
                    <p className="text-lg text-red-400">{error || "Report not found"}</p>
                    <Link href="/" className="mt-4 inline-block text-[var(--color-accent)] hover:underline">
                        ← Back to Upload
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Report header */}
            <div className="mb-8">
                <Link
                    href="/history"
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors mb-4 inline-block"
                >
                    ← Back to History
                </Link>
                <div className="glass-card p-6">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                                Report Analysis
                            </h1>
                            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                                📄 {report.filename} • {new Date(report.upload_date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                            </p>
                        </div>
                        <div className="flex gap-3">
                            {statusCounts.normal && (
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-[var(--color-green)]">{statusCounts.normal}</p>
                                    <p className="text-xs text-[var(--color-text-muted)]">Normal</p>
                                </div>
                            )}
                            {statusCounts.borderline && (
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-[var(--color-yellow)]">{statusCounts.borderline}</p>
                                    <p className="text-xs text-[var(--color-text-muted)]">Borderline</p>
                                </div>
                            )}
                            {statusCounts.abnormal && (
                                <div className="text-center">
                                    <p className="text-2xl font-bold text-[var(--color-red)]">{statusCounts.abnormal}</p>
                                    <p className="text-xs text-[var(--color-text-muted)]">Abnormal</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Parameter cards */}
            <div className="space-y-4">
                {report.parameters.map((param, index) => (
                    <ParameterCard key={param.id} {...param} index={index} />
                ))}
            </div>
        </div>
    );
}
