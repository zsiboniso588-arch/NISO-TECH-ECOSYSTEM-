from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return { "name": "NISO Hub", "status": "running" }

@app.get("/dashboard")
def dashboard():
    return { "projects": 12, "files": 348, "apps": 7 }
