import google.generativeai as genai
from typing import List, Optional
from app.core.config import settings
from app.models.chat import ChatMessage
import logging

logger = logging.getLogger(__name__)

class GeminiService:
    def __init__(self):
        if not settings.gemini_api_key:
            raise ValueError("GEMINI_API_KEY environment variable is required")
        
        genai.configure(api_key=settings.gemini_api_key)
        self.model = genai.GenerativeModel('gemini-2.0-flash-exp')
    
    async def generate_response(self, message: str, conversation_history: Optional[List[ChatMessage]] = None) -> str:
        try:
            # Build conversation context
            conversation_text = ""
            if conversation_history:
                for msg in conversation_history[-10:]:  # Keep last 10 messages for context
                    role = "Human" if msg.role == "user" else "Assistant"
                    conversation_text += f"{role}: {msg.content}\n"
            
            # Add current message
            conversation_text += f"Human: {message}\nAssistant:"
            
            # Generate response
            response = await self._generate_async(conversation_text)
            return response.text
            
        except Exception as e:
            logger.error(f"Error generating response: {str(e)}")
            raise Exception(f"Failed to generate response: {str(e)}")
    
    async def _generate_async(self, prompt: str):
        # Use the synchronous generate_content method
        # In a real production app, you might want to use asyncio.to_thread
        import asyncio
        loop = asyncio.get_event_loop()
        return await loop.run_in_executor(None, self.model.generate_content, prompt)