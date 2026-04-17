import React from 'react';
import Link from 'next/link';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Dashboard Top Nav */}
            <header className="bg-white border-b h-16 flex items-center px-6 justify-between sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-xl font-black tracking-tight cursor-pointer">
                        <span className="text-blue-600">Bharat</span>Shop <span className="text-gray-400 font-medium ml-1">Admin</span>
                    </Link>
                    <nav className="flex gap-1">
                        <Link
                            href="/dashboard/overview"
                            className="px-4 py-2 text-sm font-semibold rounded-lg bg-blue-50 text-blue-700"
                        >
                            Overview
                        </Link>
                        <Link
                            href="/dashboard/analytics"
                            className="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100"
                        >
                            Analytics
                        </Link>
                        <Link
                            href="/dashboard/inventory"
                            className="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-100"
                        >
                            Inventory
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {/* Dashboard Main View */}
                <main className="flex-1 overflow-y-auto p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
