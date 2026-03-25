from groq import Groq
from backend.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)