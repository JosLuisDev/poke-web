interface NavbarProps {
    count: number
    loading: boolean
}

export function Navbar({ count, loading }: NavbarProps) {
    return (
        <nav
            className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50"
            aria-label="Main navigation"
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
                {/* Logo Section */}
                <div className="flex items-center gap-3 group cursor-default">
                    <svg
                        width="28"
                        height="28"
                        viewBox="0 0 100 100"
                        aria-hidden="true"
                        className="flex-shrink-0 drop-shadow-[0_0_8px_rgba(239,68,68,0.3)] transition-transform duration-500 group-hover:rotate-180"
                    >
                        <circle cx="50" cy="50" r="48" fill="#ef4444" stroke="#b91c1c" strokeWidth="4" />
                        <path d="M2 50 Q2 50 98 50" stroke="#b91c1c" strokeWidth="4" fill="none" />
                        <rect x="0" y="44" width="100" height="12" fill="white" fillOpacity="0.1" />
                        <line x1="2" y1="50" x2="98" y2="50" stroke="#1e293b" strokeWidth="5" />
                        <circle cx="50" cy="50" r="14" fill="white" stroke="#1e293b" strokeWidth="4" />
                        <circle cx="50" cy="50" r="6" fill="#1e293b" />
                    </svg>
                    <h1 className="font-black text-white tracking-tighter text-xl uppercase italic select-none">
                        Pokédex
                    </h1>
                </div>

                {/* Status Section */}
                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest tabular-nums select-none">
                    {loading ? (
                        <span className="animate-pulse text-yellow-500/50">Synchronizing…</span>
                    ) : (
                        <span className="flex items-center gap-2.5">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            {count.toLocaleString()} Signals detected
                        </span>
                    )}
                </div>
            </div>
        </nav>
    )
}
