export default function Footer() {
    return (
        <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-base)]/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <img src="/logo.svg" alt="MedEx Logo" className="w-5 h-5 rounded-md shadow-sm grayscale opacity-70" />
                        <span className="text-xs text-[var(--color-text-muted)] font-medium tracking-tight">
                            MedEx AI © 2026
                        </span>
                    </div>

                    <p className="text-[11px] text-[var(--color-text-faint)] tracking-widest uppercase font-semibold">
                        High-Fidelity Clinical Data Extraction
                    </p>
                </div>
            </div>
        </footer>
    );
}
