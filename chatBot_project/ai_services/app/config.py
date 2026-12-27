import os
from pathlib import Path

from dotenv import load_dotenv

# Project root: chatBot_project/
PROJECT_ROOT = Path(__file__).resolve().parents[2]

load_dotenv(PROJECT_ROOT / ".env")

DATABASE_URL = os.getenv("DATABASE_URL")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is missing from root .env")

if not GOOGLE_API_KEY:
    raise RuntimeError("GOOGLE_API_KEY is missing from root .env")