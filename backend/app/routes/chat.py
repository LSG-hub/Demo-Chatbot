from fastapi import APIRouter, HTTPException
from app.models.chat import ChatRequest, ChatResponse
from app.services.gemini_service import GeminiService
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["chat"])

# Initialize Gemini service
try:
    gemini_service = GeminiService()
except ValueError as e:
    logger.error(f"Failed to initialize Gemini service: {e}")
    gemini_service = None

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    if not gemini_service:
        raise HTTPException(
            status_code=500, 
            detail="Gemini service not properly configured. Please check your API key."
        )
    
    try:
        response_text = await gemini_service.generate_response(
            message=request.message,
            conversation_history=request.conversation_history
        )
        
        return ChatResponse(
            response=response_text,
            timestamp=datetime.now(),
            success=True
        )
        
    except Exception as e:
        logger.error(f"Chat endpoint error: {str(e)}")
        return ChatResponse(
            response="",
            timestamp=datetime.now(),
            success=False,
            error=str(e)
        )

@router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now(),
        "gemini_configured": gemini_service is not None
    }