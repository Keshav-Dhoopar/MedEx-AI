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
}: ParameterCardProps) {
    return (
        <div className="glass-card p-6 bg-[var(--color-bg-base)] border border-[var(--color-border-subtle)] shadow-sm hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                    <h3 className="text-[17px] font-bold text-[var(--color-text-main)] font-['Inter']">
                        {term}
                    </h3>
                    <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-3xl font-black text-[var(--color-text-main)] tracking-tight">
                            {value !== null ? value : "—"}
                        </span>
                        <span className="text-[13px] font-semibold text-[var(--color-text-muted)]">{unit}</span>
                        {ref_range && (
                            <span className="text-[11px] font-medium text-[var(--color-text-faint)] ml-3 px-2.5 py-1 rounded-md bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)]">
                                Ref: {ref_range}
                            </span>
                        )}
                    </div>
                </div>
                <StatusBadge status={status} />
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-[var(--color-border-subtle)] mb-5" />

            {/* Simple Meaning */}
            <div className="mb-5">
                <h4 className="text-[10px] font-bold text-[var(--color-text-faint)] uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>
                    What This Means
                </h4>
                <p className="text-[14px] text-[var(--color-text-muted)] font-medium leading-relaxed font-['Inter']">
                    {simple_meaning}
                </p>
            </div>

            {/* Why It Matters */}
            <div className="mb-5">
                <h4 className="text-[10px] font-bold text-[var(--color-text-faint)] uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" /></svg>
                    Why It Matters
                </h4>
                <p className="text-[14px] text-[var(--color-text-muted)] font-medium leading-relaxed font-['Inter']">
                    {why_it_matters}
                </p>
            </div>

            {/* Questions to Ask */}
            {questions && questions.length > 0 && (
                <div className="bg-[var(--color-bg-subtle)] p-4 rounded-xl border border-[var(--color-border-subtle)] mt-2">
                    <h4 className="text-[10px] font-bold text-[var(--color-text-faint)] uppercase tracking-[0.2em] mb-3 flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
                        Discussion Points
                    </h4>
                    <ul className="space-y-2">
                        {questions.map((q, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2.5 text-[13px] font-semibold text-[var(--color-text-main)]"
                            >
                                <span className="text-[var(--color-text-faint)] shrink-0 font-bold">•</span>
                                <span className="font-['Inter'] leading-tight">{q}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
