import { X, BarChart2, AlertTriangle, TrendingUp, ShieldAlert, ArrowUpRight, ArrowDownRight, CheckCircle } from 'lucide-react';
import { StockData } from '@/lib/mockData';
import { formatBillions } from '@/lib/utils';

interface QuickActionModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'foreign' | 'broker' | 'pattern' | 'risk' | null;
    stock: StockData | null;
}

export default function QuickActionModal({ isOpen, onClose, type, stock }: QuickActionModalProps) {
    if (!isOpen || !stock) return null;

    const renderContent = () => {
        switch (type) {
            case 'foreign':
                return (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-emerald-500/20 rounded-lg">
                                <BarChart2 className="text-emerald-500" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg">Foreign Flow</h3>
                                <p className="text-xs text-slate-400">Arus dana asing 5 hari terakhir</p>
                            </div>
                        </div>

                        <div className="flex items-end justify-between h-32 gap-2 mt-6 pb-2 border-b border-slate-700">
                            {stock.foreignHistory ? stock.foreignHistory.map((val, idx) => (
                                <div key={idx} className="w-full flex flex-col items-center gap-1 group">
                                    <span className={`text-[10px] font-bold ${val >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {val}M
                                    </span>
                                    <div
                                        className={`w-full rounded-t-sm transition-all duration-500 group-hover:opacity-80 ${val >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                        style={{ height: `${Math.min(Math.abs(val), 100)}%` }}
                                    ></div>
                                    <span className="text-[10px] text-slate-500">H-{5 - idx - 1}</span>
                                </div>
                            )) : <p className="text-slate-400 text-sm">Data tidak tersedia</p>}
                        </div>

                        <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 mt-4">
                            <p className="text-sm text-slate-300">
                                <span className="font-bold text-white">Insight:</span> {
                                    stock.details.find(d => d.label === 'Foreign Flow')?.status === 'good'
                                        ? "Asing mengakumulasi konsisten. Indikasi smart money masuk."
                                        : stock.details.find(d => d.label === 'Foreign Flow')?.status === 'bad'
                                            ? "Asing terus jualan (Net Sell). Waspada tekanan jual."
                                            : "Flow asing masih netral/mixed. Belum ada arah jelas."
                                }
                            </p>
                        </div>
                    </div>
                );
            case 'broker':
                return (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-amber-500/20 rounded-lg">
                                <AlertTriangle className="text-amber-500" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg">Bandar Detective</h3>
                                <p className="text-xs text-slate-400">Analisa Top Buyer vs Seller</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-2">
                            <div className="bg-slate-800/50 p-3 rounded-xl border border-emerald-500/30">
                                <div className="text-xs text-emerald-400 font-bold mb-2 flex items-center gap-1"><ArrowUpRight size={12} /> TOP BUYER</div>
                                <div className="text-xl font-bold text-white mb-1">{stock.topBuyer.code}</div>
                                <div className="text-xs text-slate-400">{stock.topBuyer.name}</div>
                                <div className="mt-2 text-sm font-mono text-emerald-400">Net: {formatBillions(stock.topBuyer.val)}</div>
                            </div>
                            <div className="bg-slate-800/50 p-3 rounded-xl border border-rose-500/30">
                                <div className="text-xs text-rose-400 font-bold mb-2 flex items-center gap-1"><ArrowDownRight size={12} /> TOP SELLER</div>
                                <div className="text-xl font-bold text-white mb-1">{stock.topSeller.code}</div>
                                <div className="text-xs text-slate-400">{stock.topSeller.name}</div>
                                <div className="mt-2 text-sm font-mono text-rose-400">Net: {formatBillions(stock.topSeller.val)}</div>
                            </div>
                        </div>

                        <div className="bg-amber-500/10 p-3 rounded-lg border border-amber-500/20 mt-2">
                            <p className="text-sm text-amber-200">
                                Broker Summary menunjukkan fase <strong>{stock.bandarStatus}</strong>.
                                {stock.bandarStatus === 'ACCUMULATION' && " Broker institusi tampung barang dari ritel."}
                                {stock.bandarStatus === 'DISTRIBUTION' && " Broker bandar buang barang ke pasar."}
                            </p>
                        </div>
                    </div>
                );
            case 'pattern':
                return (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-blue-500/20 rounded-lg">
                                <TrendingUp className="text-blue-500" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg">Pattern Scanner</h3>
                                <p className="text-xs text-slate-400">Pola teknikal & bandarmology</p>
                            </div>
                        </div>

                        <div className="space-y-2 mt-2">
                            {stock.patterns && stock.patterns.length > 0 ? stock.patterns.map((pat, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-slate-800 p-3 rounded-lg border border-slate-700">
                                    <span className="text-slate-200 font-medium">{pat}</span>
                                    <CheckCircle size={16} className="text-emerald-500" />
                                </div>
                            )) : <div className="text-slate-400 text-sm">Tidak ada pola signifikan terdeteksi.</div>}
                        </div>

                        <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                            <p className="text-xs text-blue-200">
                                *Pattern scan menggunakan timeframe 1H dan Daily dikombinasikan dengan anomali volume.
                            </p>
                        </div>
                    </div>
                );
            case 'risk':
                return (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-rose-500/20 rounded-lg">
                                <ShieldAlert className="text-rose-500" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg">Risk Analyzer</h3>
                                <p className="text-xs text-slate-400">Profil risiko saat ini</p>
                            </div>
                        </div>

                        <div className="text-center py-6">
                            <div className="text-sm text-slate-400 mb-1">RISK LEVEL</div>
                            <div className={`text-3xl font-bold mb-2 ${stock.riskLevel === 'Low' ? 'text-emerald-400' :
                                    stock.riskLevel === 'Medium' ? 'text-amber-400' : 'text-rose-500'
                                }`}>
                                {stock.riskLevel || "Unknown"}
                            </div>
                            <div className="inline-block px-4 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs">
                                Volatility Index: {stock.riskLevel === 'High' ? '85/100' : stock.riskLevel === 'Medium' ? '50/100' : '20/100'}
                            </div>
                        </div>

                        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                            <h4 className="text-xs font-bold text-slate-500 mb-2 uppercase">Risk Factor</h4>
                            <p className="text-sm text-white leading-relaxed">
                                &quot;{stock.riskReason || "Analisa risiko standar."}&quot;
                            </p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-slate-900 w-full max-w-sm rounded-2xl border border-slate-800 shadow-2xl relative animate-in zoom-in-95 duration-200 overflow-hidden">
                {/* Modal Header Decoration */}
                <div className={`h-1 w-full ${type === 'foreign' ? 'bg-emerald-500' :
                        type === 'broker' ? 'bg-amber-500' :
                            type === 'pattern' ? 'bg-blue-500' : 'bg-rose-500'
                    }`}></div>

                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 p-1 rounded-full hover:bg-slate-800 text-slate-400 transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="p-6">
                    {renderContent()}
                </div>

                <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-center">
                    <button onClick={onClose} className="text-sm font-bold text-slate-400 hover:text-white transition-colors">
                        Tutup Analisa
                    </button>
                </div>
            </div>
        </div>
    );
}
