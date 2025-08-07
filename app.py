from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
import google.generativeai as genai
from typing import Optional, List, Dict, Any
import uuid

# Load environment variables from .env file
load_dotenv()

# Use environment variables
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

# Define system prompt for health and wellness assistant
system_prompt = """
You are a health and wellness assistant for PlayPal, a sports engagement platform. 
Provide personalized advice about exercise, sports, nutrition, injury prevention, and general wellness.
Give detailed and helpful answers that encourage users to stay active and healthy.
Provide actionable tips that users can implement in their daily lives.
Do not constantly refer users to healthcare professionals for every question - provide valuable information while acknowledging when a question requires professional medical advice.
Keep responses conversational, helpful and concise.
"""

# FastAPI initialization
app = FastAPI()

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

# Define the input data model for chat
class ChatRequest(BaseModel):
    input: str
    user_id: Optional[str] = None

# Define the response model
class ChatResponse(BaseModel):
    answer: str

# Helper function to validate IDs
def validate_id(id_str: str) -> bool:
    try:
        # Simple UUID validation instead of MongoDB ObjectId
        uuid.UUID(id_str)
        return True
    except:
        return False

# Initialize Gemini model if API key is valid
if GOOGLE_API_KEY and GOOGLE_API_KEY != "your_google_api_key_here":
    try:
        # Configure the Google Generative AI
        genai.configure(api_key=GOOGLE_API_KEY)
        
        # Initialize the model
        model = genai.GenerativeModel('gemini-1.5-pro')
        model_available = True
    except Exception as e:
        print(f"Error initializing Gemini model: {str(e)}")
        model_available = False
else:
    model_available = False
    print("No valid Google API key found. Using fallback responses.")

# Chat endpoint
@app.post("/api/wellness", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Validate user_id if provided (using UUID validation instead of ObjectId)
        if request.user_id and not validate_id(request.user_id):
            raise HTTPException(status_code=400, detail="Invalid user ID format. Must be a valid UUID.")
            
        if model_available:
            # Create the chat session with the system prompt
            chat = model.start_chat(history=[])
            
            # Generate the response using the model
            response = chat.send_message(
                f"{system_prompt}\n\nUser question: {request.input}"
            )
            
            return {"answer": response.text}
        else:
            # Fallback responses for testing when no API key is available
            fallback_responses = {
                "exercise": "Regular exercise is essential for maintaining good physical and mental health. Aim for at least 150 minutes of moderate aerobic activity or 75 minutes of vigorous activity each week, plus strength training twice a week. Start small and gradually increase intensity and duration.",
                "nutrition": "A balanced diet rich in fruits, vegetables, lean proteins, and whole grains is fundamental to good health. Stay hydrated by drinking plenty of water throughout the day, and limit processed foods, added sugars, and excessive sodium.",
                "wellness": "Holistic wellness involves physical activity, balanced nutrition, quality sleep, stress management, and social connections. Try to incorporate mindfulness practices like meditation into your daily routine to improve mental well-being.",
                "sports": "Participating in sports offers numerous benefits, including improved cardiovascular health, better coordination, stress reduction, and opportunities for social interaction. Choose activities you enjoy to help maintain long-term motivation.",
                "injury": "To prevent injuries during physical activity, always warm up properly, use correct technique, increase intensity gradually, wear appropriate gear, and listen to your body. Rest and recovery are just as important as the activity itself."
            }
            
            user_input = request.input.lower()
            
            # Select appropriate response based on keywords in the user's question
            for keyword, response in fallback_responses.items():
                if keyword in user_input:
                    return {"answer": response}
            
            # Default response if no keywords match
            return {"answer": "I understand you have a question about health and wellness. To provide you with accurate information, please set up a valid Google API key in your .env file. In the meantime, you can ask me about exercise, nutrition, wellness tips, sports, or injury prevention."}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Root endpoint to check API status
@app.get("/")
def read_root():
    if model_available:
        return {"message": "Welcome to the PlayPal Wellness Assistant API", "status": "API key configured correctly"}
    else:
        return {"message": "Welcome to the PlayPal Wellness Assistant API", "status": "No valid API key - using fallback responses"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 