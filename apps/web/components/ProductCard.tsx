'use client';

import Link from 'next/link';
import ProductImage from './ProductImage';
import { Product } from '@/lib/normalizeProduct';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    // Format price in INR (approximate scaling if needed, here we just format)
    const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(product.price * 80); // Assuming API returns USD, scale to INR for display

    return (
        <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-2xl hover:border-blue-400 transition-all duration-300 flex flex-col h-full">
            {/* Image Section */}
            <Link href={`/p/${product.id}`} className="block relative pt-[100%] overflow-hidden bg-gray-50">
                <ProductImage
                    src={product.image}
                    alt={product.title}
                    className="absolute inset-0 p-4 group-hover:scale-110 transition-transform duration-500"
                />

                {product.badge && (
                    <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest shadow-lg z-10">
                        {product.badge}
                    </div>
                )}
            </Link>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-1 gap-2">
                <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{product.category}</span>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-xs">★</span>
                        <span className="text-gray-500 text-xs font-bold">{product.rating}</span>
                    </div>
                </div>

                <Link href={`/p/${product.id}`} className="block">
                    <h3 className="text-base font-bold text-gray-900 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors h-10">
                        {product.title}
                    </h3>
                </Link>

                <div className="mt-auto pt-4 flex items-center justify-between">
                    <div>
                        <span className="text-xl font-black text-gray-900 tracking-tight">{formattedPrice}</span>
                    </div>

                    <button className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg active:scale-95 transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
