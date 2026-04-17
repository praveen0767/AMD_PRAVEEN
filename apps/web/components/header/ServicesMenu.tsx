'use client';

import { useState, useRef, useEffect } from 'react';

const SERVICES = [
    "Auto Care Center Services", "Pharmacy", "Vision & Optical",
    "Insurance & Benefits", "Registry, Lists, & Gifts", "Custom Cakes",
    "Photo Services", "Financial Services", "Protection, Home, & Tech",
    "Subscriptions", "Business Services", "Shopping, simplified"
];

export default function ServicesMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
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
        <div className="relative ml-auto hidden md:flex items-center" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className="hover:bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full transition border border-blue-100 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-1 font-bold"
            >
                <span>✨</span>
                <span>Services</span>
                <span className="text-xs transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
            </button>

            {isOpen && (
                <div
                    className="absolute top-full right-0 mt-3 w-72 max-h-[70vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-4 animate-in fade-in slide-in-from-top-2"
                    role="menu"
                >
                    <div className="font-bold text-gray-900 mb-2 px-3 text-[15px]">Essential Services</div>
                    <ul className="flex flex-col gap-1">
                        {SERVICES.map((service) => (
                            <li key={service} role="none">
                                <a
                                    href={`/services/${service.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                                    className="block px-3 py-2.5 text-[14px] text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors focus:bg-blue-50 focus:outline-none"
                                    role="menuitem"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {service}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
