'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import DynamicRenderer from '@/components/DynamicRenderer';

function SearchContent() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get('query') || '';

    const [query, setQuery] = useState(initialQuery);
    const [uiSchema, setUiSchema] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialQuery) {
            setQuery(initialQuery);
            fetchUI(initialQuery);
        } else {
            fetchUI('featured');
        }
    }, [initialQuery]);

    const fetchUI = async (searchQuery: string) => {
        if (!searchQuery.trim()) return;
        setLoading(true);

        try {
            const res = await fetch(`http://localhost:8005/api/ui?query=${encodeURIComponent(searchQuery)}`);
            if (!res.ok) throw new Error('Network response was not ok');
            const data = await res.json();
            setUiSchema(data.ui);
        } catch (error) {
            console.error('Fetch error:', error);
            setUiSchema({
                type: 'error_state',
                message: 'Could not connect to the AI engine. Ensure Python FastAPI is running on port 8005.'
            } as any);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        fetchUI(query);
    };

    return (
        <main className="min-h-screen bg-[#F3F4F6] pb-20">
            <div className="max-w-[1536px] mx-auto px-4 md:px-10 pt-12">
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                        <div className="max-w-xl">
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                                {initialQuery ? `Results for "${initialQuery}"` : "AI Personalized Shopping"}
                            </h1>
                            <p className="text-gray-500 font-medium mt-2 text-lg">Our AI assistant has curated this selection just for you.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="flex-1 max-w-xl w-full">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Refine your search or ask for something else..."
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-full py-4 px-8 text-gray-900 focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 focus:bg-white transition-all outline-none text-lg font-medium"
                                />
                                <button type="submit" className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-2.5 font-bold transition-all shadow-md active:scale-95">
                                    Ask AI
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="min-h-[400px]">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center p-20 text-center animate-pulse">
                                <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                <p className="mt-6 text-xl font-black text-gray-900 tracking-tight">AI orchestrating your personalized storefront...</p>
                            </div>
                        ) : (
                            <DynamicRenderer schema={uiSchema} />
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="p-20 text-center font-black text-2xl">Loading Search Engine...</div>}>
            <SearchContent />
        </Suspense>
    );
}
