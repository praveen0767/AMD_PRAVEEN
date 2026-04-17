'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function ReorderMenu() {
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
        <div className="relative hidden sm:flex items-center" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 group transition focus:outline-none"
            >
                <div className="text-2xl group-hover:scale-110 transition-transform">❤️</div>
                <span className="text-[11px] font-bold">Reorder</span>
            </button>

            {isOpen && (
                <div
                    className="absolute top-12 right-1/2 translate-x-1/2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-2 animate-in fade-in"
                    role="menu"
                >
                    <div className="font-bold text-gray-900 mb-2 px-3 pt-2 text-[14px]">My Items</div>
                    <ul className="flex flex-col gap-1 pb-1">
                        {[
                            { label: 'Reorder Past Items', icon: '🔁', href: '/reorder' },
                            { label: 'My Lists', icon: '📝', href: '/lists' },
                            { label: 'Registries', icon: '🎁', href: '/registries' },
                        ].map((item) => (
                            <li key={item.label} role="none">
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-3 px-3 py-2 text-[13px] text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
                                    role="menuitem"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="text-lg">{item.icon}</span>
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
