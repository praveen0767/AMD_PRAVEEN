import { stitchService } from '../src/stitch/service.js';
import { validateConfig } from '../src/config/index.js';
import { logger } from '../src/utils/logger.js';

async function runSmokeTest() {
    logger.info('--- RUNNING SMOKE TEST ---');
    try {
        validateConfig();
        logger.info('Environment validation passed.');

        logger.info('Testing Stitch SDK connectivity...');
        const projects = await stitchService.listProjects();
        logger.info(`Stitch connection verified. Found ${projects.length || 0} projects.`);

        logger.info('✅ SMOKE TEST PASSED');
        process.exit(0);
    } catch (error) {
        logger.error(`❌ SMOKE TEST FAILED: ${error.message}`);
        process.exit(1);
    }
}

runSmokeTest();
