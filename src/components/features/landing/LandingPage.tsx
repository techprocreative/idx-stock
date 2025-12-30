'use client';

import { Zap, ArrowUpRight, CheckCircle, User, MessageSquare, Activity, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden selection:bg-emerald-500/30">
            {/* Navbar Landing */}
            <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <span className="font-bold text-white text-xl">B</span>
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden sm:block">Bandar<span className="text-emerald-400">Insight</span></span>
                </div>
                <div className="flex gap-4 items-center">
                    <button onClick={() => document.getElementById('pricing')?.scrollIntoView()} className="text-sm text-slate-300 hover:text-white hidden sm:block">Harga</button>
                    <Link
                        href="/dashboard"
                        className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-full border border-slate-700 transition-all text-sm"
                    >
                        Masuk
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 pt-16 pb-24 lg:pt-32 text-center lg:text-left grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                        <Zap size={14} fill="currentColor" /> AI-Powered Stock Intelligence
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                        Baca Pikiran <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Bandar Saham</span> <br />
                        Dalam 30 Detik
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                        Berhenti menebak-nebak. Biarkan AI kami menganalisa ribuan transaksi broker secara real-time dan memberitahu Anda mana akumulasi, mana distribusi.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link
                            href="/dashboard"
                            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                        >
                            Coba Sekarang Gratis <ArrowUpRight size={20} />
                        </Link>
                        <button className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-slate-200 font-bold rounded-xl border border-slate-700 transition-all">
                            Lihat Demo
                        </button>
                    </div>
                    <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-950"></div>
                            <div className="w-8 h-8 rounded-full bg-slate-600 border-2 border-slate-950"></div>
                            <div className="w-8 h-8 rounded-full bg-slate-500 border-2 border-slate-950"></div>
                        </div>
                        <p>Dipercaya 15.000+ trader ritel</p>
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="relative animate-in zoom-in-50 duration-1000 delay-200 lg:h-[600px] flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-blue-500/20 rounded-full blur-[100px] opacity-50"></div>
                    <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-2xl max-w-sm mx-auto transform rotate-[-5deg] hover:rotate-0 transition-all duration-500">
                        {/* Mock Mobile UI */}
                        <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-4">
                            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                                <div className="flex gap-2 items-center">
                                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">B</div>
                                    <span className="font-bold">BandarInsight</span>
                                </div>
                                <User size={20} className="text-slate-500" />
                            </div>
                            <div className="bg-gradient-to-r from-emerald-900/40 to-slate-900 p-4 rounded-xl border border-emerald-500/20">
                                <div className="text-xs text-emerald-400 font-bold mb-1">MARKET MOOD</div>
                                <div className="text-white font-bold text-lg">CAUTIOUSLY BULLISH</div>
                                <div className="text-slate-400 text-xs mt-1">Asing akumulasi di Banking.</div>
                            </div>
                            <div className="space-y-2">
                                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                                    <div>
                                        <div className="font-bold text-white">BBRI</div>
                                        <div className="text-[10px] text-emerald-400">Akumulasi ZP</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-white">Rp 5.625</div>
                                        <div className="text-xs text-emerald-400">+1.25%</div>
                                    </div>
                                </div>
                                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                                    <div>
                                        <div className="font-bold text-white">GOTO</div>
                                        <div className="text-[10px] text-rose-400">Distribusi MG</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-white">Rp 68</div>
                                        <div className="text-xs text-rose-400">-3.2%</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="bg-slate-900 py-24 border-y border-slate-800">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Bukan Sekadar Data Tabel</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Kami menerjemahkan data broker summary yang rumit menjadi insight yang bisa dipahami pemula dalam hitungan detik.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: MessageSquare, title: "Tanya 'Pak Bandar'", desc: "Chat dengan AI persona mentor yang menjelaskan kondisi pasar dengan bahasa santai." },
                            { icon: Activity, title: "Bandar Battle", desc: "Visualisasi instan pertarungan antara buyer (akumulasi) dan seller (distribusi)." },
                            { icon: ShieldAlert, title: "Anti-FOMO", desc: "Sistem peringatan dini jika harga naik tapi didorong oleh ritel, bukan bandar." }
                        ].map((f, i) => (
                            <div key={i} className="p-8 bg-slate-950 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-colors">
                                <f.icon className="w-12 h-12 text-emerald-500 mb-6" />
                                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pricing Section */}
            <div id="pricing" className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Investasi Leher ke Atas</h2>
                    <p className="text-slate-400">Lebih murah dari biaya komisi trading satu kali rugi.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Free Tier */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col">
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-slate-300">Pemula</h3>
                            <div className="text-4xl font-bold mt-2">Rp 0</div>
                            <div className="text-sm text-slate-500">Selamanya</div>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> Data delay 15 menit</li>
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> 5x Tanya AI / hari</li>
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> 3 Saham Watchlist</li>
                        </ul>
                        <Link href="/dashboard" className="w-full py-3 rounded-xl border border-slate-700 font-bold hover:bg-slate-800 transition-colors text-center">Daftar Gratis</Link>
                    </div>

                    {/* Pro Tier */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-emerald-500 relative flex flex-col transform scale-105 shadow-2xl shadow-emerald-900/20">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Paling Laris</div>
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-emerald-400">Trader Pro</h3>
                            <div className="text-4xl font-bold mt-2 text-white">Rp 99rb</div>
                            <div className="text-sm text-slate-500">per bulan</div>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex gap-3 text-sm text-white"><CheckCircle size={16} className="text-emerald-500" /> Data Real-time</li>
                            <li className="flex gap-3 text-sm text-white"><CheckCircle size={16} className="text-emerald-500" /> Unlimited Tanya AI</li>
                            <li className="flex gap-3 text-sm text-white"><CheckCircle size={16} className="text-emerald-500" /> Unlimited Watchlist</li>
                            <li className="flex gap-3 text-sm text-white"><CheckCircle size={16} className="text-emerald-500" /> Deteksi &quot;Bandar Trap&quot;</li>
                        </ul>
                        <Link href="/dashboard" className="w-full py-3 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/25 text-center">Mulai Trial Pro</Link>
                    </div>

                    {/* Sultan Tier */}
                    <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col">
                        <div className="mb-4">
                            <h3 className="text-lg font-bold text-slate-300">Sultan</h3>
                            <div className="text-4xl font-bold mt-2">Rp 299rb</div>
                            <div className="text-sm text-slate-500">per bulan</div>
                        </div>
                        <ul className="space-y-4 mb-8 flex-1">
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> Semua Fitur Pro</li>
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> Konsultasi Privat</li>
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> API Access</li>
                            <li className="flex gap-3 text-sm text-slate-300"><CheckCircle size={16} className="text-emerald-500" /> Early Access Fitur Baru</li>
                        </ul>
                        <Link href="/dashboard" className="w-full py-3 rounded-xl border border-slate-700 font-bold hover:bg-slate-800 transition-colors text-center">Hubungi Sales</Link>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-slate-900 py-12 text-center text-slate-600 text-sm">
                <p>&copy; 2025 BandarInsight. Dibuat dengan ☕ untuk Trader Indonesia.</p>
            </footer>
        </div>
    );
}
