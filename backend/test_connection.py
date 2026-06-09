import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

def test_connection():
    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    
    print(f"Testing connection to: {url}")
    try:
        supabase: Client = create_client(url, key)
        # Try fetching a single table
        res = supabase.table("ambulances").select("*").limit(1).execute()
        print("✅ Successfully connected and fetched data!")
        print(f"Sample data: {res.data}")
    except Exception as e:
        print("❌ Connection failed!")
        print(f"Error: {e}")

if __name__ == "__main__":
    test_connection()
