'use client';

import { Home, List, MessageSquare, LogOut, BarChart3, Map } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
    onLogout?: () => void;
}

export default function Sidebar({ onLogout }: SidebarProps) {
    const pathname = usePathname();

    const menuItems = [
        { id: 'home', icon: Home, label: 'Dashboard', href: '/dashboard' },
        { id: 'screener', icon: BarChart3, label: 'Screener', href: '/screener' },
        { id: 'broker-map', icon: Map, label: 'Broker Map', href: '/broker-map' },
        { id: 'watchlist', icon: List, label: 'Watchlist', href: '/watchlist' },
        { id: 'chat', icon: MessageSquare, label: 'Tanya Pak Bandar', href: '/chat' },
    ];

    const isActive = (href: string) => pathname === href;

    return (
        <div className="hidden lg:flex flex-col w-64 h-screen bg-slate-900 border-r border-slate-800 fixed left-0 top-0">
            <div className="p-6 border-b border-slate-800">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <span className="font-bold text-white text-lg">B</span>
                    </div>
                    <span className="font-bold text-lg tracking-tight text-white">Bandar<span className="text-emerald-400">Insight</span></span>
                </Link>
            </div>

            <div className="flex-1 py-6 px-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.id}
                        href={item.href}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive(item.href)
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            }`}
                    >
                        <item.icon size={20} />
                        {item.label}
                    </Link>
                ))}
            </div>

            <div className="p-4 border-t border-slate-800">
                <div className="bg-slate-800 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-xs">U</div>
                        <div>
                            <div className="text-sm font-bold text-white">User Free</div>
                            <div className="text-xs text-slate-400">Basic Plan</div>
                        </div>
                    </div>
                    <button onClick={() => alert("Upgrade feature coming soon!")} className="w-full py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg hover:bg-emerald-600">Upgrade Pro</button>
                </div>
                <button
                    onClick={onLogout || (() => window.location.href = '/')}
                    className="w-full flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-rose-400 transition-colors text-sm"
                >
                    <LogOut size={16} /> Keluar
                </button>
            </div>
        </div>
    );
}
