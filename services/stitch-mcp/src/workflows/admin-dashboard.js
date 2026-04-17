import { stitchAgent } from '../agents/orchestrator.js';
import { logger } from '../utils/logger.js';

export async function runAdminDashboardWorkflow() {
    logger.info('--- RUNNING WORKFLOW: RETAIL ADMIN OPERATIONS ---');

    const steps = [
        "Predict demand and show admin dashboard overview", // Will trigger intel agent
    ];

    for (const step of steps) {
        console.log(`\n🗣️ ADMIN INTENT: ${step}`);
        const result = await stitchAgent.processRequest(step, 'admin_xyz');
        if (result.status === 'success') {
            console.log(`✅ UI screen generation queued by: ${result.agentUsed}. See logs for prompt details.`);
        } else {
            console.error(`❌ Workflow failed: ${result.message}`);
        }
    }
}
