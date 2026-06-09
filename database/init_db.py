import os
import psycopg2
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

DB_URL = os.getenv("DATABASE_URL")
SCHEMA_PATH = "e:/AI-Powered Smart Ambulance Decision & Coordination System/database/production_schema.sql"

def init_db():
    if not DB_URL:
        print("ERROR: DATABASE_URL not found in .env")
        return

    try:
        print(f"Connecting to database...")
        conn = psycopg2.connect(DB_URL)
        cur = conn.cursor()

        print(f"Reading schema from {SCHEMA_PATH}...")
        with open(SCHEMA_PATH, 'r') as f:
            sql_schema = f.read()

        print("Executing SQL schema...")
        cur.execute(sql_schema)
        
        conn.commit()
        print("✅ Database initialized successfully with Tamil Nadu context data.")
        
        cur.close()
        conn.close()
    except Exception as e:
        print(f"❌ Error during initialization: {e}")

if __name__ == "__main__":
    init_db()
