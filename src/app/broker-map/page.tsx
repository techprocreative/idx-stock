'use client';

import { useState, useEffect, useMemo } from 'react';
import { RefreshCw, Calendar, TrendingUp, TrendingDown, Users, Loader2, AlertCircle } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import HeaderMobile from '@/components/layout/HeaderMobile';
import NavBarMobile from '@/components/layout/NavBarMobile';
import { formatBillions } from '@/lib/utils';

interface BrokerData {
    BrokerCode: string;
    BrokerName: string;
    BuyValue: number;
    SellValue: number;
    NetValue: number;
    BuyVolume: number;
    SellVolume: number;
}

interface BrokerSummaryResponse {
    success: boolean;
    data: {
        recordsTotal: number;
        data: BrokerData[];
    } | BrokerData[];
    error?: string;
}

export default function BrokerMapPage() {
    const [brokerData, setBrokerData] = useState<BrokerData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [filterType, setFilterType] = useState<'all' | 'buyers' | 'sellers'>('all');
    const [selectedBroker, setSelectedBroker] = useState<BrokerData | null>(null);

    // Fetch broker data
    const fetchData = async (date: string = '') => {
        setLoading(true);
        setError(null);
        try {
            const params = new URLSearchParams();
            if (date) params.append('date', date);

            const response = await fetch(`/api/idx/broker-summary?${params.toString()}`);
            const result: BrokerSummaryResponse = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to fetch data');
            }

            // Handle both response formats
            const data = Array.isArray(result.data)
                ? result.data
                : (result.data as { data: BrokerData[] }).data || [];

            setBrokerData(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch broker data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Filter and sort data
    const filteredData = useMemo(() => {
        let data = [...brokerData];

        switch (filterType) {
            case 'buyers':
                data = data.filter(b => b.NetValue > 0);
                break;
            case 'sellers':
                data = data.filter(b => b.NetValue < 0);
                break;
        }

        // Sort by absolute net value
        return data.sort((a, b) => Math.abs(b.NetValue) - Math.abs(a.NetValue)).slice(0, 50);
    }, [brokerData, filterType]);

    // Calculate bubble sizes (normalized)
    const maxNetValue = useMemo(() => {
        return Math.max(...filteredData.map(b => Math.abs(b.NetValue)), 1);
    }, [filteredData]);

    const getBubbleSize = (netValue: number) => {
        const normalized = Math.abs(netValue) / maxNetValue;
        return Math.max(40, normalized * 120); // Min 40px, max 120px
    };

    // Stats
    const stats = useMemo(() => {
        const totalBuyValue = brokerData.reduce((sum, b) => sum + b.BuyValue, 0);
        const totalSellValue = brokerData.reduce((sum, b) => sum + b.SellValue, 0);
        const netBuyers = brokerData.filter(b => b.NetValue > 0).length;
        const netSellers = brokerData.filter(b => b.NetValue < 0).length;

        return { totalBuyValue, totalSellValue, netBuyers, netSellers };
    }, [brokerData]);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
            <Sidebar />

            <div className="lg:ml-64 min-h-screen">
                <HeaderMobile />

                <main className="px-4 lg:px-8 py-4 lg:py-6 pb-24 lg:pb-6">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                            🗺️ Broker Map
                        </h1>
                        <p className="text-slate-400">
                            Visualisasi aktivitas broker - data real-time dari IDX
                        </p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-wrap gap-3 mb-6">
                        <div className="flex items-center gap-2 bg-slate-900 rounded-lg px-3 py-2 border border-slate-800">
                            <Calendar size={16} className="text-slate-400" />
                            <input
                                type="text"
                                placeholder="YYYYMMDD (kosong = hari ini)"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none w-48"
                            />
                        </div>

                        <button
                            onClick={() => fetchData(selectedDate)}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-lg text-white text-sm font-medium transition-colors"
                        >
                            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                            Refresh
                        </button>

                        <div className="flex items-center gap-1 bg-slate-900 rounded-lg p-1 border border-slate-800">
                            {(['all', 'buyers', 'sellers'] as const).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setFilterType(type)}
                                    className={`px-3 py-1.5 text-sm rounded-md transition-colors ${filterType === type
                                            ? 'bg-slate-700 text-white'
                                            : 'text-slate-400 hover:text-white'
                                        }`}
                                >
                                    {type === 'all' ? 'Semua' : type === 'buyers' ? 'Net Buy' : 'Net Sell'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                            <div className="flex items-center gap-2 text-emerald-400 mb-2">
                                <TrendingUp size={18} />
                                <span className="text-sm font-medium">Total Buy</span>
                            </div>
                            <div className="text-xl font-bold text-white">
                                {formatBillions(stats.totalBuyValue / 1e9)}
                            </div>
                        </div>

                        <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                            <div className="flex items-center gap-2 text-rose-400 mb-2">
                                <TrendingDown size={18} />
                                <span className="text-sm font-medium">Total Sell</span>
                            </div>
                            <div className="text-xl font-bold text-white">
                                {formatBillions(stats.totalSellValue / 1e9)}
                            </div>
                        </div>

                        <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                            <div className="flex items-center gap-2 text-green-400 mb-2">
                                <Users size={18} />
                                <span className="text-sm font-medium">Net Buyers</span>
                            </div>
                            <div className="text-xl font-bold text-white">{stats.netBuyers}</div>
                        </div>

                        <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
                            <div className="flex items-center gap-2 text-red-400 mb-2">
                                <Users size={18} />
                                <span className="text-sm font-medium">Net Sellers</span>
                            </div>
                            <div className="text-xl font-bold text-white">{stats.netSellers}</div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Bubble Chart Area */}
                        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 p-4 min-h-[500px]">
                            <h2 className="text-lg font-bold text-white mb-4">Broker Bubble Map</h2>

                            {loading ? (
                                <div className="flex items-center justify-center h-96">
                                    <Loader2 size={48} className="animate-spin text-emerald-500" />
                                </div>
                            ) : error ? (
                                <div className="flex flex-col items-center justify-center h-96 text-center">
                                    <AlertCircle size={48} className="text-rose-500 mb-4" />
                                    <p className="text-rose-400 mb-2">{error}</p>
                                    <button
                                        onClick={() => fetchData()}
                                        className="text-emerald-400 hover:underline text-sm"
                                    >
                                        Coba lagi
                                    </button>
                                </div>
                            ) : filteredData.length === 0 ? (
                                <div className="flex items-center justify-center h-96 text-slate-500">
                                    Tidak ada data tersedia
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-3 items-center justify-center p-4">
                                    {filteredData.map((broker) => {
                                        const size = getBubbleSize(broker.NetValue);
                                        const isNetBuy = broker.NetValue > 0;

                                        return (
                                            <button
                                                key={broker.BrokerCode}
                                                onClick={() => setSelectedBroker(broker)}
                                                className={`rounded-full flex items-center justify-center transition-all hover:scale-110 hover:z-10 relative group ${isNetBuy
                                                        ? 'bg-emerald-500/20 border-2 border-emerald-500 text-emerald-300'
                                                        : 'bg-rose-500/20 border-2 border-rose-500 text-rose-300'
                                                    } ${selectedBroker?.BrokerCode === broker.BrokerCode ? 'ring-2 ring-white' : ''}`}
                                                style={{
                                                    width: size,
                                                    height: size,
                                                }}
                                            >
                                                <span className="font-bold text-xs">{broker.BrokerCode}</span>

                                                {/* Tooltip */}
                                                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none">
                                                    <div className="font-bold">{broker.BrokerCode}</div>
                                                    <div className={isNetBuy ? 'text-emerald-400' : 'text-rose-400'}>
                                                        Net: {isNetBuy ? '+' : ''}{formatBillions(broker.NetValue / 1e9)}
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Legend */}
                            <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-slate-800">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500" />
                                    <span className="text-sm text-slate-400">Net Buy</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-rose-500/20 border border-rose-500" />
                                    <span className="text-sm text-slate-400">Net Sell</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-500 text-sm">
                                    Size = Volume Transaksi
                                </div>
                            </div>
                        </div>

                        {/* Detail Panel */}
                        <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
                            <h2 className="text-lg font-bold text-white mb-4">Detail Broker</h2>

                            {selectedBroker ? (
                                <div className="space-y-4">
                                    <div className="text-center p-4 rounded-lg bg-slate-800">
                                        <div className="text-2xl font-bold text-white mb-1">
                                            {selectedBroker.BrokerCode}
                                        </div>
                                        <div className="text-sm text-slate-400">
                                            {selectedBroker.BrokerName}
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                                            <span className="text-emerald-400">Buy Value</span>
                                            <span className="font-bold text-white">
                                                {formatBillions(selectedBroker.BuyValue / 1e9)}
                                            </span>
                                        </div>

                                        <div className="flex justify-between items-center p-3 rounded-lg bg-rose-500/10 border border-rose-500/20">
                                            <span className="text-rose-400">Sell Value</span>
                                            <span className="font-bold text-white">
                                                {formatBillions(selectedBroker.SellValue / 1e9)}
                                            </span>
                                        </div>

                                        <div className={`flex justify-between items-center p-3 rounded-lg ${selectedBroker.NetValue >= 0
                                                ? 'bg-green-500/10 border border-green-500/20'
                                                : 'bg-red-500/10 border border-red-500/20'
                                            }`}>
                                            <span className={selectedBroker.NetValue >= 0 ? 'text-green-400' : 'text-red-400'}>
                                                Net Value
                                            </span>
                                            <span className="font-bold text-white">
                                                {selectedBroker.NetValue >= 0 ? '+' : ''}
                                                {formatBillions(selectedBroker.NetValue / 1e9)}
                                            </span>
                                        </div>

                                        <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800">
                                            <span className="text-slate-400">Buy Volume</span>
                                            <span className="font-mono text-white">
                                                {selectedBroker.BuyVolume.toLocaleString()}
                                            </span>
                                        </div>

                                        <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800">
                                            <span className="text-slate-400">Sell Volume</span>
                                            <span className="font-mono text-white">
                                                {selectedBroker.SellVolume.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-slate-500">
                                    Klik bubble untuk melihat detail broker
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Top Brokers Table */}
                    <div className="mt-6 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                        <div className="p-4 border-b border-slate-800">
                            <h2 className="text-lg font-bold text-white">Top 20 Broker Aktif</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-800/50">
                                    <tr>
                                        <th className="text-left p-3 text-slate-400 text-sm font-medium">#</th>
                                        <th className="text-left p-3 text-slate-400 text-sm font-medium">Kode</th>
                                        <th className="text-left p-3 text-slate-400 text-sm font-medium hidden sm:table-cell">Nama</th>
                                        <th className="text-right p-3 text-emerald-400 text-sm font-medium">Buy</th>
                                        <th className="text-right p-3 text-rose-400 text-sm font-medium">Sell</th>
                                        <th className="text-right p-3 text-slate-400 text-sm font-medium">Net</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredData.slice(0, 20).map((broker, idx) => (
                                        <tr
                                            key={broker.BrokerCode}
                                            className="border-t border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors"
                                            onClick={() => setSelectedBroker(broker)}
                                        >
                                            <td className="p-3 text-slate-500">{idx + 1}</td>
                                            <td className="p-3 font-bold text-white">{broker.BrokerCode}</td>
                                            <td className="p-3 text-slate-400 hidden sm:table-cell truncate max-w-[200px]">
                                                {broker.BrokerName}
                                            </td>
                                            <td className="p-3 text-right text-emerald-400 font-mono">
                                                {formatBillions(broker.BuyValue / 1e9)}
                                            </td>
                                            <td className="p-3 text-right text-rose-400 font-mono">
                                                {formatBillions(broker.SellValue / 1e9)}
                                            </td>
                                            <td className={`p-3 text-right font-mono font-bold ${broker.NetValue >= 0 ? 'text-green-400' : 'text-red-400'
                                                }`}>
                                                {broker.NetValue >= 0 ? '+' : ''}{formatBillions(broker.NetValue / 1e9)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>

                <NavBarMobile />
            </div>
        </div>
    );
}
