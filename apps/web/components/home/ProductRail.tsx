import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';

interface ProductRailProps {
    items: any[];
}

export default function ProductRail({ items }: ProductRailProps) {
    return (
        <div className="w-full overflow-x-auto pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide snap-x">
            <div className="flex gap-4 sm:grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 w-max sm:w-full">
                {items.length > 0 ? (
                    items.map((item, i) => (
                        <ProductCard key={item.id || i} data={item} />
                    ))
                ) : (
                    [1, 2, 3, 4, 5].map((i) => <SkeletonCard key={i} />)
                )}
            </div>
        </div>
    );
}
