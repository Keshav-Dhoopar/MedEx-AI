"use client";

import { useCallback, useState } from "react";

interface UploadZoneProps {
    onFileSelected: (file: File) => void;
    isUploading: boolean;
}

export default function UploadZone({ onFileSelected, isUploading }: UploadZoneProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragOver(false);
            const file = e.dataTransfer.files[0];
            if (file) {
                setFileName(file.name);
                onFileSelected(file);
            }
        },
        [onFileSelected]
    );

    const handleFileInput = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) {
                setFileName(file.name);
                onFileSelected(file);
            }
        },
        [onFileSelected]
    );

    return (
        <div
            className={`upload-zone p-12 text-center ${isDragOver ? "drag-over" : ""} ${isUploading ? "pointer-events-none opacity-60" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {isUploading ? (
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-2 border-[var(--color-border-strong)] border-t-[var(--color-accent-primary)] animate-spin" />
                    <div>
                        <p className="text-[15px] font-semibold text-[var(--color-text-main)] font-['Inter']">
                            Reading Architecture...
                        </p>
                        <p className="text-[13px] text-[var(--color-text-muted)] mt-1 tracking-wide">
                            Extracting values securely via Gemini Multimodal.
                        </p>
                    </div>
                </div>
            ) : (
                <label className="flex flex-col items-center gap-4 cursor-pointer">
                    <div className="w-16 h-16 rounded-full bg-[var(--color-bg-base)] flex items-center justify-center border border-[var(--color-border-subtle)] group-hover:bg-[var(--color-accent-light)] transition-colors shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[var(--color-text-main)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-lg font-bold text-[var(--color-text-main)] font-['Inter'] tracking-tight">
                            {fileName ? fileName : "Upload Clinical Report"}
                        </p>
                        <p className="text-sm text-[var(--color-text-muted)] mt-1">
                            Drag & drop or <span className="text-[var(--color-accent-hover)] font-semibold hover:underline">browse files</span>
                        </p>
                        <p className="text-[11px] text-[var(--color-text-faint)] mt-3 uppercase tracking-wider font-semibold">
                            Supports PDF, JPG, PNG
                        </p>
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png,.bmp,.tiff"
                        onChange={handleFileInput}
                    />
                </label>
            )}
        </div>
    );
}
