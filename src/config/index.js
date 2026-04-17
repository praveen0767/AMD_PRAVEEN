import 'dotenv/config';

export const config = {
    stitch: {
        apiKey: process.env.STITCH_API_KEY,
    },
    gemini: {
        apiKey: process.env.GEMINI_API_KEY,
    },
    gcp: {
        projectId: process.env.GCP_PROJECT_ID || 'retail-enterprise-demo',
        region: process.env.GCP_REGION || 'asia-south1',
    },
    app: {
        logLevel: process.env.LOG_LEVEL || 'info',
        env: process.env.NODE_ENV || 'development'
    }
};

export const validateConfig = () => {
    const missing = [];
    if (!config.stitch.apiKey) missing.push('STITCH_API_KEY');
    if (missing.length > 0) {
        throw new Error(`Missing required config vars: ${missing.join(', ')}`);
    }
};
