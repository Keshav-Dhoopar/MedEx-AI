"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UploadZone from "@/components/UploadZone";
import CommandShortcutMenu from "@/components/CommandShortcutMenu";
import FloatingInsightWidget from "@/components/FloatingInsightWidget";
import { motion } from "framer-motion";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function HomePage() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelected = async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_BASE}/api/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail || "Upload failed");
      }

      const data = await response.json();
      router.push(`/results/${data.report_id}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to upload report. Please try again.";
      setError(message);
      setIsUploading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="relative min-h-screen overflow-hidden w-full">
      {/* Ambient Background Elements (Full Width) */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.12, 0.18, 0.12] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute top-0 left-[-5%] w-[60vw] h-[60vw] max-w-[1000px] max-h-[1000px] bg-[var(--color-status-success)] blur-[100px] rounded-full pointer-events-none -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 2 }}
        className="absolute top-[20%] right-[-5%] w-[70vw] h-[70vw] max-w-[1200px] max-h-[1200px] bg-blue-500 blur-[120px] rounded-full pointer-events-none -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 4 }}
        className="absolute bottom-[-10%] left-[5%] w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] bg-purple-500 blur-[100px] rounded-full pointer-events-none -z-10"
      />

      {/* Main Content Constrained Wrapper */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 md:pt-8 md:pb-24 relative">
        <FloatingInsightWidget />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative z-10 text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] text-[11px] uppercase tracking-widest font-semibold mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-status-success)] animate-pulse" />
            Powered by Gemini Vision
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-text-main)] mb-6 leading-tighest tracking-tight">
            Decode Your <br />
            <span className="italic text-[var(--color-text-muted)] font-light">
              Medical Reports
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-[var(--color-text-faint)] max-w-2xl mx-auto leading-relaxed font-light">
            Upload any clinical laboratory result. Our high-fidelity AI extracts the data and provides elegant, plain-language clinical insights.
          </motion.p>
        </motion.div>

        {/* Upload Zone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
          className="mb-8 border border-[var(--color-border-strong)] rounded-2xl bg-[var(--color-bg-subtle)] shadow-sm hover:border-[var(--color-text-main)] transition-colors duration-300"
        >
          <UploadZone onFileSelected={handleFileSelected} isUploading={isUploading} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <CommandShortcutMenu />
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card border-red-200 bg-red-50 p-4 mb-8 text-center"
          >
            <p className="text-sm font-medium text-[var(--color-status-danger)]">{error}</p>
          </motion.div>
        )}

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20"
        >
          {[
            {
              icon: "optical-character-recognition",
              title: "Flawless Extraction",
              desc: "Natively reads PDFs and messy medical handwriting instantaneously.",
            },
            {
              icon: "brain",
              title: "Clear Explanations",
              desc: "Strips away clinical jargon for perfectly comprehensible insights.",
            },
            {
              icon: "chart-line-up",
              title: "Longitudinal Trends",
              desc: "Maps your biomarkers across multiple uploads to spot health vectors.",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}
              className="glass-card p-8 text-center bg-[var(--color-bg-subtle)]"
            >
              <div className="w-12 h-12 mx-auto bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] rounded-full flex items-center justify-center mb-5 text-[var(--color-text-main)] shadow-sm">
                {feature.icon === "optical-character-recognition" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                )}
                {feature.icon === "brain" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
                )}
                {feature.icon === "chart-line-up" && (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>
                )}
              </div>
              <h3 className="text-[15px] font-bold text-[var(--color-text-main)] mb-2 font-['Inter']">
                {feature.title}
              </h3>
              <p className="text-[13px] text-[var(--color-text-muted)] leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
