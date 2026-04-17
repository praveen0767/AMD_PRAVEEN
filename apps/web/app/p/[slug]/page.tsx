'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import ProductImage from '@/components/ProductImage';
import { normalizeProduct, Product } from '@/lib/normalizeProduct';
import Link from 'next/link';

export default function ProductDetailPage() {
    const params = useParams();
    const id = (params.id as string || params.slug as string || "").replace('item-', '');
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProduct() {
            setLoading(true);
            try {
                // Try fetching by ID from DummyJSON
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                const data = await res.json();
                if (data && !data.message) {
                    setProduct(normalizeProduct(data));
                } else {
                    // Try FakeStore as fallback
                    const fsRes = await fetch(`https://fakestoreapi.com/products/${id}`);
                    const fsData = await fsRes.json();
                    setProduct(normalizeProduct(fsData));
                }
            } catch (error) {
                console.error("Product fetch error:", error);
            } finally {
                setLoading(false);
            }
        }
        if (id) fetchProduct();
    }, [id]);

    if (loading) return <div className="p-20 text-center animate-pulse text-2xl font-black">Loading Experience...</div>;
    if (!product) return <div className="p-20 text-center text-2xl font-black">Product Not Found</div>;

    const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency', currency: 'INR', maximumFractionDigits: 0
    }).format(product.price * 80);

    return (
        <div className="w-full max-w-[1440px] mx-auto px-4 py-12 md:py-20 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                {/* Visual Area */}
                <div className="space-y-6">
                    <div className="bg-white border rounded-3xl p-8 aspect-square relative overflow-hidden shadow-xl">
                        <ProductImage src={product.image} alt={product.title} className="w-full h-full object-contain" />
                    </div>
                </div>

                {/* Info Area */}
                <div className="flex flex-col gap-8">
                    <div>
                        <span className="text-blue-600 font-black text-sm uppercase tracking-widest">{product.category}</span>
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 tracking-tight leading-tight">{product.title}</h1>
                        <div className="flex items-center gap-4 mt-6">
                            <div className="flex items-center gap-1 text-yellow-400 text-xl font-bold">
                                {"★".repeat(Math.round(product.rating))}
                                <span className="text-gray-300">{"★".repeat(5 - Math.round(product.rating))}</span>
                                <span className="text-gray-900 ml-2 text-base">{product.rating}</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-y py-8 space-y-4">
                        <div className="flex items-end gap-3">
                            <span className="text-5xl font-black text-gray-900">{formattedPrice}</span>
                            {product.originalPrice && (
                                <span className="text-xl text-gray-400 line-through font-medium mb-1">₹{(product.originalPrice * 80).toLocaleString()}</span>
                            )}
                        </div>
                        <p className="text-green-600 font-bold flex items-center gap-2">
                            <span className="h-2 w-2 bg-green-600 rounded-full animate-pulse"></span>
                            In Stock - Ready for Fast Delivery
                        </p>
                    </div>

                    <div className="space-y-4">
                        <button className="w-full bg-blue-600 text-white font-black text-xl py-5 rounded-full shadow-2xl hover:bg-blue-700 hover:scale-[1.02] transition-all">
                            Add to Cart
                        </button>
                        <button className="w-full bg-white border-2 border-gray-200 text-gray-900 font-bold text-xl py-5 rounded-full hover:bg-gray-50 transition-all">
                            Save to List
                        </button>
                    </div>

                    <div className="mt-8">
                        <h3 className="font-black text-xl mb-4 text-gray-900">About this item</h3>
                        <p className="text-gray-600 text-lg leading-relaxed font-medium">
                            {product.description || "This premium product is selected for the WHYbY collection based on its high quality and customer reliability. Experience the best in retail with our curated selection."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
