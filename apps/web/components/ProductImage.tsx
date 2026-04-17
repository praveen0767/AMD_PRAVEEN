'use client';

import { useState } from 'react';

interface ProductImageProps {
    src: string;
    alt: string;
    className?: string;
}

/**
 * Robust image component with error handling and fallback.
 * Using standard <img> tag as requested for dev stability.
 */
export default function ProductImage({ src, alt, className = "" }: ProductImageProps) {
    const [imgSrc, setImgSrc] = useState(src);
    const [hasError, setHasError] = useState(false);

    // Fallback image URL - could be a local asset or a placeholder service
    const fallbackImage = "https://placehold.co/600x600/E2E8F0/1E293B?text=Product+Image";

    const handleError = () => {
        if (!hasError) {
            setImgSrc(fallbackImage);
            setHasError(true);
        }
    };

    return (
        <div className={`relative overflow-hidden bg-gray-100 flex items-center justify-center ${className}`}>
            <img
                src={imgSrc || fallbackImage}
                alt={alt}
                onError={handleError}
                className="w-full h-full object-contain mix-blend-multiply transition-opacity duration-300"
                loading="lazy"
            />
        </div>
    );
}
