/**
 * Normalizes product data from any API (DummyJSON, FakeStore, etc.) 
 * into a standard WHYbY schema.
 */

export interface Product {
    id: string | number;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    images: string[];
    rating: number;
    category: string;
    description?: string;
    badge?: string;
    brand?: string;
}

export function normalizeProduct(raw: any): Product {
    if (!raw) return createFallbackProduct();

    // Image resolution: thumbnail || image || images[0]
    let resolvedImage = "";
    if (raw.thumbnail) resolvedImage = raw.thumbnail;
    else if (raw.image) resolvedImage = raw.image;
    else if (raw.images && Array.isArray(raw.images) && raw.images.length > 0) resolvedImage = raw.images[0];
    else if (raw.imageUrl) resolvedImage = raw.imageUrl;

    // Ensure images is an array
    const resolvedImages = Array.isArray(raw.images) ? raw.images : (resolvedImage ? [resolvedImage] : []);

    // Resolve rating
    let resolvedRating = 0;
    if (typeof raw.rating === 'number') {
        resolvedRating = raw.rating;
    } else if (raw.rating && typeof raw.rating === 'object') {
        resolvedRating = raw.rating.rate || 0;
    }

    // Badge logic
    let badge = raw.badge;
    if (!badge && raw.discountPercentage > 10) badge = "Sale";
    if (!badge && resolvedRating > 4.5) badge = "Bestseller";

    return {
        id: raw.id || `temp-${Math.random()}`,
        title: raw.title || raw.name || "Unknown Product",
        price: raw.price || 0,
        image: resolvedImage || "/fallback-product.png", // We'll handle the actual fallback in the component too
        images: resolvedImages,
        rating: resolvedRating,
        category: raw.category || "General",
        description: raw.description || "",
        brand: raw.brand || "",
        badge: badge || ""
    };
}

function createFallbackProduct(): Product {
    return {
        id: "fallback",
        title: "Product Unavailable",
        price: 0,
        image: "/fallback-product.png",
        images: [],
        rating: 0,
        category: "None",
        badge: ""
    };
}
