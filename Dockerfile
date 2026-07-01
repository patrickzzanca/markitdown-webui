FROM python:3.11-slim

WORKDIR /app

# Install basic compiler toolchain for native modules if needed
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install Python packages
RUN pip install --no-cache-dir fastapi uvicorn python-multipart "markitdown[all]"

# Copy the app source code
COPY ./app /app

# Expose port
EXPOSE 8000

# Start application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
