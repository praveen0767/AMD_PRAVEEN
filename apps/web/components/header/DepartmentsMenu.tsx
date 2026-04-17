'use client';

import { useState, useRef, useEffect } from 'react';

const DEPARTMENTS = [
    "All Departments", "Rollbacks & offers", "Grocery", "Clothing, Shoes, & Accessories",
    "Baby & Kids", "Pharmacy, Health & Wellness", "Home, Garden & Tools", "Electronics",
    "Gaming", "Auto & Tires", "Personal Care", "Beauty", "Toys & Outdoor Play",
    "Household Essentials", "Pets", "School, Office & Art Supplies", "Sports & Outdoors",
    "Books, Movies, & Music", "Collectibles", "Party Supplies"
];

export default function DepartmentsMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        // Close on Escape key
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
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
        <div className="relative flex items-center border-r pr-6 border-gray-200 h-full" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className="flex items-center gap-2 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-md transition"
            >
                <span className="text-lg">☰</span>
                <span>Departments</span>
            </button>

            {isOpen && (
                <div
                    className="absolute top-full left-0 mt-3 w-80 max-h-[70vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 p-4 animate-in fade-in slide-in-from-top-2"
                    role="menu"
                >
                    <div className="font-bold text-gray-900 mb-2 px-3 text-[15px]">Shop by Department</div>
                    <ul className="flex flex-col gap-1">
                        {DEPARTMENTS.map((dept) => (
                            <li key={dept} role="none">
                                <a
                                    href={`/c/${dept.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                                    className="block px-3 py-2.5 text-[14px] text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors focus:bg-blue-50 focus:outline-none"
                                    role="menuitem"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {dept}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
