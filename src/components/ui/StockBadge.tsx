interface StockBadgeProps {
    status: 'bullish' | 'bearish' | 'warning' | 'neutral';
}

export default function StockBadge({ status }: StockBadgeProps) {
    const styles = {
        bullish: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        bearish: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        neutral: "bg-slate-500/10 text-slate-400 border-slate-500/20"
    };

    return (
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${styles[status] || styles.neutral}`}>
            {status.toUpperCase()}
        </span>
    );
}
