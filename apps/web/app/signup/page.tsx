'use client';

import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, database } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function SignUpPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // 1. Create User in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Update Auth Profile
            await updateProfile(user, { displayName: name });

            // 3. Initialize Profile in Realtime Database
            await set(ref(database, 'users/' + user.uid), {
                name: name,
                email: email,
                createdAt: new Date().toISOString(),
                membership: 'Standard',
                wishlist: [],
                orders: []
            });

            router.push('/login?message=Account created successfully! Please sign in.');
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Failed to create account. Please try again.');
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
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Create your account</h1>
                    <p className="text-gray-500 font-medium mt-2">Join WHYbY for a smarter retail experience.</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold flex items-center gap-2">
                        <span>⚠️</span> {error}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSignUp}>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                            className="w-full py-3 px-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition text-gray-900"
                        />
                    </div>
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
                        <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="At least 6 characters"
                            className="w-full py-3 px-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition text-gray-900"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white font-black text-lg py-4 rounded-full hover:bg-blue-700 focus:ring-4 focus:ring-blue-600/20 transition shadow-lg disabled:opacity-50"
                    >
                        {loading ? 'Creating Account...' : 'Continue'}
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                    <p className="font-bold text-sm text-gray-900">Already have an account?</p>
                    <Link href="/login" className="text-blue-600 font-bold hover:underline mt-2 inline-block">
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}
