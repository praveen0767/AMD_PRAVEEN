import json
from services.gemini_service import gemini_client
from services.stitch_service import StitchService

# Mock JSON dataset 
MOCK_PRODUCTS = [
    {"id": "1", "category": "electronics", "name": "BassHead Earbuds Premium", "price": 999, "stock": 150, "image": "earbuds.jpg"},
    {"id": "2", "category": "headphones", "name": "Noise Cancelling Headphones V2", "price": 1499, "stock": 5, "badge": "Bestseller"},
    {"id": "3", "category": "headphones", "name": "Pro Studio Headphones", "price": 4900, "stock": 20},
    {"id": "4", "category": "fashion", "name": "Cotton Polo Shirt", "price": 699, "stock": 80},
    {"id": "5", "category": "fashion", "name": "Denim Jeans Classic", "price": 1299, "stock": 45, "badge": "Trending"},
    {"id": "6", "category": "accessories", "name": "Leather Wallet", "price": 450, "stock": 200},
    {"id": "7", "category": "accessories", "name": "Aviator Sunglasses", "price": 890, "stock": 12},
    {"id": "8", "category": "electronics", "name": "Smart Fitness Band", "price": 1200, "stock": 35},
    {"id": "9", "category": "electronics", "name": "Portable Power Bank 20000mAh", "price": 800, "stock": 90, "badge": "Deal"},
    {"id": "10", "category": "fashion", "name": "Running Sneakers Flex", "price": 1500, "stock": 8}
]

class ShoppingAgent:
    def __init__(self):
        self.project_id = os.getenv("STITCH_PROJECT_ID")

    def handle(self, query: str) -> dict:
        """Core AI flow to convert natural language into a rich UI Schema."""
        # 1. Parse Intent via Gemini
        parsed = gemini_client.parse_intent(query)
        intent = parsed.get("intent", "search_product")
        category = parsed.get("category")
        price_max = parsed.get("price_max")

        # 2. Fetch & Filter Products
        results = MOCK_PRODUCTS
        if category:
            results = [p for p in results if p["category"] == category]
        if price_max:
            results = [p for p in results if p["price"] <= price_max]

        # 3. Handle Empty Results
        if not results:
            return {
                "type": "empty_state",
                "message": f"Sorry, we couldn't find any items matching '{query}'"
            }

        # 4. Build Structured Dynamic UI Schema based on Intent logic
        components = []
        
        # If the user asked a generic category question, inject a promo Hero Banner!
        if category or len(results) > 3:
            components.append({
                "type": "hero_banner",
                "title": f"Top Deals on {category.capitalize() if category else 'These Items'}",
                "subtitle": "Discover our handpicked selections instantly with AI.",
                "theme": "dark",
                "actionText": "Explore Collection"
            })
            # Add a featured rail
            components.append({
                "type": "product_rail",
                "title": "Trending Right Now",
                "items": results[:5]
            })
        else:
            # Simple grid for direct concise searches
            components.append({
                "type": "product_grid",
                "title": f"Search Results for '{query}'",
                "items": results
            })

        ui_schema = {
            "type": "dashboard_summary", # Reusing our global wrapper type from DynamicRenderer
            "components": components
        }

        # 5. Non-blocking Stitch CodeGen sync
        try:
            # Dynamically create project if not present
            if not self.project_id:
                print("[ShoppingAgent] No Project ID found. Provisioning new Stitch project...")
                self.project_id = StitchService.create_project(f"WHYbY_Search_{query[:10]}")
            
            if self.project_id:
                prompt = f"Render a dynamic mobile-first react UI for: {query}"
                StitchService.create_screen(self.project_id, prompt)
        except Exception as e:
            # We purposely swallow this error right now because Node OAuth keys are failing,
            # ensuring the Next.js UI successfully receives our built schema regardless!
            print(f"[ShoppingAgent] Stitch sync bypassed: {e}")

        return ui_schema
