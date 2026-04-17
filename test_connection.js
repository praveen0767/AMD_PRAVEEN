import { StitchToolClient } from '@google/stitch-sdk';
import 'dotenv/config';

const API_KEY = process.env.STITCH_API_KEY;

async function testConnection() {
    console.log('Testing connection to Stitch API...');
    try {
        if (!API_KEY) {
            throw new Error('STITCH_API_KEY is not defined in .env');
        }
        const client = new StitchToolClient({ apiKey: API_KEY });
        // Attempting to list tools or projects to verify authentication
        const result = await client.listTools();
        console.log('Connection Successful!');
        console.log('Available Tools:', JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('Connection Failed:', error.message);
    }
}

testConnection();
