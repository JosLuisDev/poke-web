export function SkeletonCard() {
    return (
        <div
            className="glass-card p-4 xl:p-5 flex flex-col items-center gap-3 animate-pulse w-full max-w-[200px] xl:max-w-[220px]"
            aria-hidden="true"
        >
            {/* Sprite placeholder */}
            <div className="w-20 h-20 xl:w-24 xl:h-24 rounded-full bg-slate-800/40 mt-4" />

            {/* Info group placeholder */}
            <div className="flex flex-col items-center gap-2 w-full mt-2">
                <div className="h-3 w-20 rounded-full bg-slate-800/60" />
                <div className="flex gap-2">
                    <div className="h-3 w-10 rounded-full bg-slate-800/40" />
                    <div className="h-3 w-8 rounded-full bg-slate-800/40" />
                </div>
            </div>

            {/* Action placeholder */}
            <div className="mt-1 h-8 w-full rounded-xl bg-slate-800/30" />
        </div>
    )
}
