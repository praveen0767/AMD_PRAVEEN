import { NextResponse } from 'next/server';

// Connecting Next.js Frontend to Python FastAPI Service
const PYTHON_AI_URL = process.env.PYTHON_AI_URL || 'http://localhost:8000';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { query, userId = 'session_usr_1' } = body;

        if (!query) {
            return NextResponse.json({ error: "Query is required" }, { status: 400 });
        }

        // Proxy request securely from Next.js server to the internal Python Service
        const aiResponse = await fetch(`${PYTHON_AI_URL}/api/v1/intent`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ user_id: userId, query: query }),
        });

        if (!aiResponse.ok) {
            throw new Error(`AI Service failed with status ${aiResponse.status}`);
        }

        const data = await aiResponse.json();
        return NextResponse.json(data);

    } catch (error: any) {
        console.error("BFF API Error:", error.message);
        return NextResponse.json({ error: "Failed to communicate with intelligence layer" }, { status: 500 });
    }
}
