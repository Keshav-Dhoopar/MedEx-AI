"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const extractionSteps = [
    { label: "Scanning document...", value: "100%", status: "success" },
    { label: "Extracting Biomarkers", value: "Found 12", status: "success" },
    { label: "Hemoglobin (HGB)", value: "13.5 g/dL", status: "normal" },
    { label: "Glucose (Fasting)", value: "95 mg/dL", status: "normal" },
    { label: "LDL Cholesterol", value: "128 mg/dL", status: "borderline" },
    { label: "White Blood Cells", value: "7.2 x10^3/µL", status: "normal" },
    { label: "Generating clinical insights...", value: "AI Active", status: "pulse" },
];

export default function FloatingInsightWidget() {
    const [currentStep, setCurrentStep] = useState(0);
    const [lines, setLines] = useState<typeof extractionSteps>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep((prev) => {
                const next = prev + 1;
                if (next >= extractionSteps.length + 3) {
                    setLines([]); // Reset
                    return 0;
                }
                return next;
            });
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (currentStep < extractionSteps.length) {
            setLines((prev) => [...prev, extractionSteps[currentStep]]);
        }
    }, [currentStep]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{
                opacity: 1,
                scale: 1,
                rotate: [-2, 2, -2],
                y: [0, -15, 0]
            }}
            transition={{
                opacity: { duration: 0.8 },
                rotate: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
            }}
            className="hidden lg:block absolute top-[5%] right-[-15%] xl:right-[-25%] 2xl:right-[-35%] w-72 glass-card border-[var(--color-border-subtle)] bg-[var(--color-bg-base)]/60 backdrop-blur-2xl p-4 shadow-2xl rounded-2xl z-0 overflow-hidden pointer-events-none"
        >
            {/* Animated Scanning Line */}
            <motion.div
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-[var(--color-status-success)]/30 blur-sm z-50"
            />

            <div className="flex items-center gap-2 mb-4 border-b border-[var(--color-border-subtle)] pb-2">
                <div className="w-2 h-2 rounded-full bg-[var(--color-status-success)] animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] font-['Inter']">
                    Live Neural Extraction
                </span>
            </div>

            <div className="space-y-3 font-mono text-[11px]">
                <AnimatePresence>
                    {lines.map((line, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex justify-between items-center"
                        >
                            <span className="text-[var(--color-text-faint)] truncate mr-2">
                                {'>'} {line.label}
                            </span>

                            <span className={`px-2 py-0.5 rounded flex-shrink-0 text-xs font-bold ${line.status === 'success' ? 'text-green-500 bg-green-500/10' :
                                line.status === 'normal' ? 'text-[var(--color-text-main)] bg-[var(--color-bg-subtle)]' :
                                    line.status === 'borderline' ? 'text-amber-500 bg-amber-500/10' :
                                        line.status === 'pulse' ? 'text-blue-400 bg-blue-400/10 animate-pulse' : ''
                                }`}>
                                {line.value}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {lines.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[var(--color-text-muted)] text-center py-4">
                        Awaiting next sample...
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
