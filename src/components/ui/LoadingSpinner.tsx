export default function LoadingSpinner() {
    return (
        <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-6">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-slate-700 border-t-emerald-500 rounded-full animate-spin"></div>
            </div>
            <div className="animate-pulse space-y-2">
                <h2 className="text-xl font-bold text-white">Menganalisa Data Bandar...</h2>
                <p className="text-slate-400 text-sm italic">&quot;Keputusan terbaik dibuat dengan kepala dingin 🧊&quot;</p>
            </div>
        </div>
    );
}
