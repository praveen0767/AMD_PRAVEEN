'use client';

import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();
    const searchParams = useSearchParams();
    const message = searchParams.get('message');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push('/');
        } catch (err: any) {
            console.error(err);
            setError('Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full flex items-center justify-center min-h-[calc(100vh-200px)] py-12 px-4 bg-gray-50">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-12 w-full max-w-lg shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>

                <div className="text-center mb-8 flex flex-col items-center">
                    <Image src="/logo.png" alt="WHYbY Logo" width={140} height={44} className="object-contain h-10 w-auto mb-6" />
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Welcome back</h1>
                    <p className="text-gray-500 font-medium mt-2">Sign in to your WHYbY account.</p>
                </div>

                {message && (
                    <div className="mb-6 p-4 bg-blue-50 border border-blue-100 text-blue-700 rounded-xl text-sm font-bold flex items-center gap-2">
                        <span>✅</span> {message}
                    </div>
                )}

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold flex items-center gap-2">
                        <span>⚠️</span> {error}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleLogin}>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full py-3 px-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition text-gray-900"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-sm font-bold text-gray-700">Password</label>
                            <Link href="#" className="text-xs text-blue-600 hover:underline">Forgot password?</Link>
                        </div>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full py-3 px-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition text-gray-900"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white font-black text-lg py-4 rounded-full hover:bg-blue-700 focus:ring-4 focus:ring-blue-600/20 transition shadow-lg disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                    <p className="font-bold text-sm text-gray-900">New to WHYbY?</p>
                    <Link href="/signup" className="text-blue-600 font-bold hover:underline mt-2 inline-block">
                        Create an Account
                    </Link>
                </div>
            </div>
        </div>
    );
}
