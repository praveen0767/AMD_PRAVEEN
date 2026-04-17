import { runRetailCustomerJourney } from '../src/workflows/retail-customer-journey.js';
import { runAdminDashboardWorkflow } from '../src/workflows/admin-dashboard.js';
import { seedDemoData } from '../src/services/db.js';
import { validateConfig } from '../src/config/index.js';
import { logger } from '../src/utils/logger.js';

async function main() {
    try {
        logger.info('🚀 Initializing 1M-User Scalable AI Retail Platform...');
        validateConfig();

        // 1. Seed initial inventory
        await seedDemoData();

        // 2. Run Shopping Workflow (simulate India-focused customer)
        await runRetailCustomerJourney();

        // 3. Run Admin Workflow (simulate Operations predicting demand)
        await runAdminDashboardWorkflow();

        logger.info('🎉 Enterprise Retail Platform Demo execution complete.');
    } catch (error) {
        logger.error(`Critical Failure during execution: ${error.message}`);
        process.exit(1);
    }
}

main();
