import express from 'express';
import { StitchToolClient } from '@google/stitch-sdk';
import dotenv from 'dotenv';
import path from 'path';

// Fix relative dot-env loading since moving to monorepo structure
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

const app = express();
app.use(express.json());

// Instantiate a fresh transport stream per-request to avoid concurrent locking
function createClient() {
    return new StitchToolClient({
        apiKey: process.env.STITCH_API_KEY
    });
}

app.get('/health', (req, res) => {
    res.json({ status: 'healthy', service: 'stitch-mcp', env_loaded: !!process.env.STITCH_API_KEY });
});

app.post('/create_project', async (req, res) => {
    let client;
    try {
        const { title } = req.body;
        client = createClient();
        const result = await client.callTool('create_project', { title });
        res.json(result);
    } catch (error) {
        console.error('Stitch Project Creation Error:', error.message);
        res.status(500).json({ error: error.message });
    } finally {
        if (client && typeof client.close === 'function') {
            // Buffer closure to allow SSE transport hooks to finalize
            setTimeout(() => client.close().catch(() => { }), 1000);
        }
    }
});

app.post('/generate_screen', async (req, res) => {
    let client;
    try {
        const { projectId, prompt } = req.body;
        client = createClient();
        const result = await client.callTool('generate_screen_from_text', {
            projectId,
            prompt,
            modelId: 'gemini-1.5-flash'
        });
        res.json(result);
    } catch (error) {
        console.error('Stitch Screen Gen Error:', error.message);
        res.status(500).json({ error: error.message });
    } finally {
        if (client && typeof client.close === 'function') {
            // Buffer closure to allow SSE transport hooks to finalize
            setTimeout(() => client.close().catch(() => { }), 1000);
        }
    }
});

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
    console.log(`🚀 Stitch MCP Node.js service running on port ${PORT}`);
});
