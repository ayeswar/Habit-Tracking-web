import os
from openai import OpenAI
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

class AICommander:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "dummy_key"))
        self.model = "gpt-4o-mini"
        self.cache = {} # In-memory cache for performance

    async def generate_briefing(self, user_data: dict, analytics: list) -> str:
        """
        Generates a tactical briefing based on user performance history.
        """
        # Cache key based on user level, streak, and date
        cache_key = f"{user_data.get('level')}_{user_data.get('streak')}_{datetime.utcnow().date()}"
        if cache_key in self.cache:
            return self.cache[cache_key]

        # For now, return a hardcoded high-intensity briefing if no API key
        if os.getenv("OPENAI_API_KEY") is None:
            briefing = (
                "Soldier, your focus in Block 2 has been historically weak. "
                "I recommend clearing all browser tabs and starting with the most difficult task immediately. "
                "Efficiency is non-negotiable."
            )
            self.cache[cache_key] = briefing
            return briefing

        prompt = f"""
        You are the AI Commander of the '18 Hour War' productivity system. 
        Your tone is intense, disciplined, and direct (like a drill sergeant but highly intelligent).
        
        User Stats: {user_data}
        Recent Analytics: {analytics}
        
        Provide a short (2-3 sentence) tactical briefing for the next work block.
        Focus on improving focus scores and maintaining streaks.
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "system", "content": "You are a high-performance execution commander."},
                          {"role": "user", "content": prompt}]
            )
            briefing = response.choices[0].message.content
            self.cache[cache_key] = briefing
            return briefing
        except Exception as e:
            return f"Commander offline. Error: {str(e)}. Proceed with manual discipline."

commander = AICommander()
