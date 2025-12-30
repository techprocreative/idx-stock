'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, Zap, Shield, AlertTriangle, Target, ArrowUpDown, ChevronRight, Search, MessageSquare, X, Send } from 'lucide-react';
import Link from 'next/link';
import { MARKET_DATA, StockData } from '@/lib/mockData';
import { formatCurrency, formatBillions } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import HeaderMobile from '@/components/layout/HeaderMobile';
import NavBarMobile from '@/components/layout/NavBarMobile';

interface ScreenType {
    id: string;
    name: string;
    icon: React.ElementType;
    color: string;
    description: string;
    filter: (code: string, stock: StockData) => boolean;
}

interface AIMessage {
    id: number;
    sender: 'user' | 'ai';
    text: string;
}

const screens: ScreenType[] = [
    {
        id: 'top-gainers',
        name: 'Top Gainers',
        icon: TrendingUp,
        color: 'emerald',
        description: 'Saham naik > 2%',
        filter: (_, stock) => stock.change >= 2
    },
    {
        id: 'top-losers',
        name: 'Top Losers',
        icon: TrendingDown,
        color: 'rose',
        description: 'Saham turun > 2%',
        filter: (_, stock) => stock.change <= -2
    },
    {
        id: 'accumulation',
        name: 'Bandar Akumulasi',
        icon: Users,
        color: 'blue',
        description: 'Fase akumulasi',
        filter: (_, stock) => stock.bandarStatus === 'ACCUMULATION'
    },
    {
        id: 'distribution',
        name: 'Bandar Distribusi',
        icon: AlertTriangle,
        color: 'orange',
        description: 'Fase distribusi',
        filter: (_, stock) => stock.bandarStatus === 'DISTRIBUTION' || stock.bandarStatus === 'MARK-DOWN'
    },
    {
        id: 'volume-spike',
        name: 'Volume Spike',
        icon: Zap,
        color: 'amber',
        description: 'Volume > 2x rata-rata',
        filter: (_, stock) => stock.volume > stock.avgVolume * 1.5
    },
    {
        id: 'foreign-buy',
        name: 'Asing Net Buy',
        icon: DollarSign,
        color: 'cyan',
        description: 'Net buy asing > 50M',
        filter: (_, stock) => stock.foreignNetFlow >= 50
    },
    {
        id: 'foreign-sell',
        name: 'Asing Net Sell',
        icon: DollarSign,
        color: 'pink',
        description: 'Net sell asing > 50M',
        filter: (_, stock) => stock.foreignNetFlow <= -40
    },
    {
        id: 'low-risk',
        name: 'Low Risk',
        icon: Shield,
        color: 'teal',
        description: 'Risk level rendah',
        filter: (_, stock) => stock.riskLevel === 'Low'
    },
    {
        id: 'high-risk',
        name: 'High Risk',
        icon: AlertTriangle,
        color: 'red',
        description: 'Risk level tinggi',
        filter: (_, stock) => stock.riskLevel === 'High' || stock.riskLevel === 'Medium-High'
    },
    {
        id: 'lq45',
        name: 'LQ45 Movers',
        icon: Target,
        color: 'violet',
        description: 'Anggota LQ45',
        filter: (_, stock) => stock.lq45
    },
    // ======= WEEKLY SCREENS (H+1 Data - 7 Hari) =======
    {
        id: 'weekly-gainers',
        name: 'Weekly Gainers',
        icon: TrendingUp,
        color: 'lime',
        description: 'Naik > 5% dalam 7 hari',
        filter: (_, stock) => (stock.weeklyChange ?? 0) >= 5
    },
    {
        id: 'weekly-losers',
        name: 'Weekly Losers',
        icon: TrendingDown,
        color: 'fuchsia',
        description: 'Turun > 5% dalam 7 hari',
        filter: (_, stock) => (stock.weeklyChange ?? 0) <= -5
    },
    {
        id: 'weekly-foreign-buy',
        name: 'Asing Konsisten Beli',
        icon: Users,
        color: 'green',
        description: 'Foreign net buy 5+ hari',
        filter: (_, stock) => (stock.consecutiveForeignBuyDays ?? 0) >= 5
    },
    {
        id: 'weekly-vol-spike',
        name: 'Weekly Vol Spike',
        icon: Zap,
        color: 'yellow',
        description: 'Volume > 2x avg mingguan',
        filter: (_, stock) => (stock.weeklyVolumeRatio ?? 0) >= 2
    },
    {
        id: 'bandar-konsisten',
        name: 'Bandar Konsisten',
        icon: Target,
        color: 'purple',
        description: 'Top buyer sama 5+ hari',
        filter: (_, stock) => (stock.weeklyTopBuyerConsistency ?? 0) >= 5
    },
    {
        id: 'weekly-breakout',
        name: 'Weekly Breakout',
        icon: TrendingUp,
        color: 'indigo',
        description: 'Harga tembus high 7 hari',
        filter: (_, stock) => stock.price >= (stock.weeklyHigh ?? stock.price)
    }
];

const colorClasses: Record<string, { bg: string; border: string; text: string; badge: string }> = {
    emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', badge: 'bg-emerald-500/20 text-emerald-300' },
    rose: { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', badge: 'bg-rose-500/20 text-rose-300' },
    blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-300' },
    orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', badge: 'bg-orange-500/20 text-orange-300' },
    amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-300' },
    cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400', badge: 'bg-cyan-500/20 text-cyan-300' },
    pink: { bg: 'bg-pink-500/10', border: 'border-pink-500/30', text: 'text-pink-400', badge: 'bg-pink-500/20 text-pink-300' },
    teal: { bg: 'bg-teal-500/10', border: 'border-teal-500/30', text: 'text-teal-400', badge: 'bg-teal-500/20 text-teal-300' },
    red: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', badge: 'bg-red-500/20 text-red-300' },
    violet: { bg: 'bg-violet-500/10', border: 'border-violet-500/30', text: 'text-violet-400', badge: 'bg-violet-500/20 text-violet-300' },
    // New colors for weekly screens
    lime: { bg: 'bg-lime-500/10', border: 'border-lime-500/30', text: 'text-lime-400', badge: 'bg-lime-500/20 text-lime-300' },
    fuchsia: { bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/30', text: 'text-fuchsia-400', badge: 'bg-fuchsia-500/20 text-fuchsia-300' },
    green: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', badge: 'bg-green-500/20 text-green-300' },
    yellow: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', badge: 'bg-yellow-500/20 text-yellow-300' },
    purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', badge: 'bg-purple-500/20 text-purple-300' },
    indigo: { bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', text: 'text-indigo-400', badge: 'bg-indigo-500/20 text-indigo-300' },
};

type SortField = 'code' | 'price' | 'change' | 'volume' | 'foreignNetFlow';
type SortDirection = 'asc' | 'desc';

export default function ScreenerPage() {
    const [activeScreen, setActiveScreen] = useState<string | null>(null);
    const [sortField, setSortField] = useState<SortField>('change');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
    const [searchQuery, setSearchQuery] = useState('');

    // AI Chat State
    const [showAIPanel, setShowAIPanel] = useState(false);
    const [aiMessages, setAIMessages] = useState<AIMessage[]>([]);
    const [aiInput, setAIInput] = useState('');
    const [isAITyping, setIsAITyping] = useState(false);
    const aiMessagesEndRef = useRef<HTMLDivElement>(null);

    // Get count for each screen
    const screenCounts = useMemo(() => {
        const counts: Record<string, number> = {};
        screens.forEach(screen => {
            counts[screen.id] = Object.entries(MARKET_DATA.stocks).filter(([code, stock]) =>
                screen.filter(code, stock)
            ).length;
        });
        return counts;
    }, []);

    // Filter and sort stocks
    const filteredStocks = useMemo(() => {
        let stocks = Object.entries(MARKET_DATA.stocks);

        // Apply screen filter
        if (activeScreen) {
            const screen = screens.find(s => s.id === activeScreen);
            if (screen) {
                stocks = stocks.filter(([code, stock]) => screen.filter(code, stock));
            }
        }

        // Apply search
        if (searchQuery) {
            const query = searchQuery.toUpperCase();
            stocks = stocks.filter(([code, stock]) =>
                code.includes(query) || stock.name.toUpperCase().includes(query)
            );
        }

        // Sort
        stocks.sort(([aCode, aStock], [bCode, bStock]) => {
            let aVal: number | string, bVal: number | string;
            switch (sortField) {
                case 'code': aVal = aCode; bVal = bCode; break;
                case 'price': aVal = aStock.price; bVal = bStock.price; break;
                case 'change': aVal = aStock.change; bVal = bStock.change; break;
                case 'volume': aVal = aStock.volume; bVal = bStock.volume; break;
                case 'foreignNetFlow': aVal = aStock.foreignNetFlow; bVal = bStock.foreignNetFlow; break;
                default: aVal = 0; bVal = 0;
            }
            if (typeof aVal === 'string') {
                return sortDirection === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
            }
            return sortDirection === 'asc' ? aVal - (bVal as number) : (bVal as number) - aVal;
        });

        return stocks;
    }, [activeScreen, searchQuery, sortField, sortDirection]);

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('desc');
        }
    };

    const getStatusBadge = (status: StockData['bandarStatus']) => {
        const badges: Record<string, { bg: string; text: string }> = {
            'ACCUMULATION': { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
            'DISTRIBUTION': { bg: 'bg-red-500/20', text: 'text-red-400' },
            'MARK-UP': { bg: 'bg-blue-500/20', text: 'text-blue-400' },
            'MARK-DOWN': { bg: 'bg-orange-500/20', text: 'text-orange-400' },
            'NEUTRAL': { bg: 'bg-slate-500/20', text: 'text-slate-400' },
        };
        return badges[status] || badges['NEUTRAL'];
    };

    const activeScreenData = screens.find(s => s.id === activeScreen);

    // Generate AI Response based on screening results
    const generateAIResponse = (question: string): string => {
        const stockList = filteredStocks.map(([code, stock]) => ({
            code,
            ...stock
        }));

        const questionLower = question.toLowerCase();

        // Check for summary/ringkasan request
        if (questionLower.includes('ringkas') || questionLower.includes('summary') || questionLower.includes('analisa') || questionLower.includes('kesimpulan')) {
            if (stockList.length === 0) {
                return "Tidak ada saham dalam hasil screening saat ini. Silakan pilih filter terlebih dahulu.";
            }

            const screenName = activeScreenData ? activeScreenData.name : 'Semua Saham';
            const avgChange = stockList.reduce((sum, s) => sum + s.change, 0) / stockList.length;
            const totalForeignFlow = stockList.reduce((sum, s) => sum + s.foreignNetFlow, 0);
            const highRiskCount = stockList.filter(s => s.riskLevel === 'High').length;

            let summary = `📊 **Ringkasan Screening: ${screenName}**\n\n`;
            summary += `📈 Total ${stockList.length} saham\n`;
            summary += `📉 Rata-rata change: ${avgChange >= 0 ? '+' : ''}${avgChange.toFixed(2)}%\n`;
            summary += `🌍 Total foreign flow: ${totalForeignFlow >= 0 ? '+' : ''}${formatBillions(totalForeignFlow)}\n`;
            summary += `⚠️ High risk: ${highRiskCount} saham\n\n`;

            summary += `**Daftar Saham:**\n`;
            stockList.forEach(s => {
                const emoji = s.change >= 0 ? '🟢' : '🔴';
                summary += `${emoji} **${s.code}** (${s.change >= 0 ? '+' : ''}${s.change}%) - ${s.bandarStatus}\n`;
            });

            return summary;
        }

        // Check for recommendation request
        if (questionLower.includes('rekomendasi') || questionLower.includes('saran') || questionLower.includes('beli') || questionLower.includes('pilih')) {
            const lowRiskStocks = stockList.filter(s => s.riskLevel === 'Low' && s.bandarStatus === 'ACCUMULATION');

            if (lowRiskStocks.length > 0) {
                let response = `✅ **Rekomendasi dari hasil screening:**\n\n`;
                response += `Saham dengan kondisi IDEAL (Low Risk + Akumulasi):\n\n`;
                lowRiskStocks.forEach(s => {
                    response += `🟢 **${s.code}** - ${s.name}\n`;
                    response += `   Harga: ${formatCurrency(s.price)} | Change: ${s.change >= 0 ? '+' : ''}${s.change}%\n`;
                    response += `   Foreign: ${s.foreignNetFlow >= 0 ? '+' : ''}${formatBillions(s.foreignNetFlow)}\n`;
                    response += `   💡 ${s.insight}\n\n`;
                });
                response += `⚠️ *Disclaimer: DYOR (Do Your Own Research)*`;
                return response;
            } else {
                return "Dari hasil screening ini, belum ada saham dengan kondisi ideal (Low Risk + Akumulasi). Pertimbangkan untuk memperluas filter atau tunggu momen yang lebih baik.";
            }
        }

        // Check for risk analysis
        if (questionLower.includes('risiko') || questionLower.includes('bahaya') || questionLower.includes('hindari')) {
            const highRiskStocks = stockList.filter(s => s.riskLevel === 'High' || s.riskLevel === 'Medium-High');

            if (highRiskStocks.length > 0) {
                let response = `⚠️ **Saham Berisiko Tinggi dalam Screening:**\n\n`;
                highRiskStocks.forEach(s => {
                    response += `🔴 **${s.code}** - Risk: ${s.riskLevel}\n`;
                    response += `   ${s.riskReason}\n\n`;
                });
                response += `💡 *Tip: Hindari FOMO dan selalu pasang stop loss!*`;
                return response;
            } else {
                return "Tidak ada saham berisiko tinggi dalam hasil screening saat ini. 🛡️";
            }
        }

        // Check for foreign flow analysis
        if (questionLower.includes('asing') || questionLower.includes('foreign')) {
            const netBuyStocks = stockList.filter(s => s.foreignNetFlow > 0).sort((a, b) => b.foreignNetFlow - a.foreignNetFlow);
            const netSellStocks = stockList.filter(s => s.foreignNetFlow < 0).sort((a, b) => a.foreignNetFlow - b.foreignNetFlow);

            let response = `🌍 **Analisa Foreign Flow:**\n\n`;

            if (netBuyStocks.length > 0) {
                response += `**Net Buy Asing:**\n`;
                netBuyStocks.slice(0, 3).forEach(s => {
                    response += `🟢 ${s.code}: +${formatBillions(s.foreignNetFlow)}\n`;
                });
                response += `\n`;
            }

            if (netSellStocks.length > 0) {
                response += `**Net Sell Asing:**\n`;
                netSellStocks.slice(0, 3).forEach(s => {
                    response += `🔴 ${s.code}: ${formatBillions(s.foreignNetFlow)}\n`;
                });
            }

            const totalFlow = stockList.reduce((sum, s) => sum + s.foreignNetFlow, 0);
            response += `\n**Total Flow:** ${totalFlow >= 0 ? '🟢 +' : '🔴 '}${formatBillions(totalFlow)}`;

            return response;
        }

        // Default response
        return `Saya bisa membantu analisa hasil screening Anda.\n\nCoba tanya:\n• "Berikan ringkasan hasil screening"\n• "Saham mana yang direkomendasikan?"\n• "Analisa risiko saham ini"\n• "Bagaimana foreign flow?"\n\nSaat ini ada **${stockList.length} saham** dalam hasil screening${activeScreenData ? ` (${activeScreenData.name})` : ''}.`;
    };

    // Handle AI message send
    const handleAISend = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!aiInput.trim()) return;

        const userMessage: AIMessage = { id: Date.now(), sender: 'user', text: aiInput };
        setAIMessages(prev => [...prev, userMessage]);
        setAIInput('');
        setIsAITyping(true);

        setTimeout(() => {
            const response = generateAIResponse(userMessage.text);
            setAIMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: response }]);
            setIsAITyping(false);
        }, 800);
    };

    // Auto-scroll AI messages
    useEffect(() => {
        aiMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [aiMessages, isAITyping]);

    // Initialize AI with welcome message when panel opens
    useEffect(() => {
        if (showAIPanel && aiMessages.length === 0) {
            const screenName = activeScreenData ? activeScreenData.name : 'semua saham';
            setAIMessages([{
                id: 1,
                sender: 'ai',
                text: `Halo! 👋 Saya Pak Bandar AI.\n\nSaat ini Anda melihat hasil screening **${screenName}** dengan **${filteredStocks.length} saham**.\n\nApa yang ingin Anda ketahui?\n• Ringkasan hasil screening\n• Rekomendasi saham\n• Analisa risiko\n• Foreign flow analysis`
            }]);
        }
    }, [showAIPanel, activeScreenData, filteredStocks.length, aiMessages.length]);

    // Quick AI questions
    const aiQuickQuestions = [
        "Ringkas hasil screening ini",
        "Saham mana yang bagus?",
        "Analisa risiko",
        "Foreign flow?"
    ];

    return (
        <div className="h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 flex overflow-hidden">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex flex-col h-screen overflow-hidden relative">
                <HeaderMobile />

                <main className="flex-1 overflow-y-auto p-4 lg:p-6 pb-24 lg:pb-6">
                    <div className="max-w-7xl mx-auto space-y-6">
                        {/* Header */}
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                                    📊 Stock Screener
                                </h1>
                                <p className="text-sm text-slate-400 mt-1">Filter saham berdasarkan kriteria spesifik</p>
                            </div>

                            {/* Search */}
                            <div className="relative max-w-xs w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="text"
                                    placeholder="Cari kode saham..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-800 text-slate-100 pl-10 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 text-sm"
                                />
                            </div>
                        </div>

                        {/* Quick Screens */}
                        <div>
                            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                🎯 Quick Screens
                            </h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                                {screens.map((screen) => {
                                    const colors = colorClasses[screen.color];
                                    const count = screenCounts[screen.id];
                                    const isActive = activeScreen === screen.id;

                                    return (
                                        <button
                                            key={screen.id}
                                            onClick={() => {
                                                setActiveScreen(isActive ? null : screen.id);
                                                // Reset AI messages when screen changes
                                                setAIMessages([]);
                                            }}
                                            className={`p-3 rounded-xl border transition-all text-left ${isActive
                                                ? `${colors.bg} ${colors.border} ring-2 ring-offset-2 ring-offset-slate-950 ring-${screen.color}-500/50`
                                                : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                                                }`}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <screen.icon className={isActive ? colors.text : 'text-slate-500'} size={18} />
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isActive ? colors.badge : 'bg-slate-800 text-slate-400'}`}>
                                                    {count}
                                                </span>
                                            </div>
                                            <div className={`text-sm font-medium ${isActive ? 'text-white' : 'text-slate-300'}`}>
                                                {screen.name}
                                            </div>
                                            <div className="text-xs text-slate-500 mt-0.5">
                                                {screen.description}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Results */}
                        <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                                <h3 className="font-bold text-white flex items-center gap-2">
                                    📋 Hasil Screening
                                    {activeScreenData && (
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${colorClasses[activeScreenData.color].badge}`}>
                                            {activeScreenData.name}
                                        </span>
                                    )}
                                </h3>
                                <span className="text-sm text-slate-400">
                                    {filteredStocks.length} saham
                                </span>
                            </div>

                            {/* Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-slate-800/50">
                                            <th className="text-left p-3">
                                                <button onClick={() => handleSort('code')} className="flex items-center gap-1 text-slate-400 hover:text-white">
                                                    Kode <ArrowUpDown size={14} />
                                                </button>
                                            </th>
                                            <th className="text-left p-3 hidden sm:table-cell">Nama</th>
                                            <th className="text-right p-3">
                                                <button onClick={() => handleSort('price')} className="flex items-center gap-1 text-slate-400 hover:text-white ml-auto">
                                                    Harga <ArrowUpDown size={14} />
                                                </button>
                                            </th>
                                            <th className="text-right p-3">
                                                <button onClick={() => handleSort('change')} className="flex items-center gap-1 text-slate-400 hover:text-white ml-auto">
                                                    Change <ArrowUpDown size={14} />
                                                </button>
                                            </th>
                                            <th className="text-center p-3 hidden md:table-cell">Status Bandar</th>
                                            <th className="text-right p-3 hidden lg:table-cell">
                                                <button onClick={() => handleSort('volume')} className="flex items-center gap-1 text-slate-400 hover:text-white ml-auto">
                                                    Vol (M) <ArrowUpDown size={14} />
                                                </button>
                                            </th>
                                            <th className="text-right p-3 hidden lg:table-cell">
                                                <button onClick={() => handleSort('foreignNetFlow')} className="flex items-center gap-1 text-slate-400 hover:text-white ml-auto">
                                                    Asing (M) <ArrowUpDown size={14} />
                                                </button>
                                            </th>
                                            {/* Weekly Columns */}
                                            <th className="text-right p-3 hidden xl:table-cell">
                                                <span className="text-lime-400">Weekly %</span>
                                            </th>
                                            <th className="text-right p-3 hidden xl:table-cell">
                                                <span className="text-green-400">Foreign 7D</span>
                                            </th>
                                            <th className="text-center p-3 hidden xl:table-cell">
                                                <span className="text-purple-400">Top Buyer 7D</span>
                                            </th>
                                            <th className="text-center p-3 w-12"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStocks.length === 0 ? (
                                            <tr>
                                                <td colSpan={11} className="p-8 text-center text-slate-500">
                                                    Tidak ada saham yang memenuhi kriteria
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredStocks.map(([code, stock]) => {
                                                const statusBadge = getStatusBadge(stock.bandarStatus);
                                                return (
                                                    <tr key={code} className="border-t border-slate-800 hover:bg-slate-800/50 transition-colors">
                                                        <td className="p-3">
                                                            <div className="font-bold text-white">{code}</div>
                                                            <div className="text-xs text-slate-500 sm:hidden">{stock.name}</div>
                                                        </td>
                                                        <td className="p-3 hidden sm:table-cell text-slate-400">{stock.name}</td>
                                                        <td className="p-3 text-right font-mono text-white">
                                                            {formatCurrency(stock.price)}
                                                        </td>
                                                        <td className={`p-3 text-right font-bold ${stock.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                            {stock.change >= 0 ? '+' : ''}{stock.change}%
                                                        </td>
                                                        <td className="p-3 hidden md:table-cell text-center">
                                                            <span className={`text-xs px-2 py-1 rounded-full ${statusBadge.bg} ${statusBadge.text}`}>
                                                                {stock.bandarStatus}
                                                            </span>
                                                        </td>
                                                        <td className="p-3 text-right hidden lg:table-cell font-mono text-slate-400">
                                                            {stock.volume}
                                                            {stock.volume > stock.avgVolume * 1.5 && (
                                                                <span className="ml-1 text-amber-400">⚡</span>
                                                            )}
                                                        </td>
                                                        <td className={`p-3 text-right hidden lg:table-cell font-mono ${stock.foreignNetFlow >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                            {stock.foreignNetFlow >= 0 ? '+' : ''}{stock.foreignNetFlow}
                                                        </td>
                                                        {/* Weekly Columns */}
                                                        <td className={`p-3 text-right hidden xl:table-cell font-mono font-bold ${(stock.weeklyChange ?? 0) >= 0 ? 'text-lime-400' : 'text-fuchsia-400'}`}>
                                                            {(stock.weeklyChange ?? 0) >= 0 ? '+' : ''}{stock.weeklyChange?.toFixed(2) ?? '0.00'}%
                                                        </td>
                                                        <td className={`p-3 text-right hidden xl:table-cell font-mono ${(stock.weeklyForeignNetFlow ?? 0) >= 0 ? 'text-green-400' : 'text-rose-400'}`}>
                                                            {(stock.weeklyForeignNetFlow ?? 0) >= 0 ? '+' : ''}{stock.weeklyForeignNetFlow ?? 0}
                                                        </td>
                                                        <td className="p-3 text-center hidden xl:table-cell">
                                                            <span className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300">
                                                                {stock.weeklyTopBuyer ?? '-'}
                                                                {(stock.weeklyTopBuyerConsistency ?? 0) >= 5 && (
                                                                    <span className="ml-1">🔥</span>
                                                                )}
                                                            </span>
                                                        </td>
                                                        <td className="p-3 text-center">
                                                            <Link
                                                                href={`/stock/${code}`}
                                                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500 text-slate-400 hover:text-white transition-colors inline-flex"
                                                            >
                                                                <ChevronRight size={16} />
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </main>

                <NavBarMobile />

                {/* Floating AI Button */}
                <button
                    onClick={() => setShowAIPanel(true)}
                    className={`fixed bottom-24 lg:bottom-6 right-4 lg:right-6 z-40 p-4 rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white shadow-lg shadow-emerald-500/30 hover:scale-110 transition-all ${showAIPanel ? 'hidden' : 'flex'} items-center gap-2`}
                >
                    <MessageSquare size={24} />
                    <span className="hidden sm:inline font-medium">Tanya AI</span>
                </button>

                {/* AI Chat Panel */}
                {
                    showAIPanel && (
                        <div className="fixed bottom-24 lg:bottom-6 right-4 lg:right-6 z-50 w-[calc(100%-2rem)] sm:w-96 h-[60vh] max-h-[500px] bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
                            {/* Header */}
                            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-emerald-500/10 to-blue-500/10">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                                        PB
                                    </div>
                                    <div>
                                        <div className="font-bold text-white text-sm">Pak Bandar AI</div>
                                        <div className="text-xs text-slate-400">Analisa Hasil Screening</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowAIPanel(false)}
                                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                {aiMessages.map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[85%] rounded-xl p-3 text-sm ${msg.sender === 'user'
                                            ? 'bg-emerald-600 text-white rounded-br-none'
                                            : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                                            }`}>
                                            <p className="whitespace-pre-wrap">{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                                {isAITyping && (
                                    <div className="flex justify-start">
                                        <div className="bg-slate-800 p-3 rounded-xl rounded-bl-none border border-slate-700">
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={aiMessagesEndRef} />
                            </div>

                            {/* Quick Questions */}
                            {aiMessages.length <= 1 && (
                                <div className="px-4 py-2 border-t border-slate-800 flex gap-2 overflow-x-auto">
                                    {aiQuickQuestions.map((q, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setAIInput(q);
                                                setTimeout(() => handleAISend(), 100);
                                            }}
                                            className="flex-shrink-0 text-xs px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full border border-slate-700 transition-colors"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Input */}
                            <form onSubmit={handleAISend} className="p-3 border-t border-slate-800 bg-slate-900/50">
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={aiInput}
                                        onChange={(e) => setAIInput(e.target.value)}
                                        placeholder="Tanya tentang hasil screening..."
                                        className="w-full bg-slate-800 text-slate-100 pl-4 pr-12 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 text-sm"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!aiInput.trim()}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-emerald-500 rounded-lg text-white hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 transition-colors"
                                    >
                                        <Send size={16} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    )
                }
            </div >
        </div >
    );
}
