'use client';

import { List, ChevronRight } from 'lucide-react';
import { MARKET_DATA } from '@/lib/mockData';
import Link from 'next/link';
import Sidebar from '@/components/layout/Sidebar';
import HeaderMobile from '@/components/layout/HeaderMobile';
import NavBarMobile from '@/components/layout/NavBarMobile';

export default function WatchlistPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 flex">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col min-h-screen relative">
                <HeaderMobile />

                <main className="flex-1 overflow-x-hidden">
                    <div className="p-4 lg:p-8 pb-24 animate-in fade-in duration-300 max-w-7xl mx-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl lg:text-2xl font-bold text-white flex items-center gap-2">
                                <List size={24} className="text-emerald-400" /> Watchlist Saya
                            </h2>
                            <button className="hidden lg:block bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                                + Tambah Saham
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {Object.keys(MARKET_DATA.stocks).map((code) => {
                                const stock = MARKET_DATA.stocks[code];
                                const statusColor = stock.bandarStatus === 'ACCUMULATION' ? 'text-emerald-400' :
                                    stock.bandarStatus === 'DISTRIBUTION' ? 'text-rose-400' :
                                        stock.bandarStatus === 'MARK-UP' ? 'text-blue-400' : 'text-slate-400';

                                return (
                                    <Link key={code} href={`/stock/${code}`} className="group bg-slate-800 p-4 lg:p-6 rounded-xl border border-slate-700 hover:border-emerald-500/50 cursor-pointer transition-all hover:-translate-y-1 shadow-sm">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="font-bold text-lg lg:text-xl text-white group-hover:text-emerald-400 transition-colors">{code}</h3>
                                                <span className="text-xs text-slate-400">{stock.name}</span>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-bold text-white lg:text-lg">Rp {stock.price.toLocaleString()}</div>
                                                <div className={`text-xs font-bold ${stock.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                    {stock.change > 0 ? '+' : ''}{stock.change}%
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-4 border-t border-slate-700/50 flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-slate-500">Status:</span>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 ${statusColor} border border-slate-700`}>
                                                    {stock.bandarStatus}
                                                </span>
                                            </div>
                                            <ChevronRight size={16} className="text-slate-600 group-hover:text-white transition-colors" />
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                        <button className="lg:hidden mt-4 w-full py-3 rounded-xl border border-dashed border-slate-700 text-slate-500 text-sm font-medium hover:bg-slate-800 hover:text-slate-300 hover:border-slate-500 transition-all">
                            + Tambah Saham
                        </button>
                    </div>
                </main>

                <NavBarMobile />
            </div>
        </div>
    );
}
