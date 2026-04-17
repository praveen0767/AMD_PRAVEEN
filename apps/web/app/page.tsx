'use client';

import { useState, useEffect } from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import PromoGrid from '@/components/home/PromoGrid';
import CategoryChips from '@/components/home/CategoryChips';
import ServicesRail from '@/components/home/ServicesRail';
import BrandsRail from '@/components/home/BrandsRail';
import ProductGrid from '@/components/ProductGrid';
import { normalizeProduct, Product } from '@/lib/normalizeProduct';

export default function HomePage() {
    const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                // Fetch from DummyJSON for trending
                const dummyRes = await fetch('https://dummyjson.com/products?limit=10');
                const dummyData = await dummyRes.json();
                const normalizedTrending = dummyData.products.map((p: any) => normalizeProduct(p));
                setTrendingProducts(normalizedTrending);

                // Fetch from FakeStore for featured
                const fakeRes = await fetch('https://fakestoreapi.com/products?limit=8');
                const fakeData = await fakeRes.json();
                const normalizedFeatured = fakeData.map((p: any) => normalizeProduct(p));
                setFeaturedProducts(normalizedFeatured);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    return (
        <div className="w-full flex flex-col items-center pb-32">
            {/* Global Scale - Wide Container */}
            <div className="w-full max-w-[1536px] px-6 md:px-10 py-12 space-y-20">

                {/* Hero Section - Scaled Up */}
                <div className="w-full space-y-6">
                    <HeroBanner />
                    <PromoGrid />
                </div>

                {/* Visual Scale - Larger Gaps between sections */}

                <CategoryChips />

                {/* Main Product Grid - Dynamic Scaling */}
                <ProductGrid
                    title="Trending Now"
                    products={trendingProducts}
                    loading={loading}
                />

                <ServicesRail />

                <ProductGrid
                    title="Featured for You"
                    products={featuredProducts}
                    loading={loading}
                />

                <BrandsRail />

            </div>
        </div>
    );
}

