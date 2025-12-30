'use client';

import { Search, TrendingUp, PieChart, Zap, List, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { MARKET_DATA } from '@/lib/mockData';
import { formatBillions } from '@/lib/utils';
import StockBadge from '@/components/ui/StockBadge';
import Link from 'next/link';
import Sidebar from '@/components/layout/Sidebar';
import HeaderMobile from '@/components/layout/HeaderMobile';
import NavBarMobile from '@/components/layout/NavBarMobile';

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 flex">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen relative">
                <HeaderMobile />

                <main className="flex-1 overflow-x-hidden">
                    <div className="p-4 lg:p-8 pb-24 animate-in fade-in duration-500 max-w-7xl mx-auto">
                        {/* Header Desktop */}
                        <div className="hidden lg:flex justify-between items-center mb-8">
                            <div>
                                <h1 className="text-2xl font-bold text-white">Market Dashboard</h1>
                                <p className="text-slate-400 text-sm">Overview pasar hari ini berdasarkan data bandarmology.</p>
                            </div>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-emerald-400">IHSG 7,325</div>
                                <div className="text-xs text-slate-400">+0.85% • Net Foreign Buy 450M</div>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="relative mb-8 group max-w-xl">
                            <input
                                type="text"
                                placeholder="Cari kode saham (ex: BBRI, ADRO)"
                                className="w-full bg-slate-800 text-slate-100 pl-10 pr-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-500"
                            />
                            <Search className="absolute left-3 top-3.5 text-slate-500 group-focus-within:text-emerald-500 transition-colors" size={18} />
                        </div>

                        <div className="grid lg:grid-cols-3 gap-6 mb-8">
                            {/* Market Mood - Spans 2 cols on Desktop */}
                            <div className="lg:col-span-2 bg-gradient-to-r from-emerald-900/40 to-slate-900 rounded-xl p-5 border border-emerald-500/20 relative overflow-hidden shadow-lg min-h-[160px] flex flex-col justify-center">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                                        <span className="text-xs font-bold text-emerald-400 tracking-wider">MARKET MOOD</span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mb-2">{MARKET_DATA.mood.status}</h2>
                                    <p className="text-sm lg:text-base text-slate-300 leading-relaxed font-light">&quot;{MARKET_DATA.mood.desc}&quot;</p>
                                </div>
                            </div>

                            {/* Sector Flow - 1 col on Desktop */}
                            <div className="bg-slate-900 rounded-xl p-5 border border-slate-800">
                                <h3 className="text-sm font-bold text-slate-400 mb-4 flex items-center gap-2">
                                    <PieChart size={14} /> ARUS DANA SEKTORAL
                                </h3>
                                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                                    {MARKET_DATA.sectorFlow.map((sec, idx) => (
                                        <div key={idx} className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60 flex justify-between items-center hover:bg-slate-800 transition-colors">
                                            <span className="text-xs text-slate-300 font-medium">{sec.name}</span>
                                            <div className={`text-xs font-bold flex items-center gap-1 ${sec.status === 'inflow' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                {sec.status === 'inflow' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                                {formatBillions(Math.abs(sec.net))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Unusual Activity */}
                            <div>
                                <h3 className="text-sm font-bold text-slate-400 mb-4 flex items-center gap-2">
                                    <Zap size={14} className="text-amber-400" /> UNUSUAL ACTIVITY
                                </h3>
                                <div className="space-y-3">
                                    {MARKET_DATA.unusual.map((item, idx) => (
                                        <Link
                                            key={idx}
                                            href={`/stock/${item.code}`}
                                            className="group bg-slate-800 p-4 rounded-xl border border-slate-700 hover:border-slate-600 flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer shadow-sm"
                                        >
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-bold text-white group-hover:text-emerald-400 transition-colors">{item.code}</span>
                                                    <StockBadge status={item.signal} />
                                                </div>
                                                <p className="text-xs text-slate-400">{item.desc}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-mono text-sm font-medium text-slate-200">{item.broker}</div>
                                                <div className={`text-xs font-bold ${item.signal === 'bullish' ? 'text-emerald-400' : item.signal === 'bearish' ? 'text-rose-400' : 'text-amber-400'}`}>
                                                    {item.action}
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Watchlist Preview */}
                            <div>
                                <div className="flex justify-between items-end mb-4">
                                    <h3 className="text-sm font-bold text-slate-400 flex items-center gap-2">
                                        <List size={14} /> WATCHLIST PREVIEW
                                    </h3>
                                    <Link href="/watchlist" className="text-xs text-emerald-400 font-medium hover:text-emerald-300">Lihat Semua</Link>
                                </div>
                                <div className="bg-slate-800 rounded-xl border border-slate-700 divide-y divide-slate-700">
                                    {['BBRI', 'BBCA', 'GOTO'].map((code) => {
                                        const stock = MARKET_DATA.stocks[code];
                                        return (
                                            <Link key={code} href={`/stock/${code}`} className="p-4 flex justify-between items-center cursor-pointer hover:bg-slate-700/50 transition-colors group">
                                                <div>
                                                    <div className="font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">{code}</div>
                                                    <div className="text-xs text-slate-400 flex items-center gap-1">
                                                        <Clock size={10} /> 2m lalu
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-medium text-white">Rp {stock.price.toLocaleString()}</div>
                                                    <div className={`text-xs font-bold ${stock.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                        {stock.change > 0 ? '+' : ''}{stock.change}%
                                                    </div>
                                                </div>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Disclaimer Footer */}
                    <div className="px-6 pb-28 lg:pb-8 text-center opacity-60 hover:opacity-100 transition-opacity">
                        <p className="text-[10px] text-slate-600 leading-tight">
                            BandarInsight v1.1 • Data Market Delayed 15m<br />
                            Bukan ajakan menjual/membeli (DYOR).
                        </p>
                    </div>
                </main>

                <NavBarMobile />
            </div>
        </div>
    );
}
