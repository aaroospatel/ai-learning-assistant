# Student Dashboard - Flask Backend

## Setup Instructions

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Run the Flask Server
```bash
python app.py
```

The server will start at `http://localhost:5000`

## API Endpoints

### POST /process
Process text with selected tool

**Request:**
```json
{
  "text": "Your text content here",
  "tool": "summarize"
}
```

**Valid tool values:**
- `summarize` - Summarize the text
- `explain` - Explain code
- `quiz` - Generate quiz questions

**Response:**
```json
{
  "result": "This is a dummy response"
}
```

**Error Response:**
```json
{
  "error": "Error message"
}
```

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "healthy",
  "message": "Flask backend is running"
}
```

### GET /
API information

**Response:**
```json
{
  "message": "Student Dashboard API",
  "endpoints": {
    "/process": "POST - Process text with selected tool",
    "/health": "GET - Health check"
  }
}
```

## Testing with cURL

```bash
# Test the /process endpoint
curl -X POST http://localhost:5000/process \
  -H "Content-Type: application/json" \
  -d '{"text": "Sample text", "tool": "summarize"}'

# Test health check
curl http://localhost:5000/health
```

## CORS

CORS is enabled to allow frontend-backend communication from different origins.
