import { logger } from '../utils/logger.js';

export class ApiGateway {
    constructor() {
        this.routes = new Map();
    }

    // Register a route
    register(path, method, handler) {
        const key = `${method.toUpperCase()} ${path}`;
        this.routes.set(key, handler);
        logger.info(`Registered APIRoute: ${key}`);
    }

    // Simulate an incoming HTTP Request
    async handleRequest(path, method, body = {}) {
        const key = `${method.toUpperCase()} ${path}`;
        const handler = this.routes.get(key);

        if (!handler) {
            return { status: 404, message: "Route not found" };
        }

        try {
            logger.info(`Incoming Request: ${key}`);
            const result = await handler(body);
            return { status: 200, data: result };
        } catch (error) {
            logger.error(`API Error on ${key}: ${error.message}`);
            return { status: 500, error: error.message };
        }
    }
}

export const apiGateway = new ApiGateway();
