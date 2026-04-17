import { StitchToolClient } from '@google/stitch-sdk';
import { logger } from '../utils/logger.js';
import { config } from '../config/index.js';

export class StitchService {
    constructor() {
        this.client = new StitchToolClient({ apiKey: config.stitch.apiKey });
    }

    /**
     * Safe wrapper for all tool calls with logging and error handling.
     */
    async call(toolName, args) {
        logger.info(`Stitch Call: ${toolName}`, { args });
        try {
            const result = await this.client.callTool(toolName, args);
            logger.debug(`Stitch Response: ${toolName}`, { result });
            return result;
        } catch (error) {
            logger.error(`Stitch error in ${toolName}: ${error.message}`, { args });
            throw error;
        }
    }

    async listProjects() {
        return this.call('list_projects', {});
    }

    async createProject(title) {
        return this.call('create_project', { title });
    }

    async getProject(projectId) {
        return this.call('get_project', { projectId });
    }

    async createScreen(projectId, prompt) {
        return this.call('generate_screen_from_text', {
            projectId,
            prompt,
            modelId: 'GEMINI_3_FLASH'
        });
    }

    async listScreens(projectId) {
        return this.call('list_screens', { projectId });
    }

    async editScreens(projectId, screenIds, prompt) {
        return this.call('edit_screens', { projectId, screenIds, prompt });
    }
}

export const stitchService = new StitchService();
