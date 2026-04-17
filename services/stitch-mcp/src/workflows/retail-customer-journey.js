import { stitchAgent } from '../agents/orchestrator.js';
import { logger } from '../utils/logger.js';

export async function runRetailCustomerJourney() {
    logger.info('--- RUNNING WORKFLOW: RETAIL CUSTOMER JOURNEY ---');

    const steps = [
        "I am looking for budget headphones under 1500", // Will trigger shopping agent
    ];

    for (const step of steps) {
        console.log(`\n🗣️ USER INTENT: ${step}`);
        const result = await stitchAgent.processRequest(step, 'u_test1');
        if (result.status === 'success') {
            console.log(`✅ UI screen generation queued by: ${result.agentUsed}. See logs for prompt details.`);
        } else {
            console.error(`❌ Workflow failed: ${result.message}`);
        }
    }
}
