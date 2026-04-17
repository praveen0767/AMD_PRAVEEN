import { stitchAgent } from '../agents/orchestrator.js';
import { logger } from '../utils/logger.js';

/**
 * A demo workflow that showcases automatic UI creation and management.
 */
export async function runIdeathonDemo() {
    logger.info('Starting Ideathon Demo Workflow...');

    const steps = [
        "Create a new enterprise project for a 'Smart Airspace Safety' dashboard.",
        "Generate a real-time flight tracking screen with map and alerts.",
        "Add a detailed analytics view showing drone traffic density."
    ];

    const results = [];

    for (const step of steps) {
        console.log(`\n--- Agent Intent: ${step} ---`);
        const result = await stitchAgent.processRequest(step);
        results.push(result);

        if (result.status === 'error') {
            logger.error('Demo workflow interrupted due to error.');
            break;
        }

        console.log(`Result: ${result.status === 'success' ? '✅ Completed' : '❌ Failed'}`);
    }

    return results;
}
