import { stitchService } from '../stitch/service.js';
import { logger } from '../utils/logger.js';
import { ShoppingAgent } from './shopping-agent.js';
import { RetailIntelAgent } from './retail-intel-agent.js';
import { geminiService } from './gemini.js';
import { dbService } from '../services/db.js';

export class StitchAgent {
    constructor() {
        this.state = {
            activeProjectId: null,
            history: [],
        };
        this.shoppingAgent = new ShoppingAgent(geminiService, dbService);
        this.intelAgent = new RetailIntelAgent(geminiService, dbService);
    }

    async processRequest(request, userId = 'u_test1') {
        logger.info(`Orchestrator Request: ${request}`);
        this.state.history.push({ role: 'user', content: request });

        try {
            // 1. Ensure project exists
            if (!this.state.activeProjectId) {
                logger.info('No active project. Creating foundational Enterprise Retail App project.');
                const projResult = await stitchService.createProject('Enterprise Retail App');
                if (projResult.name) {
                    this.state.activeProjectId = projResult.name.split('/').pop();
                }
            }

            // 2. Route intent
            const lowReq = request.toLowerCase();
            let agentDecision;

            if (lowReq.includes('admin') || lowReq.includes('sales') || lowReq.includes('demand') || lowReq.includes('predict')) {
                agentDecision = await this.intelAgent.handleIntent(request);
            } else {
                // Default to shopping intent
                agentDecision = await this.shoppingAgent.handleIntent(request, userId);
            }

            logger.info(`Routed to: ${agentDecision.agent}`, { plan: agentDecision.plan });

            // 3. Delegate to Stitch MCP based on Agent's prompt
            const stitchArgs = {
                projectId: this.state.activeProjectId,
                prompt: agentDecision.stitchPrompt
            };

            logger.info('Executing Stitch Tool: createScreen');
            const result = await stitchService.createScreen(stitchArgs.projectId, stitchArgs.prompt);

            return {
                status: 'success',
                agentUsed: agentDecision.agent,
                plan: agentDecision.plan,
                screenGenerated: result,
            };

        } catch (error) {
            logger.error(`Orchestrator failure: ${error.message}`);
            return { status: 'error', message: error.message };
        }
    }
}

export const stitchAgent = new StitchAgent();
