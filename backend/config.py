import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

class Settings:
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    # print(f"GROQ_API_KEY: {GROQ_API_KEY}")
    DATABASE_URL = "sqlite:///./data/travel.db"

settings = Settings()