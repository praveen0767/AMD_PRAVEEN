import os
import requests
import json

# Internal URL to the Node.js Stitch MCP Server
STITCH_MCP_URL = os.getenv("STITCH_MCP_URL", "http://localhost:8001")

class ShoppingAgent:
    def __init__(self):
        # In real scaled app, initialize GoogleGenAI here if needed for deeper reasoning
        self.agent_name = "ShoppingAgent"

    async def handle(self, user_id: str, query: str) -> dict:
        """
        Processes standard commerce queries.
        Calls the internal Stitch MCP over HTTP to generate UI.
        """
        # Mocking the AI decision layer for demonstration
        print(f"[{self.agent_name}] Extracting Shopping Intent: {query}")
        
        # 1. Simulate DB Retrieval (Firestore via Python)
        recommended_products = [
            {"id": "p1", "name": "Budget Wireless Headphones", "price": 1499},
            {"id": "p2", "name": "Noise Cancelling Earbuds", "price": 2999}
        ]

        # 2. Build Stitch Prompt
        prompt = (f"Create a high-converting mobile-first product listing React component for an Indian user. "
                  f"Include these items: {json.dumps(recommended_products)}")

        # 3. Request UI Generation from Stitch MCP (Node)
        try:
            print(f"[{self.agent_name}] Calling Stitch MCP at {STITCH_MCP_URL}/generate_screen")
            # In a real run, this would actually await a POST
            # resp = requests.post(f"{STITCH_MCP_URL}/generate_screen", json={"prompt": prompt})
            # resp.raise_for_status()
            # ui_data = resp.json()
            ui_data = {"status": "mocked_success", "message": "UI successfully generated via MCP wrapper"}
        except Exception as e:
            ui_data = {"error": str(e)}

        return {
            "agent": self.agent_name,
            "ui_spec": ui_data
        }
