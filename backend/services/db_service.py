import os
from typing import List, Dict, Any, Optional
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

class SupabaseManager:
    _instance: Optional[Client] = None

    @classmethod
    def get_client(cls) -> Client:
        if cls._instance is None:
            url = os.getenv("SUPABASE_URL")
            key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
            if not url or not key:
                raise ValueError("SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not set in .env")
            cls._instance = create_client(url, key)
        return cls._instance

    @staticmethod
    async def fetch_all(table_name: str) -> List[Dict[str, Any]]:
        client = SupabaseManager.get_client()
        response = client.table(table_name).select("*").execute()
        return response.data

    @staticmethod
    async def fetch_by_id(table_name: str, item_id: Any) -> Optional[Dict[str, Any]]:
        client = SupabaseManager.get_client()
        response = client.table(table_name).select("*").eq("id", item_id).execute()
        return response.data[0] if response.data else None

    @staticmethod
    async def insert(table_name: str, data: Dict[str, Any]) -> Dict[str, Any]:
        client = SupabaseManager.get_client()
        response = client.table(table_name).insert(data).execute()
        return response.data[0]

    @staticmethod
    async def update(table_name: str, item_id: Any, data: Dict[str, Any]) -> Dict[str, Any]:
        client = SupabaseManager.get_client()
        response = client.table(table_name).update(data).eq("id", item_id).execute()
        return response.data[0]
