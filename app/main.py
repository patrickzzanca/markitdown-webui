import os
import shutil
import tempfile
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles
from markitdown import MarkItDown

app = FastAPI(title="MarkItDown Web UI")

# Initialize MarkItDown
markitdown = MarkItDown()

# Serve static files
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/", response_class=HTMLResponse)
async def read_root():
    index_path = os.path.join(static_dir, "index.html")
    if os.path.exists(index_path):
        with open(index_path, "r", encoding="utf-8") as f:
            return f.read()
    return "<h1>MarkItDown Web UI is running! Static files not found.</h1>"

@app.post("/api/convert")
async def convert_file(file: UploadFile = File(...)):
    # Get file extension
    _, ext = os.path.splitext(file.filename)
    if not ext:
        # Fallback to general file
        ext = ".bin"
        
    try:
        # Save uploaded file to a temporary file
        with tempfile.NamedTemporaryFile(delete=False, suffix=ext) as temp_file:
            shutil.copyfileobj(file.file, temp_file)
            temp_file_path = temp_file.name

        # Perform conversion
        try:
            result = markitdown.convert(temp_file_path)
            content = result.text_content
        finally:
            # Always clean up the temp file
            if os.path.exists(temp_file_path):
                os.remove(temp_file_path)

        return JSONResponse({
            "status": "success",
            "filename": file.filename,
            "content": content
        })
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro durante a conversão: {str(e)}")

@app.get("/api/health")
async def health_check():
    return {"status": "ok", "service": "markitdown-webui"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
