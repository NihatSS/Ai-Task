# AI Exam Cheating Detector

A beginner-friendly full-stack project that analyzes student writing and estimates whether it is likely AI-generated or human-written.

## Tech Stack

- Backend: Node.js, Express.js
- Frontend: React, Vite, TailwindCSS
- Database: MongoDB with Mongoose
- AI: OpenAI API

## Project Structure

```text
ai-exam-cheating-detector/
  backend/
    src/
      config/          MongoDB connection
      controllers/     Request handlers
      middleware/      Validation, rate limiting, errors
      models/          Mongoose schemas
      routes/          API route definitions
      services/        AI and database business logic
      app.js           Express app setup
      server.js        Server entry point
    .env.example
    package.json
  frontend/
    src/
      api/             Axios API client
      components/      Reusable UI components
      pages/           Home, Results, History
      App.jsx          Routes
      main.jsx         React entry point
    .env.example
    package.json
```

## Setup

### 1. Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ai-exam-cheating-detector
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
USE_FAKE_AI=true
CLIENT_ORIGIN=http://localhost:5173
```

MongoDB should be running locally if you want history saved. For first frontend/backend testing, the API still returns fake analysis data if MongoDB or OpenAI are not ready.

### 2. Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173` and calls the backend at `http://localhost:5000`.

## API Endpoints

### Test Backend

```http
GET /api/test
```

```json
{
  "message": "Backend is working"
}
```

### Analyze Text

```http
POST /api/analyze
Content-Type: application/json
```

```json
{
  "text": "Student essay here..."
}
```

Example response:

```json
{
  "aiProbability": 82,
  "humanProbability": 18,
  "verdict": "Likely AI Generated",
  "explanation": "The text uses very consistent sentence structure and repeated academic phrasing.",
  "suspiciousSentences": [
    "Artificial intelligence has transformed many industries."
  ],
  "writingSignals": {
    "sentenceConsistency": "High",
    "repetitionPatterns": "Moderate",
    "formalityLevel": "High",
    "grammarPatterns": "Very consistent",
    "sentenceComplexity": "Moderate"
  }
}
```

Curl example:

```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d "{\"text\":\"Paste a student essay with at least 120 characters here so the detector has enough content to evaluate writing style, repetition, sentence structure, and formality.\"}"
```

### Get History

```http
GET /api/history
```

### Get One History Item

```http
GET /api/history/:id
```

## Notes

- This app gives an educational estimate, not a definitive proof of cheating.
- The backend includes validation, rate limiting, centralized error handling, and safe JSON parsing for AI responses.
- If the OpenAI API is unavailable, the service returns a conservative local heuristic result so the app remains demo-friendly.
