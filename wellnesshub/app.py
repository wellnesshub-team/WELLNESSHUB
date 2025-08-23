from fastapi import FastAPI, Request, HTTPException
from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import os

app = FastAPI()

# CORS for frontend JS calls
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all for dev; restrict in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files (CSS, JS, etc.)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Groq Client (replace with your API key)
# Get your API key from https://console.groq.com/keys
# IMPORTANT: Replace "YOUR_GROQ_API_KEY_HERE" with your actual key
GROQ_API_KEY = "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"
if GROQ_API_KEY == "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":
    print("Warning: GROQ_API_KEY not set. Chatbot will not work.")
client = Groq(api_key=GROQ_API_KEY)


class ChatRequest(BaseModel):
    message: str
    context: str = ""  # Optional context for specific features


# ---------- HTML ROUTES ---------- #

@app.get("/", response_class=HTMLResponse)
async def root():
    return FileResponse("index.html")

@app.get("/chatbot", response_class=HTMLResponse)
async def chatbot_page():
    return FileResponse("chatbot.html")

@app.get("/login", response_class=HTMLResponse)
async def login_page():
    return FileResponse("login.html")

# ---------- API ENDPOINTS ---------- #

@app.post("/api/chat")
async def chat(req: ChatRequest):
    if not GROQ_API_KEY or GROQ_API_KEY == "Ygsk_iugJDfJaWs56i7myyEKxWGdyb3FYDlMGa3i67mfplaPPmRlxFkDF":
        raise HTTPException(status_code=500, detail="Groq API key not configured.")
    try:
        completion = client.chat.completions.create(
            model="llama3-8b-8192",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful medical and emotional support AI. "
                               "Provide accurate, empathetic responses. For symptoms, "
                               "suggest possible causes but advise seeing a doctor. "
                               "For mood, offer positive suggestions."
                },
                {"role": "user", "content": f"{req.context} {req.message}"}
            ],
            temperature=0.7,
            max_tokens=500,
        )
        response = completion.choices[0].message.content
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/mood_suggestions")
async def mood_suggestions(req: ChatRequest):
    return await chat(ChatRequest(
        message=req.message,
        context="Suggest mood-boosting music tracks (free YouTube links) and motivational quotes based on this mood:"
    ))

@app.post("/api/sleep_tips")
async def sleep_tips(req: ChatRequest):
    return await chat(ChatRequest(
        message=req.message,
        context="Provide sleep improvement tips based on this log:"
    ))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
