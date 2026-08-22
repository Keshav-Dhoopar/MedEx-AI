"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Header() {
    const pathname = usePathname();
    const { data: session } = useSession();

    const navLinks = [
        {
            href: "/",
            label: "Upload",
            icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
        },
        {
            href: "/history",
            label: "History",
            icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        },
        {
            href: "/profile",
            label: "Profile",
            icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
        },
        {
            href: "/how-it-works",
            label: "How It Works",
            icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.516 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>
        },
        {
            href: "/about",
            label: "About",
            icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>
        },
    ];

    return (
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-[var(--color-bg-base)]/80 border-b border-[var(--color-border-subtle)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo Segment */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <img src="/logo.svg" alt="MedEx AI Logo" className="w-8 h-8 shadow-sm group-hover:scale-105 transition-transform duration-300 rounded-[10px]" />
                        <span className="text-xl font-black tracking-tighter text-[var(--color-text-main)] font-['Inter']">
                            MedEx<span className="font-light text-[var(--color-text-faint)]">AI</span>
                        </span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-2">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                                        ? "bg-[var(--color-text-main)] text-white shadow-sm"
                                        : "text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-bg-subtle)]"
                                        }`}
                                >
                                    <span className="flex items-center justify-center opacity-70">{link.icon}</span>
                                    <span>{link.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Authentication User Flow */}
                    <div className="flex items-center gap-3">
                        {session ? (
                            <div className="flex items-center gap-3">
                                <span className="hidden sm:block text-xs font-medium text-[var(--color-text-muted)]">
                                    {session.user?.name}
                                </span>
                                <button
                                    onClick={() => signOut()}
                                    className="px-4 py-1.5 text-xs font-medium rounded-full bg-[var(--color-bg-subtle)] border border-[var(--color-border-subtle)] text-[var(--color-text-main)] hover:bg-[var(--color-bg-base)] transition-all shadow-sm"
                                >
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => signIn()}
                                className="px-5 py-2 text-sm font-semibold rounded-full bg-[var(--color-text-main)] text-white hover:bg-[var(--color-accent-hover)] transition-all shadow-md shadow-gray-200"
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Disclaimer banner */}
            <div className="bg-amber-50 border-t border-amber-100 px-4 py-1.5 flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 text-amber-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-[11px] font-medium text-amber-700/80 uppercase tracking-widest">
                    Educational tool only. Consult a licensed doctor for medical advice.
                </p>
            </div>
        </header>
    );
}
