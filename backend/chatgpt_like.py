from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import random
import re

# Initialize FastAPI
app = FastAPI()

# Allow CORS for local development - with more permissive settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods
    allow_headers=["*"],  # Allow all headers
)

# Knowledge base for health and wellness topics
WELLNESS_KNOWLEDGE = {
    "workout": [
        "A well-structured workout program should combine cardiovascular training, strength training, and flexibility work.",
        "Progressive overload is essential for continued improvement in fitness and strength.",
        "Rest periods between sets should vary based on your goals: 30-60 seconds for endurance, 1-2 minutes for hypertrophy, and 2-5 minutes for strength.",
        "Split routines allow specific muscle groups to recover while training others.",
        "Compound exercises like squats, deadlifts, and bench press provide the most efficient stimulus for muscle growth.",
        "HIIT (High-Intensity Interval Training) is time-efficient and effective for both strength and cardiovascular benefits.",
        "Proper form is more important than the amount of weight lifted to prevent injuries.",
        "Periodization helps prevent plateaus by varying training intensity and volume over time.",
        "Training frequency of 2-4 times per muscle group per week is optimal for most people.",
        "Deload weeks should be incorporated every 4-8 weeks to prevent overtraining."
    ],
    "nutrition": [
        "Protein intake should typically range from 1.6-2.2g per kg of bodyweight for active individuals.",
        "Carbohydrate needs vary significantly based on activity level and goals, from 3-10g per kg of bodyweight.",
        "Healthy fats are essential for hormone production and should comprise 20-35% of caloric intake.",
        "Meal timing around workouts can optimize performance and recovery.",
        "Hydration needs increase with physical activity, with approximately 7-10mL/kg needed before exercise.",
        "Micronutrients like vitamins and minerals are crucial for optimal athletic performance.",
        "Caloric surplus is needed for muscle gain, while a deficit is required for fat loss.",
        "Food quality matters as much as macronutrient quantities for long-term health.",
        "Pre-workout nutrition should focus on easily digestible carbohydrates and moderate protein.",
        "Post-workout nutrition should emphasize protein and carbohydrates for optimal recovery."
    ],
    "injury": [
        "Most overuse injuries result from training errors, particularly excessive volume increases.",
        "The POLICE protocol (Protection, Optimal Loading, Ice, Compression, Elevation) is recommended for acute injuries.",
        "Active recovery is typically better than complete rest for minor injuries.",
        "Gradual return to activity using the 10% rule helps prevent re-injury.",
        "Proper warm-up reduces injury risk by increasing tissue temperature and neural activation.",
        "Mobility limitations often contribute to compensatory movement patterns and injury.",
        "Cross-training can maintain fitness while recovering from an injury.",
        "Proper sleep and nutrition accelerate the healing process.",
        "Strengthening the muscles around an injured area provides protection and stability.",
        "Pain during movement is different from discomfort and should be respected as a warning sign."
    ],
    "sleep": [
        "Sleep quality is as important as quantity for athletic recovery.",
        "REM and deep sleep stages are when most physical recovery occurs.",
        "Blue light exposure from screens can delay melatonin production and disrupt sleep.",
        "Consistent sleep and wake times help optimize circadian rhythms.",
        "Optimal bedroom temperature for sleep is between 60-67°F (15.6-19.4°C).",
        "Sleep deprivation negatively impacts workout performance and recovery.",
        "Caffeine has a half-life of 5-6 hours and can disrupt sleep when consumed too late.",
        "Post-workout nutrition can influence sleep quality through blood sugar regulation.",
        "Magnesium and tryptophan-rich foods can support better sleep quality.",
        "Sleep debt accumulates and cannot be fully repaid with occasional catch-up sleep."
    ],
    "hydration": [
        "Thirst is not always a reliable indicator of hydration status.",
        "Electrolytes are necessary for proper fluid balance and muscle function.",
        "Hyponatremia can occur from excessive water consumption without electrolytes.",
        "Pre-hydration is important: 16-20oz of fluid 2-3 hours before exercise.",
        "Sweat rates vary significantly between individuals based on genetics, environment, and intensity.",
        "During activity, aim to replace 70-80% of sweat losses to prevent dehydration.",
        "Body weight changes before and after exercise can help calculate individual fluid needs.",
        "Urine color is a simple method to assess hydration status (pale yellow is optimal).",
        "Sodium intake should increase proportionally with sweat losses.",
        "Different sports drinks have varying osmolality which affects absorption rates."
    ],
    "stretching": [
        "Dynamic stretching is most appropriate before activity, while static stretching works best after.",
        "Holding static stretches for 30-60 seconds is optimal for improving flexibility.",
        "PNF (Proprioceptive Neuromuscular Facilitation) stretching is highly effective but requires proper technique.",
        "Overstretching can lead to joint instability and reduced power output.",
        "Muscle temperature affects stretch effectiveness; warm muscles stretch more effectively.",
        "Stretching should target specific movement limitations rather than being generic.",
        "Regular mobility work is more effective than occasional intense stretching sessions.",
        "Stretching alone doesn't prevent injury; proper movement patterns and progressive loading are crucial.",
        "Nervous system tension often restricts flexibility as much as muscle tightness.",
        "Breathing techniques can enhance stretching by activating the parasympathetic nervous system."
    ],
    "recovery": [
        "Active recovery promotes blood flow to damaged tissues without adding training stress.",
        "Protein synthesis for muscle repair continues for 24-48 hours post-exercise.",
        "Contrast therapy (alternating hot and cold) can reduce inflammation and soreness.",
        "Compression garments may enhance recovery by improving blood flow and reducing swelling.",
        "Massage reduces muscle tension and promotes circulation to healing tissues.",
        "Recovery needs increase proportionally with training intensity and volume.",
        "Heart Rate Variability (HRV) can objectively measure recovery status.",
        "Psychological stress impairs physical recovery through hormonal pathways.",
        "Different tissues recover at different rates (muscles faster than tendons and ligaments).",
        "Proper nutrition timing can accelerate glycogen replenishment and tissue repair."
    ]
}

# Additional context information for response generation
AGE_CONTEXTS = {
    "teen": "For teenagers, focus on skill development, proper technique, and appropriate progression rather than high-intensity or heavy weights.",
    "adult": "As an adult, balancing training stress with recovery becomes crucial due to work and family demands.",
    "senior": "For seniors, maintaining functional strength, balance, and mobility should be prioritized over high-intensity training."
}

GOAL_CONTEXTS = {
    "weight loss": "For weight loss, creating a sustainable caloric deficit through both diet and exercise is key.",
    "muscle gain": "Building muscle requires a small caloric surplus, progressive overload, and adequate protein intake.",
    "endurance": "Endurance training should emphasize aerobic capacity through a mix of low-intensity volume and strategic high-intensity work.",
    "strength": "Strength development requires heavier weights, lower rep ranges, and sufficient recovery between sessions.",
    "health": "For general health, consistency and enjoyment are more important than specific training variables.",
    "performance": "Athletic performance requires sport-specific training that addresses the demands of your activity."
}

# Helper function to get personalized responses based on input
def get_personalized_response(query):
    query = query.lower()
    
    # Identify topics in the query
    topics = []
    for topic in WELLNESS_KNOWLEDGE.keys():
        if topic in query:
            topics.append(topic)
    
    # If no specific topics found, use general advice
    if not topics:
        # Check for common phrases that might indicate what the user is looking for
        if any(word in query for word in ["start", "begin", "new", "routine", "plan"]):
            topics.append("workout")
        elif any(word in query for word in ["eat", "food", "diet", "meal"]):
            topics.append("nutrition")
        elif any(word in query for word in ["hurt", "ache", "pain", "sore"]):
            topics.append("injury")
        elif any(word in query for word in ["tired", "rest", "fatigue", "recover"]):
            topics.append("recovery")
        else:
            # Use a general response if no specific topic is identified
            return generate_general_response(query)
    
    # Identify age context if mentioned
    age_context = None
    for age in AGE_CONTEXTS.keys():
        if age in query:
            age_context = AGE_CONTEXTS[age]
            break
    
    # Identify goal context if mentioned
    goal_context = None
    for goal in GOAL_CONTEXTS.keys():
        if goal in query:
            goal_context = GOAL_CONTEXTS[goal]
            break
    
    # Generate a personalized response based on the identified topics and contexts
    return generate_topic_response(query, topics, age_context, goal_context)

def generate_topic_response(query, topics, age_context=None, goal_context=None):
    # Extract 2-3 relevant facts for each identified topic
    response_parts = []
    
    # Add personalized greeting based on query
    if "?" in query:
        response_parts.append(random.choice([
            "Great question! ",
            "I'd be happy to help with that. ",
            "That's something I can definitely address. ",
            "Thanks for asking! "
        ]))
    else:
        response_parts.append(random.choice([
            "Based on what you've mentioned, ",
            "Looking at your situation, ",
            "I understand what you're looking for. ",
            "Here's what would work for you: "
        ]))
    
    # Add age-specific context if available
    if age_context:
        response_parts.append(f"{age_context} ")
    
    # Add goal-specific context if available
    if goal_context:
        response_parts.append(f"{goal_context} ")
    
    # Add main content based on topics
    topic_content = []
    for topic in topics:
        # Select 2-3 random facts from the topic
        selected_facts = random.sample(WELLNESS_KNOWLEDGE[topic], min(3, len(WELLNESS_KNOWLEDGE[topic])))
        topic_content.extend(selected_facts)
    
    # Shuffle facts for more natural flow
    random.shuffle(topic_content)
    
    # Limit to 3-5 facts total for conciseness
    selected_content = topic_content[:min(5, len(topic_content))]
    response_parts.append(" ".join(selected_content))
    
    # Add a concluding statement
    conclusion = random.choice([
        " Remember that consistency is more important than perfection.",
        " Start with these principles and adjust based on how your body responds.",
        " These approaches can be adjusted to fit your specific circumstances.",
        " The key is finding what works best for your individual needs and preferences.",
        " As you implement these strategies, pay attention to how your body responds and adjust accordingly."
    ])
    response_parts.append(conclusion)
    
    return " ".join(response_parts)

def generate_general_response(query):
    # Extract potential keywords from the query
    words = re.findall(r'\w+', query.lower())
    
    # Construct a general response that addresses what might be asked
    greeting = random.choice([
        "Thanks for reaching out! ",
        "I'd be happy to help! ",
        "Great to connect with you about your wellness journey! ",
        "I appreciate your question. "
    ])
    
    main_content = "To give you the most helpful advice, I'd need to know a bit more about your specific goals. Are you interested in improving your workout routine, nutrition guidance, recovery strategies, or something else? If you can provide more details about your fitness level, goals, and any specific concerns, I can give you much more personalized recommendations."
    
    conclusion = random.choice([
        " Feel free to ask about any specific aspect of health and fitness!",
        " I'm here to help with detailed advice for any of your wellness questions.",
        " Just let me know what area you're most interested in focusing on.",
        " I can provide precise, actionable recommendations once I know more about your situation."
    ])
    
    return greeting + main_content + conclusion

# Mock knowledge sources
knowledge_sources = [
    "https://www.cdc.gov/physicalactivity/basics/index.htm",
    "https://health.gov/myhealthfinder/topics/health-conditions/diabetes/get-active",
    "https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20048389",
    "https://www.hopkinsmedicine.org/health/wellness-and-prevention"
]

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
        response = get_personalized_response(request.input)
        return {"answer": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Endpoint to update knowledge sources
@app.post("/api/wellness/sources")
async def update_sources(request: BlogSourceRequest):
    global knowledge_sources
    try:
        # Store the URLs but don't use them for actual retrieval in this simplified version
        knowledge_sources = request.urls
        return {"message": "Knowledge sources updated successfully", "sources": request.urls}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Root endpoint to check API status
@app.get("/")
def read_root():
    return {"message": "Welcome to the PlayPal Wellness Assistant API (ChatGPT-like Version)"} 