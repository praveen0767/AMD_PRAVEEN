'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import ProductGrid from '@/components/ProductGrid';
import { normalizeProduct, Product } from '@/lib/normalizeProduct';

export default function CategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchCategory() {
            setLoading(true);
            try {
                // Map slug to DummyJSON categories if possible, or just fetch random for demo
                const categoryName = slug.replace(/-/g, ' ');
                const res = await fetch(`https://dummyjson.com/products/category/${slug}`);
                const data = await res.json();

                if (data.products && data.products.length > 0) {
                    setProducts(data.products.map((p: any) => normalizeProduct(p)));
                } else {
                    // Fallback to all products if category not found
                    const fallbackRes = await fetch('https://dummyjson.com/products?limit=12');
                    const fallbackData = await fallbackRes.json();
                    setProducts(fallbackData.products.map((p: any) => normalizeProduct(p)));
                }
            } catch (error) {
                console.error("Category fetch error:", error);
            } finally {
                setLoading(false);
            }
        }
        if (slug) fetchCategory();
    }, [slug]);

    return (
        <div className="w-full max-w-[1440px] mx-auto min-h-screen px-4 py-12">
            <nav className="text-sm text-gray-500 mb-8 font-medium">
                <Link href="/">Home</Link> / <span className="text-blue-600 capitalize">{slug.replace(/-/g, ' ')}</span>
            </nav>

            <header className="mb-12">
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 capitalize tracking-tight mb-4">
                    {slug.replace(/-/g, ' ')}
                </h1>
                <p className="text-gray-500 max-w-2xl text-lg font-medium">
                    Discover our premium collection of {slug.replace(/-/g, ' ')} curated for high performance and daily reliability.
                </p>
            </header>

            <ProductGrid products={products} loading={loading} />
        </div>
    );
}

// Simple internal Link wrapper for the breadcrumb
import Link from 'next/link';
