import { runIdeathonDemo } from '../src/workflows/ui-generator.js';
import { validateConfig } from '../src/config/index.js';
import { logger } from '../src/utils/logger.js';

async function main() {
    try {
        logger.info('Initializing Enterprise Stitch Platform...');
        validateConfig();

        await runIdeathonDemo();

        logger.info('Demo completed successfully. System is presentation-ready.');
    } catch (error) {
        logger.error(`Critical Failure: ${error.message}`);
        process.exit(1);
    }
}

main();
