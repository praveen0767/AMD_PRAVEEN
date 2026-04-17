'use client';

import Link from 'next/link';
import ProductImage from '@/components/ui/ProductImage';
import { normalizeProduct } from '@/lib/productAdapter';

export default function ProductCard({ data }: { data: any }) {
    const product = normalizeProduct(data);

    return (
        <div className="border border-gray-200 rounded-3xl overflow-hidden bg-white hover:shadow-2xl hover:border-blue-400 transition-all cursor-pointer flex flex-col h-full group relative min-w-[240px] md:min-w-[280px] w-full snap-start">
            {/* Promo Badge */}
            {product.badge && (
                <span className="absolute top-4 left-4 bg-red-100 text-red-700 text-xs font-black px-3 py-1.5 rounded shadow-sm tracking-widest uppercase z-20">
                    {product.badge}
                </span>
            )}

            {/* Image Renderer */}
            <Link href={`/p/item-${product.id}`} className="block relative bg-[#f8f9fa] w-full pt-[100%] border-b border-gray-100 p-4">
                <div className="absolute inset-0 p-6 flex items-center justify-center">
                    <ProductImage src={product.image} alt={product.title} fill={true} />
                </div>
            </Link>

            {/* Product Info */}
            <div className="p-6 flex-1 flex flex-col">
                {/* Brand Hint */}
                {product.brand && <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{product.brand}</span>}
                <Link href={`/p/item-${product.id}`}>
                    <h3 className="font-bold text-gray-900 leading-snug line-clamp-2 text-lg md:text-xl group-hover:text-blue-600 transition-colors">
                        {product.title}
                    </h3>
                </Link>

                {/* Ratings */}
                <div className="mt-3 flex items-center gap-2">
                    <span className="text-yellow-400 text-sm tracking-tighter">
                        {"★".repeat(Math.floor(product.rating))}
                        {"☆".repeat(5 - Math.floor(product.rating))}
                    </span>
                    <span className="text-gray-400 text-xs font-bold">({product.reviews >= 1000 ? (product.reviews / 1000).toFixed(1) + 'k' : product.reviews})</span>
                </div>

                {/* Price & Action */}
                <div className="mt-auto pt-6 flex items-end justify-between">
                    <div className="flex flex-col">
                        {product.originalPrice && <p className="text-sm text-gray-500 line-through font-medium">₹{product.originalPrice.toLocaleString()}</p>}
                        <p className="text-2xl font-black text-gray-900 leading-none mt-1">₹{product.price.toLocaleString()}</p>
                    </div>
                    <button
                        className="bg-white border-2 border-gray-200 text-gray-900 hover:bg-yellow-400 hover:border-yellow-400 hover:text-yellow-900 font-black p-2 h-12 w-12 text-xl shrink-0 rounded-full flex items-center justify-center transition shadow-sm z-10"
                        aria-label="Add to cart"
                        onClick={(e) => { e.preventDefault(); }}
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}
