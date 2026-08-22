"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] text-[11px] uppercase tracking-widest font-semibold mb-8 shadow-sm">
                    Our Mission
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--color-text-main)] mb-6 leading-tighest tracking-tight">
                    Democratizing <br />
                    <span className="font-['Playfair_Display'] italic text-[var(--color-text-muted)] font-light">
                        Clinical Understanding
                    </span>
                </h1>
                <p className="text-lg md:text-xl text-[var(--color-text-faint)] max-w-2xl mx-auto leading-relaxed font-light">
                    We believe everyone deserves to comprehend their own health data. MedEx AI breaks down the barrier of complex medical terminology.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 md:p-12 bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] mb-12"
            >
                <h2 className="text-2xl font-bold text-[var(--color-text-main)] font-['Playfair_Display'] mb-4">Behind the Project</h2>
                <p className="text-[15px] text-[var(--color-text-muted)] leading-relaxed font-['Inter'] mb-6">
                    MedEx AI was built as an experimental bridge between state-of-the-art multimodal AI and patient empowerment. By leveraging advanced generative models, we can extract non-standardized tabular data from physical clinical printouts and instantly correlate it against known reference ranges.
                </p>
                <p className="text-[15px] text-[var(--color-text-muted)] leading-relaxed font-['Inter'] mb-6">
                    Rather than relying on opaque abbreviations, MedEx translates each biomarker into plain-language health trajectories—empowering patients to have better, more informed conversations with their physicians.
                </p>

                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl mt-8 flex items-start gap-3">
                    <span className="text-xl">⚠️</span>
                    <p className="text-[13px] text-amber-800 font-medium leading-relaxed">
                        This tool is strictly designed for educational and demonstrative purposes. Do not make medical decisions solely based on the insights provided by MedEx AI. Always consult with a licensed healthcare professional.
                    </p>
                </div>
            </motion.div>

            <div className="text-center">
                <Link
                    href="/"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[var(--color-text-main)] text-white text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-all shadow-md shadow-gray-200"
                >
                    Try it now
                </Link>
            </div>
        </div>
    );
}
