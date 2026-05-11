from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"

app = FastAPI(
    title="Fetal Brain MRI Biometry Calculator",
    version="0.1.0",
    description="Local, stateless serving scaffold for the browser calculator concept.",
)

app.mount("/js", StaticFiles(directory=PUBLIC / "js"), name="js")


@app.get("/", include_in_schema=False)
def index() -> FileResponse:
    return FileResponse(PUBLIC / "index.html")


@app.get("/styles.css", include_in_schema=False)
def styles() -> FileResponse:
    return FileResponse(PUBLIC / "styles.css")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
