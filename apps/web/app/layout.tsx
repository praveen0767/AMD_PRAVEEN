import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Image from 'next/image';
import Link from 'next/link';
import UtilityBar from '@/components/header/UtilityBar';
import Header from '@/components/header/Header';
import SecondaryNav from '@/components/header/SecondaryNav';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "WHYbY - Your Everyday Premium Marketplace",
    description: "India's most trusted big-box retail destination.",
    icons: '/favicon.ico'
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} min-h-screen flex flex-col bg-[#F3F4F6] text-gray-900 antialiased text-base md:text-lg`}>
                {/* Global Utility Bar */}
                <UtilityBar />

                {/* Global Primary Nav Header */}
                <Header />

                {/* Secondary Category / Intelligence Rail */}
                <SecondaryNav />

                <main className="flex-1 w-full flex flex-col items-center">
                    <div className="w-full flex-1 max-w-[1536px] mx-auto px-4 md:px-6">
                        {children}
                    </div>
                </main>

                {/* Massive Trust Footer */}
                <footer className="bg-white border-t pt-16 pb-8 mt-auto">
                    <div className="max-w-[1400px] mx-auto px-4">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
                            <div className="md:col-span-2 space-y-4">
                                <Image src="/logo.png" alt="WHYbY Logo" width={140} height={48} className="object-contain h-12 w-auto mb-4" />
                                <p className="text-sm text-gray-500 max-w-sm font-medium leading-relaxed">
                                    We are building the most intelligent, seamless, and wide-reaching retail network in India. Combining AI precision with big-box scale.
                                </p>
                                <div className="flex gap-4 pt-2">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 cursor-pointer">📱</div>
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 cursor-pointer">🐦</div>
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-100 cursor-pointer">📸</div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-900 mb-4 tracking-wide uppercase text-sm">Customer Care</h3>
                                <ul className="text-sm text-gray-500 font-medium space-y-3">
                                    <li className="hover:text-blue-600 cursor-pointer transition">Help Center</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Track an Order</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Returns & Refunds</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Contact Us</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-900 mb-4 tracking-wide uppercase text-sm">Services</h3>
                                <ul className="text-sm text-gray-500 font-medium space-y-3">
                                    <li className="hover:text-blue-600 cursor-pointer transition">WHYbY Pay</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Tech Installation</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Pharmacy Delivery</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Auto Care</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-bold text-gray-900 mb-4 tracking-wide uppercase text-sm">Partner</h3>
                                <ul className="text-sm text-gray-500 font-medium space-y-3">
                                    <li className="hover:text-blue-600 cursor-pointer transition">Sell on WHYbY</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Affiliate Program</li>
                                    <li className="hover:text-blue-600 cursor-pointer transition">Advertise</li>
                                    <Link href="/dashboard/overview" className="block text-blue-600 font-bold hover:underline transition">Ops Dashboard</Link>
                                </ul>
                            </div>
                        </div>

                        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium text-gray-400">
                            <p>© 2026 WHYbY Retail Platforms. All rights reserved.</p>
                            <div className="flex gap-6">
                                <span className="hover:text-gray-600 cursor-pointer">Terms of Use</span>
                                <span className="hover:text-gray-600 cursor-pointer">Privacy Policy</span>
                                <span className="hover:text-gray-600 cursor-pointer">Security</span>
                            </div>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}
