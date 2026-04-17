import os
import requests
import json

STITCH_MCP_URL = os.getenv("STITCH_MCP_URL", "http://localhost:8001")

class RetailIntelAgent:
    def __init__(self):
        self.agent_name = "RetailIntelAgent"

    async def handle(self, user_id: str, query: str) -> dict:
        """
        Processes admin and intelligence queries (e.g. Demand prediction).
        Calls Stitch MCP to generate dashboard UI.
        """
        print(f"[{self.agent_name}] Extracting Intelligence Intent: {query}")
        
        # 1. Simulate DB Retrieval (BigQuery/Firestore via Python)
        low_stock_items = [
            {"id": "p2", "name": "Premium Smartwatch", "stock": 4, "trend": "HIGH_DEMAND"}
        ]

        # 2. Build Stitch Prompt
        prompt = (f"Create an Admin Dashboard React component. "
                  f"Theme: Enterprise clean UI. "
                  f"Metrics required: Demand Spike Prediction +40% ahead of festival season. "
                  f"Show inventory warnings for these items clearly: {json.dumps(low_stock_items)}. "
                  f"Suggest dynamic pricing strategies.")

        # 3. Request UI Generation
        try:
            print(f"[{self.agent_name}] Calling Stitch MCP at {STITCH_MCP_URL}/generate_screen")
            # resp = requests.post(f"{STITCH_MCP_URL}/generate_screen", json={"prompt": prompt})
            # ui_data = resp.json()
            ui_data = {"status": "mocked_success", "message": "Admin Dashboard UI successfully generated"}
        except Exception as e:
            ui_data = {"error": str(e)}

        return {
            "agent": self.agent_name,
            "ui_spec": ui_data
        }
