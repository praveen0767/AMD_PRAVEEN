'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function AccountMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsOpen(false);
        }
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') setIsOpen(false);
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div className="relative flex items-center" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 group transition focus:outline-none"
            >
                <div className="text-2xl group-hover:scale-110 transition-transform">👤</div>
                <span className="text-[11px] font-bold">Account</span>
            </button>

            {isOpen && (
                <div
                    className="absolute top-12 right-1/2 translate-x-1/2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-4 animate-in fade-in"
                    role="menu"
                >
                    <div className="flex flex-col items-center pb-4 border-b">
                        <Link href="/login" onClick={() => setIsOpen(false)} className="bg-blue-600 text-white w-full text-center py-2.5 rounded-full font-bold text-sm shadow-sm hover:bg-blue-700 transition">
                            Sign in or create account
                        </Link>
                    </div>

                    <ul className="flex flex-col gap-1 pt-3">
                        {[
                            { label: 'Purchase History', href: '/account/history' },
                            { label: 'WHYbY+ Membership', href: '/plus' },
                            { label: 'Subscriptions', href: '/account/subscriptions' },
                            { label: 'Language: English', href: '/settings/language' },
                        ].map((item) => (
                            <li key={item.label} role="none">
                                <Link
                                    href={item.href}
                                    className="block px-3 py-2 text-[13px] text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
                                    role="menuitem"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
