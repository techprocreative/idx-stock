'use client';

import { User } from 'lucide-react';
import Link from 'next/link';

interface HeaderMobileProps {
    onLogout?: () => void;
}

export default function HeaderMobile({ onLogout }: HeaderMobileProps) {
    return (
        <header className="lg:hidden sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3 flex justify-between items-center transition-all duration-300">
            <Link href="/dashboard" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <span className="font-bold text-white text-lg">B</span>
                </div>
                <span className="font-bold text-lg tracking-tight text-white">Bandar<span className="text-emerald-400">Insight</span></span>
            </Link>
            <div
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer"
                onClick={onLogout || (() => window.location.href = '/')}
            >
                <User size={18} className="text-slate-400" />
            </div>
        </header>
    );
}
