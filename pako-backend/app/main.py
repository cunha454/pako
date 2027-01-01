from fastapi import FastAPI 

app = FastAPI(
    title="Pako API",
    version="0.1.0"
)

@app.get("/health")
def verficar_status():
    return {"status": "ok"}