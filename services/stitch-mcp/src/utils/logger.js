const levels = {
    error: 0,
    warn: 1,
    info: 2,
    debug: 3,
};

const currentLevel = process.env.LOG_LEVEL || 'info';

const log = (level, message, data = null) => {
    if (levels[level] <= levels[currentLevel]) {
        const timestamp = new Date().toISOString();
        const formattedData = data ? ` | Data: ${JSON.stringify(data)}` : '';
        console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}${formattedData}`);
    }
};

export const logger = {
    error: (msg, data) => log('error', msg, data),
    warn: (msg, data) => log('warn', msg, data),
    info: (msg, data) => log('info', msg, data),
    debug: (msg, data) => log('debug', msg, data),
};
