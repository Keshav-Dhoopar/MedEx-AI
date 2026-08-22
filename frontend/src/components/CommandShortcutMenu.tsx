import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const commands = [
    { label: "View Sample: Healthy Patient Report", path: "/results/3" },
    { label: "View Sample: At-Risk Patient Report", path: "/results/1" },
    { label: "See Patient Improvement Trends", path: "/profile" },
    { label: "Analyze a New Medical Report", path: "/" }
];

export default function CommandShortcutMenu() {
    const router = useRouter();

    return (
        <div className="mt-8 mb-12 flex flex-col items-center w-full max-w-3xl mx-auto px-4">
            <h3 className="text-[12px] text-[var(--color-text-muted)] font-semibold mb-5 uppercase tracking-widest text-center w-full">
                Quick Actions / Examples
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                {commands.map((cmd, idx) => (
                    <motion.button
                        key={idx}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center justify-center w-full px-6 py-3.5 bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] rounded-xl text-sm text-[var(--color-text-main)] shadow-sm hover:border-[var(--color-text-main)] hover:shadow-md transition-all duration-200"
                        onClick={() => router.push(cmd.path)}
                    >
                        <span className="font-medium font-['Inter'] truncate">{cmd.label}</span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
