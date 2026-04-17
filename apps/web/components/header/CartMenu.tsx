'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function CartMenu() {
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

    // Mock Empty State for phase 5
    return (
        <div className="relative flex items-center" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className="flex flex-col items-center gap-1 text-gray-700 hover:text-blue-600 group transition focus:outline-none relative"
            >
                <div className="text-2xl group-hover:scale-110 transition-transform relative">
                    🛒
                    <span className="absolute -top-1 -right-2 bg-yellow-400 text-yellow-900 h-5 w-5 rounded-full text-[10px] flex items-center justify-center font-black shadow-sm ring-2 ring-white">0</span>
                </div>
                <span className="text-[11px] font-bold">₹0.00</span>
            </button>

            {isOpen && (
                <div
                    className="absolute top-12 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-6 animate-in fade-in"
                    role="menu"
                >
                    {/* Empty Cart View */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="text-6xl grayscale opacity-50">🛒</div>
                        <div>
                            <h3 className="font-black text-lg text-gray-900">Your cart is empty</h3>
                            <p className="text-sm text-gray-500 font-medium mt-1">Sign in to see items you may have added previously.</p>
                        </div>
                        <Link href="/login" onClick={() => setIsOpen(false)} className="bg-blue-600 text-white w-full text-center py-3 rounded-full font-bold text-sm shadow-sm hover:bg-blue-700 transition">
                            Sign in
                        </Link>
                        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest pt-4 border-t w-full">
                            <span>🔒 100% Safe Checkout</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
