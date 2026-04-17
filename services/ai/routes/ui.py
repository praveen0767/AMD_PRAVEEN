from fastapi import APIRouter, Query, HTTPException
from agents.shopping_agent import ShoppingAgent

router = APIRouter()
shopping_agent = ShoppingAgent()

@router.get("/ui")
def get_ui(query: str = Query(..., description="User search query")):
    """
    Endpoint for Next.js to fetch dynamically generated UI templates
    """
    try:
        ui_json = shopping_agent.handle(query)
        return {"status": "success", "ui": ui_json}
    except Exception as e:
        # Graceful degradation UI
        return {
            "status": "error",
            "ui": {
                "type": "error_state",
                "message": "We encountered an issue fetching your personalized view. Please try again."
            }
        }
