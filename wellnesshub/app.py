from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import os
from dotenv import load_dotenv
from fastapi import Form



# Load environment variables from .env file
load_dotenv()

app = FastAPI()

# CORS for frontend JS calls
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all for dev; restrict in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files. Note the updated paths.
app.mount("/static", StaticFiles(directory="static"), name="static")

# Configure Jinja2Templates to serve HTML templates
templates = Jinja2Templates(directory="templates")

# Groq Client (replace with your API key)
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
client = Groq(api_key=GROQ_API_KEY)

class ChatRequest(BaseModel):
    message: str
    context: str = ""

# Root: Serve index.html using a template
@app.get("/", response_class=HTMLResponse)
async def root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

# Login page
@app.get("/login", response_class=HTMLResponse)
async def login_page(request: Request):
    return templates.TemplateResponse("login.html", {"request": request})

# New endpoint to serve the chatbot page
@app.get("/chatbot", response_class=HTMLResponse)
async def get_chatbot(request: Request):
    return templates.TemplateResponse("chatbot.html", {"request": request})


# Pydantic model for login request
class LoginRequest(BaseModel):
    username: str
    password: str

@app.post("/login")
async def login(email: str = Form(...), password: str = Form(...)):
    if email == "admin@gmail.com" and password == "1234":
        return {"message": "Login successful!"}
    else:
        return {"message": "Invalid email or password"}


# Chatbot endpoint (for Medical FAQ, Symptom Checker, etc.)
@app.post("/api/chat")
async def chat(req: ChatRequest):
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a helpful medical and emotional support AI. Provide accurate, empathetic responses. For symptoms, suggest possible causes but advise seeing a doctor. For mood, offer positive suggestions."},
                {"role": "user", "content": f"{req.context} {req.message}"}
            ],
            temperature=0.7,
            max_tokens=500,
        )
        response = completion.choices[0].message.content
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Placeholder for mood-based music/quotes (Groq generates suggestions)
@app.post("/api/mood_suggestions")
async def mood_suggestions(req: ChatRequest):
    return await chat(ChatRequest(message=req.message, context="Suggest mood-boosting music tracks (free YouTube links) and motivational quotes based on this mood:"))

# Placeholder for sleep tips
@app.post("/api/sleep_tips")
async def sleep_tips(req: ChatRequest):
    return await chat(ChatRequest(message=req.message, context="Provide sleep improvement tips based on this log:"))

# Run with: uvicorn app:app --reload
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)