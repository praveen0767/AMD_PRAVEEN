from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.ui import router as ui_router

app = FastAPI(title="Enterprise Retail AI Layer", version="1.0.0")

# Enable CORS for Next.js Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(ui_router, prefix="/api", tags=["UI Generation"])

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    import os
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8005)))
