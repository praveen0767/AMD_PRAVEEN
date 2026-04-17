export default function SkeletonCard() {
    return (
        <div className="border border-gray-100 rounded-3xl overflow-hidden bg-white flex flex-col h-full min-w-[200px] w-full animate-pulse shadow-sm">
            {/* Image Skeleton */}
            <div className="bg-gray-200 aspect-[4/3] w-full"></div>

            <div className="p-4 flex-1 flex flex-col gap-3">
                {/* Brand Hint Skeleton */}
                <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                {/* Title Skeletons */}
                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/5"></div>
                </div>

                {/* Rating Skeleton */}
                <div className="h-3 bg-gray-200 rounded w-1/2 mt-1"></div>

                {/* Price & Action Skeleton */}
                <div className="mt-auto pt-4 flex items-end justify-between">
                    <div className="flex flex-col gap-1 w-1/2">
                        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                        <div className="h-5 bg-gray-200 rounded w-full"></div>
                    </div>
                    <div className="bg-gray-200 h-10 w-10 rounded-full shrink-0"></div>
                </div>
            </div>
        </div>
    );
}
