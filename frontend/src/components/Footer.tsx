export default function Footer() {
    return (
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-background)]/90 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <img src="/logo.svg" alt="MedEx Logo" className="w-6 h-6 rounded-md shadow-sm" />
                        <span className="text-sm text-[var(--color-text-secondary)] font-semibold">
                            MedEx AI © 2026
                        </span>
                    </div>

                    <div className="glass-card px-4 py-2 text-center">
                        <p className="text-xs text-amber-400/90 font-medium">
                            ⚕️ This is an educational tool, not a medical diagnosis. Always consult a licensed doctor.
                        </p>
                    </div>

                    <p className="text-xs text-[var(--color-text-muted)]">
                        Built for demo purposes only
                    </p>
                </div>
            </div>
        </footer>
    );
}
