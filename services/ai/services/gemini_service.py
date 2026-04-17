import os
import json
from google import genai
from typing import Dict, Any

class GeminiService:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.client = genai.Client(api_key=self.api_key) if self.api_key else None

    def parse_intent(self, query: str) -> Dict[str, Any]:
        if not self.client:
            print("[GeminiService] No API key. Using deterministic fallback.")
            query_lower = query.lower()
            return {
                "intent": "search_product",
                "category": "headphones" if "headphone" in query_lower else ("fashion" if "shirt" in query_lower else "electronics"),
                "price_max": 1500 if "1500" in query_lower else 99999
            }

        prompt = f"""
        You are a shopping assistant. Analyze the query and extract intent and entities.
        Query: "{query}"

        Return ONLY a raw JSON object with this exact schema:
        {{
            "intent": "search_product" | "help" | "other",
            "category": "extracted category or null",
            "price_max": numeric max price or null
        }}
        """

        try:
            response = self.client.models.generate_content(
                model='gemini-1.5-flash',
                contents=prompt,
                config={'response_mime_type': 'application/json', 'temperature': 0.1}
            )
            return json.loads(response.text)
        except Exception as e:
            print(f"[GeminiService] Error: {e}")
            return {"intent": "search_product", "category": None, "price_max": None}

gemini_client = GeminiService()
