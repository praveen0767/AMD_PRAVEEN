import { NextResponse } from 'next/server';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('query');

    // Hardcoded fallback for dashboard queries to prevent blank screens if Python is down
    if (query?.includes('dashboard')) {
        return NextResponse.json({
            status: 'success',
            ui: {
                type: "dashboard_summary",
                components: [
                    { type: "header", text: "Intelligent Retail Insights (Static Fallback)" },
                    {
                        type: "metric_grid", items: [
                            { label: "Daily Revenue", value: "₹4.2L", trend: "up" },
                            { label: "Active Carts", value: "1,105", trend: "up" },
                            { label: "Ops Health", value: "Stable", trend: "up" }
                        ]
                    }
                ]
            }
        });
    }

    return NextResponse.json({ error: "Missing query parameter" }, { status: 400 });
}
