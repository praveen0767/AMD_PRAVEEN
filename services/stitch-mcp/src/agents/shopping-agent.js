import { logger } from '../utils/logger.js';

export class ShoppingAgent {
    constructor(geminiService, dbService) {
        this.ai = geminiService;
        this.db = dbService;
    }

    async handleIntent(requestText, userId) {
        logger.info(`Shopping Agent processing: ${requestText}`);

        // 1. Analyze Intent
        const params = await this.ai.generateJSON(requestText, 'Extract shopping intent: category, budget, preference.');

        // 2. Fetch Personalization & Products
        // Setup personalization context
        const user = await this.db.getDocument('users', userId);

        // Query Mock DB
        const allProducts = await this.db.queryCollection('products');
        const matchedProducts = allProducts.filter(p => !params.category || p.category === params.category);

        // 3. Generate Stitch Prompt
        const prompt = `Create a highly personalized, mobile-first product catalog screen for user ${user?.name || 'Guest'} looking for ${params.category || 'items'}. 
Use modern Indian e-commerce aesthetics. 
Show these products: ${JSON.stringify(matchedProducts.slice(0, 3))}. 
Include a 1-click checkout button.`;

        return {
            agent: 'ShoppingAgent',
            plan: 'Show personalized product listing',
            stitchPrompt: prompt,
        };
    }
}
