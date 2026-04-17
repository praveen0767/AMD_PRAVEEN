export interface NormalizedProduct {
    id: string | number;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    rating: number;
    reviews: number;
    brand?: string;
    badge?: string;
    source: 'dummyjson' | 'fakestore' | 'mock' | 'stitch';
}

export function normalizeProduct(raw: any, sourceFallback: string = 'mock'): NormalizedProduct {
    if (!raw) {
        return createFallbackProduct();
    }

    // 1. Resolve ID
    const id = raw.id || raw._id || Math.floor(Math.random() * 100000);

    // 2. Resolve Title
    const title = raw.title || raw.name || "Premium Retail Product";

    // 3. Resolve Price
    let price = raw.price || 999;
    // DummyJSON prices are in USD, optionally multiply for INR display if needed
    // If it's single digits, it's definitely USD. Let's scale up.
    if (price < 2000 && (raw.source === 'fakestore' || raw.category)) {
        price = Math.floor(price * 83);
    }

    // 4. Resolve Original Price (Fake discount calculation)
    let originalPrice = raw.originalPrice || raw.discountPercentage
        ? Math.floor(price / (1 - (raw.discountPercentage / 100)))
        : undefined;

    // 5. Resolve Image (Crucial Pipeline Fix)
    // DummyJSON uses thumbnail, images[0]
    // FakeStore uses image
    let image = "";
    if (raw.thumbnail && typeof raw.thumbnail === 'string') image = raw.thumbnail;
    else if (raw.image && typeof raw.image === 'string') image = raw.image;
    else if (raw.images && Array.isArray(raw.images) && raw.images.length > 0) image = raw.images[0];
    else if (raw.imageUrl) image = raw.imageUrl;
    else image = ""; // Handled by ProductImage fallback wrapper

    // 6. Resolve Rating & Reviews
    let rating = 4.5;
    let reviews = Math.floor(Math.random() * 5000) + 100;
    if (raw.rating) {
        if (typeof raw.rating === 'number') rating = raw.rating;
        else if (raw.rating.rate) rating = raw.rating.rate;
        if (raw.rating.count) reviews = raw.rating.count;
    }

    // 7. Resolve Brand
    const brand = raw.brand || raw.category || undefined;

    // 8. Resolve Badge
    let badge = raw.badge;
    if (!badge && raw.discountPercentage > 15) badge = "Sale";
    if (!badge && rating > 4.7) badge = "Top Rated";

    return {
        id,
        title,
        price,
        originalPrice,
        image,
        rating,
        reviews,
        brand,
        badge,
        source: raw.source || sourceFallback
    };
}

function createFallbackProduct(): NormalizedProduct {
    return {
        id: 'error-' + Date.now(),
        title: "Product Unavailable",
        price: 0,
        image: "",
        rating: 0,
        reviews: 0,
        source: 'mock'
    };
}
