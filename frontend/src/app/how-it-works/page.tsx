"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HowItWorksPage() {
    const steps = [
        {
            title: "Upload & OCR Extraction",
            desc: "You upload a PDF, PNG, or JPG of your clinical lab report. Our system utilizes Gemini Vision API to intuitively extract the complex tabular data and translate the medical abbreviations.",
            icon: "📄"
        },
        {
            title: "Semantic Analysis",
            desc: "The extracted parameters are mapped against established reference ranges. The AI engine then constructs plain-language analogies and meanings for what each biomarker actually represents within the human body.",
            icon: "🧬"
        },
        {
            title: "Longitudinal Tracking",
            desc: "By uploading multiple temporal reports, our system charts your health trajectories—identifying vectors of improvement or values that require immediate clinical attention.",
            icon: "📈"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] text-[11px] uppercase tracking-widest font-semibold mb-8 shadow-sm">
                    The Process
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[var(--color-text-main)] mb-6 leading-tighest tracking-tight">
                    How <span className="font-['Playfair_Display'] italic text-[var(--color-text-muted)] font-light">
                        It Works
                    </span>
                </h1>
                <p className="text-lg md:text-xl text-[var(--color-text-faint)] max-w-2xl mx-auto leading-relaxed font-light">
                    Transforming messy clinical paperwork into beautiful, understandable insights in three simple steps.
                </p>
            </motion.div>

            <div className="space-y-6 mb-16">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: index * 0.1, type: "spring", stiffness: 200, damping: 20 }}
                        className="glass-card p-6 md:p-8 bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6 items-start"
                    >
                        <div className="w-16 h-16 shrink-0 rounded-2xl bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] flex items-center justify-center text-3xl shadow-sm">
                            {step.icon}
                        </div>
                        <div>
                            <h3 className="text-[19px] font-bold text-[var(--color-text-main)] font-['Inter'] mb-2">{step.title}</h3>
                            <p className="text-[15px] text-[var(--color-text-muted)] leading-relaxed font-medium">
                                {step.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="text-center">
                <Link
                    href="/"
                    className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[var(--color-text-main)] text-white text-[14px] font-semibold hover:bg-[var(--color-accent-hover)] transition-all shadow-md shadow-gray-200"
                >
                    Get Started
                </Link>
            </div>
        </div>
    );
}
