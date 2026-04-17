'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function AccountPage() {
    const { user, userData, loading } = useAuth();
    const router = useRouter();

    if (loading) {
        return <div className="p-20 text-center text-xl font-black animate-pulse">Loading Identity...</div>;
    }

    if (!user) {
        router.push('/login');
        return null;
    }

    const handleSignOut = async () => {
        await signOut(auth);
        router.push('/');
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">

            {/* Account Sidebar */}
            <aside className="w-full md:w-64 shrink-0">
                <h2 className="font-black text-2xl mb-6">Hello, {userData?.name || user.displayName || 'Friend'}</h2>
                <nav className="flex flex-col gap-2 font-medium text-sm text-gray-700">
                    <Link href="/account" className="bg-blue-50 text-blue-700 px-4 py-2.5 rounded-xl font-bold">Account Overview</Link>
                    <Link href="/account/orders" className="hover:bg-gray-100 px-4 py-2.5 rounded-xl transition">Purchase History</Link>
                    <Link href="/account/payment" className="hover:bg-gray-100 px-4 py-2.5 rounded-xl transition">Wallet & Keys</Link>
                    <Link href="/account/addresses" className="hover:bg-gray-100 px-4 py-2.5 rounded-xl transition">Addresses</Link>
                    <button
                        onClick={handleSignOut}
                        className="text-left w-full text-red-600 hover:bg-red-50 mt-4 px-4 py-2.5 rounded-xl transition font-bold"
                    >
                        Sign Out
                    </button>
                </nav>
            </aside>

            {/* Main Panel */}
            <main className="flex-1 space-y-8">
                <h1 className="text-3xl font-black text-gray-900">Your Account</h1>

                {/* WHYbY Plus Promo */}
                <div className="bg-gradient-to-r from-indigo-900 to-blue-800 rounded-3xl p-8 text-white flex justify-between items-center shadow-lg">
                    <div>
                        <h3 className="font-black text-2xl flex items-center gap-2">WHYbY<span className="text-yellow-400">+</span></h3>
                        <p className="mt-1 font-medium text-blue-100 max-w-sm">
                            {userData?.membership === 'Plus' ? 'You are a WHYbY+ Member!' : 'Get free delivery, exclusive deals, and Paramount+ streaming.'}
                        </p>
                    </div>
                    {userData?.membership !== 'Plus' && (
                        <Link href="/plus" className="bg-white text-indigo-900 font-bold px-6 py-3 rounded-full hover:bg-yellow-400 transition shadow-md shrink-0">
                            Join for ₹999/yr
                        </Link>
                    )}
                </div>

                {/* Dashboard Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                    <Link href="/reorder" className="border rounded-2xl p-6 bg-white hover:border-blue-300 hover:shadow-md transition">
                        <div className="text-3xl mb-3">📦</div>
                        <h3 className="font-bold text-lg">Purchase History</h3>
                        <p className="text-sm text-gray-500">{userData?.orders?.length || 0} orders found</p>
                    </Link>
                    <Link href="/account/payment" className="border rounded-2xl p-6 bg-white hover:border-blue-300 hover:shadow-md transition">
                        <div className="text-3xl mb-3">💳</div>
                        <h3 className="font-bold text-lg">Payment Methods</h3>
                        <p className="text-sm text-gray-500">Manage saved cards and WHYbY Pay</p>
                    </Link>
                    <Link href="/account/addresses" className="border rounded-2xl p-6 bg-white hover:border-blue-300 hover:shadow-md transition">
                        <div className="text-3xl mb-3">📍</div>
                        <h3 className="font-bold text-lg">Addresses</h3>
                        <p className="text-sm text-gray-500">Edit delivery locations</p>
                    </Link>
                    <Link href="/wishlist" className="border rounded-2xl p-6 bg-white hover:border-blue-300 hover:shadow-md transition">
                        <div className="text-3xl mb-3">❤️</div>
                        <h3 className="font-bold text-lg">Saved Items</h3>
                        <p className="text-sm text-gray-500">{userData?.wishlist?.length || 0} items in lists</p>
                    </Link>
                </div>
            </main>

        </div>
    );
}
