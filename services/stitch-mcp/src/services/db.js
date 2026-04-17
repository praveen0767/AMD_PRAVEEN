import { logger } from '../utils/logger.js';

/**
 * A mock service simulating Google Cloud Firestore
 * Built for standard NoSQL document structures (Collections and Documents).
 * In production, replace the storage map with @google-cloud/firestore
 */
class FirestoreMock {
    constructor() {
        this.storage = new Map();
    }

    async setDocument(collection, id, data) {
        if (!this.storage.has(collection)) {
            this.storage.set(collection, new Map());
        }
        const docData = { ...data, updatedAt: new Date().toISOString() };
        this.storage.get(collection).set(id, docData);
        logger.debug(`DB Write [${collection}/${id}]`, { data: docData });
        return docData;
    }

    async getDocument(collection, id) {
        if (!this.storage.has(collection)) return null;
        return this.storage.get(collection).get(id) || null;
    }

    async queryCollection(collection, queryFn) {
        if (!this.storage.has(collection)) return [];
        const ArrayOfDocs = Array.from(this.storage.get(collection).values());
        if (typeof queryFn === 'function') {
            return ArrayOfDocs.filter(queryFn);
        }
        return ArrayOfDocs;
    }
}

export const dbService = new FirestoreMock();

// Helper to pre-populate dummy retail data for ideathon
export async function seedDemoData() {
    await dbService.setDocument('products', 'p_001', { name: "Budget Headphones", price: 1200, category: "electronics", stock: 15 });
    await dbService.setDocument('products', 'p_002', { name: "Premium Smartwatch", price: 5500, category: "wearables", stock: 4 });
    await dbService.setDocument('users', 'u_test1', { name: "Retail User", preferences: ["electronics"], cart: [] });
    logger.info('Database seeded with retail mock data.');
}
