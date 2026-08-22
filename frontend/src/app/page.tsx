"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import UploadZone from "@/components/UploadZone";

const API_BASE = "http://localhost:8000";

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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-[var(--color-accent-light)] text-xs font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-[var(--color-green)] animate-pulse" />
          AI-Powered Medical Report Analysis
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-text-primary)] mb-4 leading-tight">
          Understand Your
          <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            {" "}Lab Reports
          </span>
        </h1>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Upload your medical report and get clear, plain-language explanations for every test result.
          Track your health trends over time.
        </p>
      </div>

      {/* Upload Zone */}
      <div className="mb-8 animate-pulse-glow rounded-2xl">
        <UploadZone onFileSelected={handleFileSelected} isUploading={isUploading} />
      </div>

      {/* Error */}
      {error && (
        <div className="glass-card border-red-500/30 bg-red-500/8 p-4 mb-8 text-center">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Feature cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
        {[
          {
            icon: "🔬",
            title: "Smart Extraction",
            desc: "Automatically detects test parameters from PDFs and images",
          },
          {
            icon: "💬",
            title: "Plain Language",
            desc: "AI explains medical jargon in words anyone can understand",
          },
          {
            icon: "📈",
            title: "Track Trends",
            desc: "See how your health values change across multiple reports",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="glass-card p-5 text-center animate-fade-in-up"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className="text-3xl mb-3">{feature.icon}</div>
            <h3 className="text-sm font-bold text-[var(--color-text-primary)] mb-1">
              {feature.title}
            </h3>
            <p className="text-xs text-[var(--color-text-secondary)]">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
