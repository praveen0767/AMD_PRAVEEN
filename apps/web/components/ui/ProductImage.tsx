'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ProductImageProps {
    src: string;
    alt: string;
    className?: string;
    fill?: boolean;
}

export default function ProductImage({ src, alt, className = "", fill = false }: ProductImageProps) {
    const [hasError, setHasError] = useState(false);

    // Determine if we need to show a fallback immediately
    if (!src || hasError) {
        return (
            <div className={`bg-gray-100 flex items-center justify-center border border-gray-100 ${className} ${fill ? 'absolute inset-0' : 'w-full h-full aspect-square'}`}>
                <div className="text-gray-400 text-6xl drop-shadow-sm opacity-50">🛍️</div>
            </div>
        );
    }

    return (
        <div className={`relative overflow-hidden group-hover:bg-blue-50 transition-colors ${className} ${fill ? 'w-full h-full' : 'aspect-square'}`}>
            <Image
                src={src}
                alt={alt}
                fill={true}
                quality={85}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                onError={() => setHasError(true)}
            />
        </div>
    );
}
