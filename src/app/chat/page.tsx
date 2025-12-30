'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronRight, TrendingUp, AlertTriangle, BarChart2, Users, Zap, HelpCircle, X } from 'lucide-react';
import { MARKET_DATA } from '@/lib/mockData';
import { formatBillions } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import HeaderMobile from '@/components/layout/HeaderMobile';
import NavBarMobile from '@/components/layout/NavBarMobile';

interface Message {
    id: number;
    sender: 'user' | 'bot';
    text: string;
}

interface QuestionTemplate {
    icon: React.ElementType;
    category: string;
    color: string;
    questions: string[];
}

const questionTemplates: QuestionTemplate[] = [
    {
        icon: TrendingUp,
        category: "Analisa Saham",
        color: "emerald",
        questions: [
            "Analisa saham BBRI hari ini",
            "Bagaimana kondisi BBCA sekarang?",
            "Cek saham GOTO ada sinyal apa?",
            "Saham ANTM layak beli tidak?",
            "Kondisi teknikal TLKM gimana?"
        ]
    },
    {
        icon: Users,
        category: "Aksi Bandar",
        color: "blue",
        questions: [
            "Saham apa yang diakumulasi bandar?",
            "Bandar lagi buang saham apa?",
            "Mana saham yang lagi di-markup?",
            "Ada tanda distribusi di saham apa?",
            "Broker asing lagi akumulasi apa?"
        ]
    },
    {
        icon: BarChart2,
        category: "Foreign Flow",
        color: "purple",
        questions: [
            "Broker asing lagi ngapain hari ini?",
            "Sektor mana yang dapat inflow asing?",
            "Asing net buy di saham apa?",
            "Asing lagi jualan saham apa?",
            "Flow asing 5 hari terakhir gimana?"
        ]
    },
    {
        icon: Zap,
        category: "Unusual Activity",
        color: "amber",
        questions: [
            "Ada unusual activity ga hari ini?",
            "Saham mana yang volume-nya spike?",
            "Ada transaksi mencurigakan tidak?",
            "Alert broker apa yang perlu diperhatikan?",
            "Saham mana yang gerakannya aneh?"
        ]
    },
    {
        icon: AlertTriangle,
        category: "Risk & Warning",
        color: "rose",
        questions: [
            "Saham mana yang lagi bahaya?",
            "Ada tanda-tanda FOMO ritel tidak?",
            "Saham apa yang harus dihindari?",
            "Mana saham yang risikonya tinggi?",
            "Ada potensi bandar trap tidak?"
        ]
    },
    {
        icon: HelpCircle,
        category: "Market Overview",
        color: "slate",
        questions: [
            "Bagaimana kondisi IHSG hari ini?",
            "Sektor mana yang lagi hot?",
            "Market mood hari ini gimana?",
            "Ringkasan pasar hari ini dong",
            "Prediksi arah market besok?"
        ]
    }
];

export default function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, sender: 'bot', text: 'Halo! Saya Pak Bandar 👋\n\nMau analisa saham apa hari ini? Kamu bisa:\n• Ketik kode saham (contoh: BBRI, BBCA)\n• Pilih template pertanyaan di sidebar\n• Tanya langsung tentang market\n\nSiap bantu cari cuan! 😎' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showMobileTemplates, setShowMobileTemplates] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isTyping]);

    const handleQuestionClick = (question: string) => {
        setInputValue(question);
        setShowMobileTemplates(false);
    };

    const handleSend = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg: Message = { id: Date.now(), sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // AI Logic Simulation
        setTimeout(() => {
            const responseText = generateAIResponse(userMsg.text);
            setIsTyping(false);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: responseText }]);
        }, 1200);
    };

    const generateAIResponse = (input: string): string => {
        const inputUpper = input.toUpperCase();

        // Check for stock code match
        const stockMatch = Object.keys(MARKET_DATA.stocks).find(code => inputUpper.includes(code));

        if (stockMatch) {
            const data = MARKET_DATA.stocks[stockMatch];
            const statusEmoji = data.bandarStatus === 'ACCUMULATION' ? '🟢' :
                data.bandarStatus === 'DISTRIBUTION' ? '🔴' :
                    data.bandarStatus === 'MARK-UP' ? '🔵' :
                        data.bandarStatus === 'MARK-DOWN' ? '🟣' : '🟡';

            let response = `${statusEmoji} **${stockMatch} - ${data.name}**\n`;
            response += `Harga: Rp ${data.price.toLocaleString()} (${data.change > 0 ? '+' : ''}${data.change}%)\n\n`;
            response += `📊 **Status Bandar: ${data.bandarStatus}**\n`;
            response += `${data.insight}\n\n`;
            response += `👤 **Top Buyer:** ${data.topBuyer.code} (${data.topBuyer.name})\n`;
            response += `   Net: ${formatBillions(data.topBuyer.val)}\n\n`;
            response += `👤 **Top Seller:** ${data.topSeller.code} (${data.topSeller.name})\n`;
            response += `   Net: ${formatBillions(data.topSeller.val)}\n\n`;
            response += `⚠️ **Risk Level:** ${data.riskLevel}\n`;
            response += `${data.riskReason}\n\n`;
            response += `_Disclaimer: DYOR (Do Your Own Research)_`;
            return response;
        }

        // Check for accumulation questions
        if (inputUpper.includes('AKUMULASI') || inputUpper.includes('ACCUMULATION')) {
            const accStocks = Object.entries(MARKET_DATA.stocks)
                .filter(([_, s]) => s.bandarStatus === 'ACCUMULATION')
                .map(([code, s]) => `• **${code}** - ${s.topBuyer.code} akumulasi ${formatBillions(s.topBuyer.val)}`);

            return `🟢 **Saham yang Sedang Diakumulasi Bandar:**\n\n${accStocks.join('\n')}\n\n_Tip: Akumulasi = Bandar sedang mengumpulkan barang. Bisa jadi sinyal bullish!_`;
        }

        // Check for distribution questions
        if (inputUpper.includes('DISTRIBUSI') || inputUpper.includes('BUANG') || inputUpper.includes('JUAL')) {
            const distStocks = Object.entries(MARKET_DATA.stocks)
                .filter(([_, s]) => s.bandarStatus === 'DISTRIBUTION' || s.bandarStatus === 'MARK-DOWN')
                .map(([code, s]) => `• **${code}** - ${s.topSeller.code} distribusi ${formatBillions(s.topSeller.val)}`);

            if (distStocks.length === 0) {
                return "🟡 Saat ini tidak ada saham dengan distribusi signifikan yang terdeteksi.";
            }
            return `🔴 **Saham yang Sedang Didistribusi Bandar:**\n\n${distStocks.join('\n')}\n\n_Warning: Distribusi = Bandar sedang buang barang. Hati-hati!_`;
        }

        // Check for unusual activity
        if (inputUpper.includes('UNUSUAL') || inputUpper.includes('ANEH') || inputUpper.includes('MENCURIGAKAN')) {
            const unusual = MARKET_DATA.unusual.map(u =>
                `• **${u.code}** - ${u.broker} ${u.action}\n  ${u.desc}`
            );
            return `⚡ **Unusual Activity Hari Ini:**\n\n${unusual.join('\n\n')}\n\n_Perhatikan volume dan price action untuk konfirmasi._`;
        }

        // Check for foreign flow
        if (inputUpper.includes('ASING') || inputUpper.includes('FOREIGN') || inputUpper.includes('FLOW')) {
            const sectors = MARKET_DATA.sectorFlow.map(s =>
                `• ${s.name}: ${s.status === 'inflow' ? '🟢' : '🔴'} ${s.status === 'inflow' ? '+' : ''}${s.net}M`
            );
            return `🌍 **Foreign Flow Hari Ini:**\n\n${sectors.join('\n')}\n\n_Asing cenderung net buy di sektor defensif (Banking, Infra). Waspada outflow di Tech dan Energy._`;
        }

        // Check for sector questions
        if (inputUpper.includes('SEKTOR') || inputUpper.includes('HOT')) {
            const hotSectors = MARKET_DATA.sectorFlow
                .filter(s => s.status === 'inflow')
                .map(s => `• **${s.name}**: +${s.net}M inflow`);
            return `🔥 **Sektor yang Lagi Hot:**\n\n${hotSectors.join('\n')}\n\n_Finance dan Infra mendapat inflow positif. Fokus di Big 4 Banking!_`;
        }

        // Check for market mood / IHSG
        if (inputUpper.includes('IHSG') || inputUpper.includes('MARKET') || inputUpper.includes('MOOD') || inputUpper.includes('PASAR')) {
            return `📈 **Market Mood: ${MARKET_DATA.mood.status}**\n\n${MARKET_DATA.mood.desc}\n\n**Sektor Flow:**\n${MARKET_DATA.sectorFlow.map(s => `• ${s.name}: ${s.status === 'inflow' ? '🟢' : '🔴'} ${formatBillions(Math.abs(s.net))}`).join('\n')}\n\n_IHSG masih dalam range konsolidasi. Perhatikan support di 7,200._`;
        }

        // Check for risk / danger
        if (inputUpper.includes('BAHAYA') || inputUpper.includes('HINDARI') || inputUpper.includes('RISIKO') || inputUpper.includes('RISK')) {
            const riskyStocks = Object.entries(MARKET_DATA.stocks)
                .filter(([_, s]) => s.riskLevel === 'High' || s.riskLevel === 'Medium-High')
                .map(([code, s]) => `• **${code}** (${s.riskLevel}): ${s.riskReason}`);
            return `⚠️ **Saham dengan Risiko Tinggi:**\n\n${riskyStocks.join('\n')}\n\n_Hindari FOMO! Selalu pasang stop loss._`;
        }

        // Check for FOMO warning
        if (inputUpper.includes('FOMO') || inputUpper.includes('RITEL')) {
            const fomoStocks = Object.entries(MARKET_DATA.stocks)
                .filter(([_, s]) => s.details.some(d => d.label === 'Retail Action' && d.status === 'warning'))
                .map(([code, s]) => `• **${code}** - Retail driven rally, waspada!`);

            if (fomoStocks.length === 0) {
                return "🟡 Saat ini tidak ada saham dengan indikasi FOMO ritel yang signifikan.";
            }
            return `🚨 **Peringatan FOMO Ritel:**\n\n${fomoStocks.join('\n')}\n\n_Jika harga naik tapi didorong ritel (bukan institusi), waspada koreksi tajam!_`;
        }

        // Greeting
        if (inputUpper.includes('HALO') || inputUpper.includes('HI') || inputUpper.includes('PAGI') || inputUpper.includes('SIANG') || inputUpper.includes('SORE')) {
            return "Halo juga! 👋 Siap cari cuan hari ini?\n\nMau analisa saham apa? Atau pilih template pertanyaan di sidebar untuk insight cepat! 🚀";
        }

        // Default response
        return "Hmm, saya belum paham pertanyaan kamu. 🤔\n\nCoba:\n• Ketik kode saham langsung (BBRI, BBCA, GOTO)\n• Pilih template pertanyaan di sidebar\n• Tanya tentang akumulasi, distribusi, atau foreign flow\n\nContoh: \"Analisa BBRI\" atau \"Saham apa yang diakumulasi?\"";
    };

    const getColorClasses = (color: string) => {
        const colors: Record<string, { bg: string; border: string; text: string; hover: string }> = {
            emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-400', hover: 'hover:border-emerald-500/50' },
            blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-400', hover: 'hover:border-blue-500/50' },
            purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', text: 'text-purple-400', hover: 'hover:border-purple-500/50' },
            amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-400', hover: 'hover:border-amber-500/50' },
            rose: { bg: 'bg-rose-500/10', border: 'border-rose-500/20', text: 'text-rose-400', hover: 'hover:border-rose-500/50' },
            slate: { bg: 'bg-slate-500/10', border: 'border-slate-500/20', text: 'text-slate-400', hover: 'hover:border-slate-500/50' }
        };
        return colors[color] || colors.slate;
    };

    return (
        <div className="h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 flex overflow-hidden">
            <Sidebar />

            <div className="flex-1 lg:ml-64 flex h-screen relative">
                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col h-screen overflow-hidden">
                    <HeaderMobile />

                    <main className="flex-1 overflow-hidden flex flex-col">
                        <div className="flex flex-col flex-1 bg-slate-900 w-full overflow-hidden">
                            {/* Mobile Header with Template Toggle */}
                            <div className="p-4 border-b border-slate-800 lg:hidden flex justify-between items-center">
                                <h1 className="text-lg font-bold text-white">Tanya Pak Bandar</h1>
                                <button
                                    onClick={() => setShowMobileTemplates(!showMobileTemplates)}
                                    className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20"
                                >
                                    {showMobileTemplates ? 'Tutup' : '📝 Template'}
                                </button>
                            </div>

                            {/* Mobile Templates Panel */}
                            {showMobileTemplates && (
                                <div className="lg:hidden fixed inset-0 z-50 bg-slate-950/95 backdrop-blur overflow-y-auto">
                                    <div className="p-4">
                                        <div className="flex justify-between items-center mb-4">
                                            <h2 className="text-lg font-bold text-white">Template Pertanyaan</h2>
                                            <button onClick={() => setShowMobileTemplates(false)} className="p-2 text-slate-400 hover:text-white">
                                                <X size={24} />
                                            </button>
                                        </div>
                                        <div className="space-y-4 pb-20">
                                            {questionTemplates.map((template, idx) => {
                                                const colors = getColorClasses(template.color);
                                                return (
                                                    <div key={idx} className={`p-4 rounded-xl ${colors.bg} border ${colors.border}`}>
                                                        <div className={`flex items-center gap-2 mb-3 ${colors.text}`}>
                                                            <template.icon size={18} />
                                                            <span className="font-bold text-sm">{template.category}</span>
                                                        </div>
                                                        <div className="space-y-2">
                                                            {template.questions.map((q, qIdx) => (
                                                                <button
                                                                    key={qIdx}
                                                                    onClick={() => handleQuestionClick(q)}
                                                                    className={`w-full text-left text-xs text-slate-300 bg-slate-800/50 hover:bg-slate-700 px-3 py-2 rounded-lg border border-slate-700 ${colors.hover} transition-all`}
                                                                >
                                                                    {q}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Chat Messages - Scrollable independently */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                                        {msg.sender === 'bot' && (
                                            <div className="w-8 h-8 rounded-full bg-emerald-600 flex-shrink-0 mr-2 flex items-center justify-center text-xs font-bold text-white self-end mb-1">
                                                PB
                                            </div>
                                        )}
                                        <div className={`max-w-[85%] lg:max-w-[70%] rounded-2xl p-4 shadow-sm ${msg.sender === 'user'
                                            ? 'bg-emerald-600 text-white rounded-br-none'
                                            : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                                            }`}>
                                            {msg.sender === 'bot' && (
                                                <div className="text-xs text-emerald-400 font-bold mb-1">Pak Bandar</div>
                                            )}
                                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                                {isTyping && (
                                    <div className="flex justify-start">
                                        <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none border border-slate-700 ml-10">
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <div className="p-4 bg-slate-900 border-t border-slate-800 lg:mb-0 mb-20">
                                <form onSubmit={handleSend} className="relative max-w-4xl mx-auto">
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Tanya Pak Bandar... (contoh: BBRI, akumulasi bandar)"
                                        className="w-full bg-slate-800 text-slate-100 pl-4 pr-12 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all shadow-sm"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!inputValue.trim()}
                                        className="absolute right-2 top-2 p-1.5 bg-emerald-500 rounded-lg text-white hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 transition-colors"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </main>

                    <NavBarMobile />
                </div>

                {/* Desktop Sidebar Templates - Fixed height with own scroll */}
                <div className="hidden lg:flex lg:flex-col w-80 border-l border-slate-800 bg-slate-900/50 h-screen">
                    <div className="p-4 border-b border-slate-800 bg-slate-900/95 flex-shrink-0">
                        <h2 className="font-bold text-white flex items-center gap-2">
                            📝 Template Pertanyaan
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">Klik untuk langsung tanya AI</p>
                    </div>

                    <div className="p-4 space-y-4 overflow-y-auto flex-1">
                        {questionTemplates.map((template, idx) => {
                            const colors = getColorClasses(template.color);
                            return (
                                <div key={idx} className={`p-3 rounded-xl ${colors.bg} border ${colors.border}`}>
                                    <div className={`flex items-center gap-2 mb-2 ${colors.text}`}>
                                        <template.icon size={16} />
                                        <span className="font-bold text-xs uppercase tracking-wider">{template.category}</span>
                                    </div>
                                    <div className="space-y-1.5">
                                        {template.questions.map((q, qIdx) => (
                                            <button
                                                key={qIdx}
                                                onClick={() => handleQuestionClick(q)}
                                                className={`w-full text-left text-[11px] text-slate-300 bg-slate-800/50 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-700/50 ${colors.hover} transition-all leading-tight`}
                                            >
                                                {q}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
