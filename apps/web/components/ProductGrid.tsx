import ProductCard from './ProductCard';
import { Product } from '@/lib/normalizeProduct';

interface ProductGridProps {
    products: Product[];
    loading?: boolean;
    title?: string;
}

export default function ProductGrid({ products, loading, title }: ProductGridProps) {
    if (loading) {
        return (
            <div className="w-full py-8">
                {title && <h2 className="text-2xl font-black mb-8 px-4">{title}</h2>}
                <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-4">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="bg-gray-100 rounded-2xl aspect-[4/5] animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (!products || products.length === 0) {
        return (
            <div className="w-full py-16 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-900">No products available</h3>
                <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
            </div>
        );
    }

    return (
        <div className="w-full py-8">
            {title && (
                <div className="flex justify-between items-end mb-8 px-4">
                    <h2 className="text-2xl font-black tracking-tight text-gray-900">{title}</h2>
                    <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
                </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-4 auto-rows-fr">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
