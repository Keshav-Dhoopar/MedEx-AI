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
                    <div className="w-16 h-16 rounded-full border-4 border-[var(--color-accent)]/30 border-t-[var(--color-accent)] animate-spin" />
                    <div>
                        <p className="text-lg font-semibold text-[var(--color-text-primary)]">
                            Reading your report...
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                            Extracting and analyzing medical parameters
                        </p>
                    </div>
                </div>
            ) : (
                <label className="flex flex-col items-center gap-4 cursor-pointer">
                    <div className="w-20 h-20 rounded-2xl bg-[var(--color-accent)]/10 flex items-center justify-center border border-[var(--color-accent)]/20 group-hover:bg-[var(--color-accent)]/20 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-lg font-semibold text-[var(--color-text-primary)]">
                            {fileName ? fileName : "Drop your lab report here"}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                            or <span className="text-[var(--color-accent)] font-medium hover:underline">browse files</span>
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-3">
                            Supports PDF, JPG, PNG — CBC, Lipid Profile, Thyroid Panel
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
