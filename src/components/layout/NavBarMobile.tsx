'use client';

import { Home, List, MessageSquare, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavBarMobile() {
    const pathname = usePathname();

    const tabs = [
        { id: 'home', icon: Home, label: 'Home', href: '/dashboard' },
        { id: 'screener', icon: BarChart3, label: 'Screener', href: '/screener' },
        { id: 'watchlist', icon: List, label: 'Watchlist', href: '/watchlist' },
        { id: 'chat', icon: MessageSquare, label: 'AI', href: '/chat' },
    ];

    const isActive = (href: string) => pathname === href;

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-800 pb-safe pt-2 px-6 flex justify-between z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
            {tabs.map((tab) => (
                <Link
                    key={tab.id}
                    href={tab.href}
                    className={`flex flex-col items-center gap-1 p-2 min-w-[64px] transition-all duration-200 ${isActive(tab.href) ? 'text-emerald-400 scale-105' : 'text-slate-500 hover:text-slate-300'
                        }`}
                >
                    <tab.icon size={24} strokeWidth={isActive(tab.href) ? 2.5 : 2} />
                    <span className="text-[10px] font-medium">{tab.label}</span>
                </Link>
            ))}
        </nav>
    );
}
