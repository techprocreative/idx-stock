'use client';

import { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownRight, Activity, BarChart2, AlertTriangle, TrendingUp, ShieldAlert } from 'lucide-react';
import { MARKET_DATA } from '@/lib/mockData';
import { formatBillions } from '@/lib/utils';
import QuickActionModal from '@/components/ui/QuickActionModal';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

export default function StockDetailPage() {
    const params = useParams();
    const router = useRouter();
    const stockCode = params.code as string;
    const stock = MARKET_DATA.stocks[stockCode];

    const [loading, setLoading] = useState(true);
    const [activeQuickAction, setActiveQuickAction] = useState<'foreign' | 'broker' | 'pattern' | 'risk' | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 600);
        return () => clearTimeout(timer);
    }, [stockCode]);

    if (!stock) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center space-y-4">
                <div>
                    <h2 className="text-xl font-bold text-white mb-4">Saham Tidak Ditemukan</h2>
                    <Link href="/dashboard" className="text-emerald-400 font-bold hover:underline">Kembali ke Dashboard</Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950">
                <LoadingSpinner />
            </div>
        );
    }

    const totalVol = stock.accumVal + stock.distVal;
    const buyPct = Math.round((stock.accumVal / totalVol) * 100);
    const sellPct = 100 - buyPct;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            <div className="pb-24 lg:pb-8 animate-in slide-in-from-right duration-300 max-w-7xl mx-auto h-full flex flex-col">
                {/* Header */}
                <div className="sticky top-0 bg-slate-900/95 lg:bg-slate-900 backdrop-blur z-20 border-b border-slate-800 transition-all">
                    <div className="p-4 lg:p-6 flex items-center gap-3">
                        <button onClick={() => router.back()} className="p-2 -ml-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                        </button>
                        <div>
                            <h1 className="font-bold text-white text-lg lg:text-2xl leading-none">{stockCode}</h1>
                            <span className="text-xs text-slate-400">{stock.name}</span>
                        </div>
                        <div className="ml-auto text-right">
                            <div className="font-bold text-white lg:text-xl">Rp {stock.price.toLocaleString()}</div>
                            <div className={`text-xs font-bold px-1.5 py-0.5 rounded ${stock.change >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                {stock.change > 0 ? '+' : ''}{stock.change}%
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 lg:p-8 space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8 overflow-y-auto">

                    {/* Left Column (Desktop) */}
                    <div className="space-y-6">
                        {/* Bandar Battle Visual */}
                        <div className="bg-slate-800 rounded-xl p-5 lg:p-6 border border-slate-700 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 opacity-10">
                                <Activity size={48} />
                            </div>
                            <div className="flex justify-between mb-4 relative z-10">
                                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1"><ArrowUpRight size={12} /> AKUMULASI</span>
                                <span className="text-xs font-bold text-rose-400 flex items-center gap-1">DISTRIBUSI <ArrowDownRight size={12} /></span>
                            </div>

                            {/* Progress Bar */}
                            <div className="h-8 lg:h-12 w-full bg-slate-700 rounded-lg overflow-hidden flex relative shadow-inner mb-4">
                                <div style={{ width: `${buyPct}%` }} className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 flex items-center justify-start pl-3 transition-all duration-1000 ease-out">
                                    <span className="text-[10px] lg:text-xs font-bold text-emerald-950">{buyPct}%</span>
                                </div>
                                <div style={{ width: `${sellPct}%` }} className="h-full bg-gradient-to-l from-rose-600 to-rose-400 flex items-center justify-end pr-3 transition-all duration-1000 ease-out">
                                    <span className="text-[10px] lg:text-xs font-bold text-rose-950">{sellPct}%</span>
                                </div>
                                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-900 z-10 opacity-50"></div>
                            </div>

                            <div className="flex justify-between mt-4 text-sm relative z-10">
                                <div className="space-y-1">
                                    <div className="text-slate-400 text-xs">Top Buyer</div>
                                    <div className="font-bold text-white flex items-center gap-2 text-base">
                                        {stock.topBuyer.code} <span className="text-[9px] uppercase tracking-wider bg-slate-700 px-1.5 py-0.5 rounded text-slate-300 font-medium">Institusi</span>
                                    </div>
                                    <div className="text-xs text-emerald-400 font-medium">Net: {formatBillions(stock.topBuyer.val)}</div>
                                </div>
                                <div className="text-right space-y-1">
                                    <div className="text-slate-400 text-xs">Top Seller</div>
                                    <div className="font-bold text-white text-base">{stock.topSeller.code}</div>
                                    <div className="text-xs text-rose-400 font-medium">Net: {formatBillions(stock.topSeller.val)}</div>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-700 relative z-10">
                                <div className="flex items-center gap-2">
                                    <div className={`px-3 py-2 rounded-lg text-sm font-bold w-full text-center border ${stock.bandarStatus === 'ACCUMULATION' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                            stock.bandarStatus === 'DISTRIBUTION' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                                stock.bandarStatus === 'MARK-UP' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                    stock.bandarStatus === 'MARK-DOWN' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                                                        'bg-slate-500/10 text-slate-300 border-slate-500/20'
                                        }`}>
                                        VERDICT: {stock.bandarStatus.replace('-', ' ')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Desktop) */}
                    <div className="space-y-6">
                        {/* AI Insight Box */}
                        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 rounded-xl p-5 lg:p-6 border border-indigo-500/30 shadow-lg relative min-h-[200px]">
                            <div className="absolute -top-3 -right-3">
                                <div className="bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md">AI ANALYSIS</div>
                            </div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-500/20">B</div>
                                <div>
                                    <div className="font-bold text-indigo-300 text-sm">Analisa Pak Bandar</div>
                                    <div className="text-[10px] text-slate-400">Powered by AI • Updated 5m ago</div>
                                </div>
                            </div>
                            <p className="text-sm lg:text-base text-slate-200 leading-relaxed font-light border-l-2 border-indigo-500/50 pl-3">
                                &quot;{stock.insight}&quot;
                            </p>

                            {/* Detail Grid */}
                            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-indigo-500/20">
                                {stock.details.map((detail, idx) => (
                                    <div key={idx} className="bg-slate-900/50 p-2 rounded-lg text-center">
                                        <div className="text-[10px] text-slate-400 mb-1">{detail.label}</div>
                                        <div className={`text-xs lg:text-sm font-bold ${detail.status === 'good' ? 'text-emerald-400' :
                                                detail.status === 'bad' ? 'text-rose-400' :
                                                    detail.status === 'warning' ? 'text-amber-400' : 'text-slate-300'
                                            }`}>{detail.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions Grid */}
                        <div>
                            <h3 className="text-sm font-bold text-white mb-3">Quick Actions</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setActiveQuickAction('foreign')}
                                    className="bg-slate-800 p-3 lg:p-4 rounded-xl border border-slate-700 flex flex-col items-center justify-center gap-2 hover:bg-slate-700 active:scale-95 transition-all group"
                                >
                                    <BarChart2 className="text-emerald-500 group-hover:scale-110 transition-transform" size={24} />
                                    <span className="text-xs font-medium text-slate-300">Foreign Flow</span>
                                </button>
                                <button
                                    onClick={() => setActiveQuickAction('broker')}
                                    className="bg-slate-800 p-3 lg:p-4 rounded-xl border border-slate-700 flex flex-col items-center justify-center gap-2 hover:bg-slate-700 active:scale-95 transition-all group"
                                >
                                    <AlertTriangle className="text-amber-500 group-hover:scale-110 transition-transform" size={24} />
                                    <span className="text-xs font-medium text-slate-300">Broker Check</span>
                                </button>
                                <button
                                    onClick={() => setActiveQuickAction('pattern')}
                                    className="bg-slate-800 p-3 lg:p-4 rounded-xl border border-slate-700 flex flex-col items-center justify-center gap-2 hover:bg-slate-700 active:scale-95 transition-all group"
                                >
                                    <TrendingUp className="text-blue-500 group-hover:scale-110 transition-transform" size={24} />
                                    <span className="text-xs font-medium text-slate-300">Pattern Scan</span>
                                </button>
                                <button
                                    onClick={() => setActiveQuickAction('risk')}
                                    className="bg-slate-800 p-3 lg:p-4 rounded-xl border border-slate-700 flex flex-col items-center justify-center gap-2 hover:bg-slate-700 active:scale-95 transition-all group"
                                >
                                    <ShieldAlert className="text-rose-500 group-hover:scale-110 transition-transform" size={24} />
                                    <span className="text-xs font-medium text-slate-300">Risk Check</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Action Modal */}
            <QuickActionModal
                isOpen={!!activeQuickAction}
                onClose={() => setActiveQuickAction(null)}
                type={activeQuickAction}
                stock={stock}
            />
        </div>
    );
}
