from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any
from agents.shopping import ShoppingAgent
from agents.intel import RetailIntelAgent
import os

app = FastAPI(title="Retail AI Service", version="1.0.0")

class IntentRequest(BaseModel):
    user_id: str
    query: str

class WorkflowResponse(BaseModel):
    status: str
    agent: str
    ui_spec: Optional[Dict[str, Any]] = None
    error: Optional[str] = None

# Boot Agents
shopping_agent = ShoppingAgent()
intel_agent = RetailIntelAgent()

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ai-python"}

@app.post("/api/v1/intent", response_model=WorkflowResponse)
async def process_intent(req: IntentRequest):
    """
    Main orchestration router. In production, an ADK LLM router would classify intent here.
    For the foundation, we use deterministic keyword routing mirroring the previous architecture.
    """
    query_lower = req.query.lower()
    
    try:
        if "admin" in query_lower or "predict" in query_lower or "demand" in query_lower:
            result = await intel_agent.handle(req.user_id, req.query)
        else:
            result = await shopping_agent.handle(req.user_id, req.query)
            
        return WorkflowResponse(
            status="success",
            agent=result.get("agent", "Unknown"),
            ui_spec=result.get("ui_spec")
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8000)))
