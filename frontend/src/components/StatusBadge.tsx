interface StatusBadgeProps {
    status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
    const normalized = status?.toLowerCase() || "normal";

    const config: Record<string, { class: string; label: string; icon: string }> = {
        normal: { class: "badge-normal", label: "Normal", icon: "✓" },
        borderline: { class: "badge-borderline", label: "Borderline", icon: "!" },
        abnormal: { class: "badge-abnormal", label: "Abnormal", icon: "⚠" },
    };

    const { class: badgeClass, label, icon } = config[normalized] || config.normal;

    return (
        <span className={`${badgeClass} inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase`}>
            <span>{icon}</span>
            {label}
        </span>
    );
}
