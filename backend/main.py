# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from langchain import hub   
from langchain.chains import create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain_community.document_loaders import WebBaseLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings, ChatGoogleGenerativeAI
from langchain_chroma import Chroma
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Use environment variables from .env file
# These are already set when load_dotenv() is called, so no need to set them manually
# Just ensuring they're available in the environment
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
LANGCHAIN_API_KEY = os.getenv("LANGCHAIN_API_KEY")
LANGCHAIN_ENDPOINT = os.getenv("LANGCHAIN_ENDPOINT")
LANGCHAIN_PROJECT = os.getenv("LANGCHAIN_PROJECT")
LANGCHAIN_TRACING_V2 = os.getenv("LANGCHAIN_TRACING_V2")

# Print to debug - will be shown in the server logs
print(f"Google API Key: {GOOGLE_API_KEY[:10]}..." if GOOGLE_API_KEY else "Google API Key not found")
print(f"LangChain API Key: {LANGCHAIN_API_KEY[:10]}..." if LANGCHAIN_API_KEY else "LangChain API Key not found")

# Define embeddings and model
gemini_embeddings = GoogleGenerativeAIEmbeddings(model="models/embedding-001")
model = ChatGoogleGenerativeAI(model="gemini-1.5-pro", convert_system_message_to_human=True)

# Default health and wellness URLs
DEFAULT_HEALTH_URLS = [
    "https://www.cdc.gov/physicalactivity/basics/index.htm",
    "https://health.gov/myhealthfinder/topics/health-conditions/diabetes/get-active",
    "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20048389",
    "https://www.hopkinsmedicine.org/health/wellness-and-prevention"
]

# Create a vector store and initialize the chain
vectorstore = None
retriever = None
rag_chain = None

# Define system prompt for health and wellness assistant
system_prompt = (
    "You are a health and wellness assistant for PlayPal, a sports engagement platform. "
    "Use the following pieces of retrieved context to answer questions about exercise, "
    "sports, nutrition, injury prevention, and general wellness. "
    "Provide personalized advice that encourages users to stay active and healthy. "
    "Give detailed and precise answers without constantly telling users to consult professionals. "
    "Keep answers concise and practical, focusing on actionable tips. "
    "\n\n"
    "{context}"
)

from langchain_core.prompts import ChatPromptTemplate
chat_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", system_prompt),
        ("human", "{input}"),
    ]
)

# FastAPI initialization
from fastapi.middleware.cors import CORSMiddleware

# Initialize FastAPI
app = FastAPI()

# Allow CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

# Function to initialize the RAG chain with given URLs
def initialize_rag_chain(urls):
    global vectorstore, retriever, rag_chain
    
    # Load and split documents
    loader = WebBaseLoader(web_paths=urls)
    doc = loader.load()
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    splits = text_splitter.split_documents(doc)
    
    # Create vector store and retrieval chain
    vectorstore = Chroma.from_documents(documents=splits, embedding=gemini_embeddings)
    retriever = vectorstore.as_retriever()
    
    # Set up question-answering chain
    question_answering_chain = create_stuff_documents_chain(model, chat_prompt)
    rag_chain = create_retrieval_chain(retriever, question_answering_chain)
    
    return True

# Initialize with default URLs
initialize_rag_chain(DEFAULT_HEALTH_URLS)

# Define the input data model for chat
class ChatRequest(BaseModel):
    input: str

# Define the response model
class ChatResponse(BaseModel):
    answer: str

# Define blog source update model
class BlogSourceRequest(BaseModel):
    urls: list[str]

# Chat endpoint
@app.post("/api/wellness", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Ensure chain is initialized
        if not rag_chain:
            initialize_rag_chain(DEFAULT_HEALTH_URLS)
            
        # Invoke the RAG model with input from frontend
        response = rag_chain.invoke({"input": request.input})
        answer = response.get("answer", "Sorry, I couldn't retrieve an answer.")
        return {"answer": answer}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Endpoint to update knowledge sources
@app.post("/api/wellness/sources")
async def update_sources(request: BlogSourceRequest):
    try:
        success = initialize_rag_chain(request.urls)
        if success:
            return {"message": "Knowledge sources updated successfully", "sources": request.urls}
        else:
            raise HTTPException(status_code=500, detail="Failed to update knowledge sources")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Root endpoint to check API status
@app.get("/")
def read_root():
    return {"message": "Welcome to the PlayPal Wellness Assistant API"}