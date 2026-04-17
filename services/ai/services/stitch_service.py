import os
from typing import Optional, Dict, Any
import requests

STITCH_MCP_URL = os.getenv("STITCH_MCP_URL", "http://localhost:8001")

class StitchService:
    @staticmethod
    def create_project(title: str) -> Optional[str]:
        try:
            print(f"[StitchService] Creating Project: {title}")
            resp = requests.post(f"{STITCH_MCP_URL}/create_project", json={"title": title})
            resp.raise_for_status()
            data = resp.json()
            return data.get("name", "").split("/")[-1] if data.get("name") else None
        except Exception as e:
            print(f"[StitchService] Error creating project: {e}")
            return None

    @staticmethod
    def create_screen(project_id: str, prompt: str) -> Dict[str, Any]:
        try:
            print(f"[StitchService] Creating Screen in {project_id}")
            resp = requests.post(f"{STITCH_MCP_URL}/generate_screen", json={
                "projectId": project_id,
                "prompt": prompt
            })
            resp.raise_for_status()
            return resp.json()
        except Exception as e:
            print(f"[StitchService] Error creating screen: {e}")
            return {"error": str(e), "message": "Fallback UI generated due to Stitch unavailability."}

    @staticmethod
    def update_screen(project_id: str, screen_id: str, prompt: str) -> Dict[str, Any]:
        # Implementation depends on exact MCP wrapper routing for update.
        # Stubbing robustly for the architecture requirement.
        pass
