import StatusBadge from "./StatusBadge";

interface ParameterCardProps {
    term: string;
    value: number | null;
    unit: string;
    ref_range: string;
    status: string;
    simple_meaning: string;
    why_it_matters: string;
    questions: string[];
    index: number;
}

export default function ParameterCard({
    term,
    value,
    unit,
    ref_range,
    status,
    simple_meaning,
    why_it_matters,
    questions,
    index,
}: ParameterCardProps) {
    return (
        <div
            className="glass-card p-6 animate-fade-in-up"
            style={{ animationDelay: `${index * 80}ms` }}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)]">
                        {term}
                    </h3>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-2xl font-bold text-[var(--color-accent-light)]">
                            {value !== null ? value : "—"}
                        </span>
                        <span className="text-sm text-[var(--color-text-muted)]">{unit}</span>
                        {ref_range && (
                            <span className="text-xs text-[var(--color-text-muted)] ml-2 px-2 py-0.5 rounded-md bg-[var(--color-surface-light)]">
                                Ref: {ref_range}
                            </span>
                        )}
                    </div>
                </div>
                <StatusBadge status={status} />
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent mb-4" />

            {/* Simple Meaning */}
            <div className="mb-4">
                <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1.5">
                    💡 What This Means
                </h4>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {simple_meaning}
                </p>
            </div>

            {/* Why It Matters */}
            <div className="mb-4">
                <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-1.5">
                    🎯 Why It Matters
                </h4>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {why_it_matters}
                </p>
            </div>

            {/* Questions to Ask */}
            {questions && questions.length > 0 && (
                <div>
                    <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">
                        🩺 Questions for Your Doctor
                    </h4>
                    <ul className="space-y-1.5">
                        {questions.map((q, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-[var(--color-accent-light)]"
                            >
                                <span className="text-[var(--color-accent)] mt-0.5 shrink-0">→</span>
                                <span>{q}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
