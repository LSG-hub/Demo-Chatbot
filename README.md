# AI Chatbot - React + FastAPI + Gemini

A professional, modular chatbot application built with React (Vite) frontend and FastAPI backend, powered by Google's Gemini AI.

## Features

- 🎨 Professional gradient-themed UI
- 💬 Real-time chat interface
- 🤖 Powered by Gemini 2.0 Flash
- 🔄 Conversation history support
- 📱 Responsive design
- ⚡ Fast and lightweight
- 🔒 No persistent storage (stateless)

## Project Structure

```
Demo-Chatbot/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   │   └── config.py      # Configuration management
│   │   ├── models/
│   │   │   └── chat.py        # Pydantic models
│   │   ├── routes/
│   │   │   └── chat.py        # API endpoints
│   │   ├── services/
│   │   │   └── gemini_service.py  # Gemini AI integration
│   │   └── main.py            # FastAPI application
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/        # React components
    │   ├── services/          # API services
    │   ├── types/             # TypeScript types
    │   └── App.tsx
    ├── package.json
    └── vite.config.ts
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

5. Add your Gemini API key to the `.env` file:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   DEBUG=False
   ```

6. Run the backend server:
   ```bash
   cd app
   python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## API Endpoints

### Backend Endpoints

- `GET /` - Root endpoint with API information
- `POST /api/chat` - Send a message and get AI response
- `GET /api/health` - Health check endpoint

### Example API Usage

```bash
# Health check
curl http://localhost:8000/api/health

# Send a chat message
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, how are you?",
    "conversation_history": []
  }'
```

## Environment Variables

### Backend (.env)

- `GEMINI_API_KEY` - Your Google Gemini API key (required)
- `DEBUG` - Enable debug mode (optional, default: False)

## Getting a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key to your `.env` file

## Development

### Backend Development

- The backend uses FastAPI with automatic API documentation
- Visit `http://localhost:8000/docs` for interactive API documentation
- The application uses Pydantic for data validation
- Modular structure allows easy extension and testing

### Frontend Development

- Built with React 18 and TypeScript
- Uses Vite for fast development and building
- Responsive design with gradient themes
- Component-based architecture for maintainability

## Production Deployment

### Backend

```bash
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend

```bash
npm run build
# Serve the dist/ directory with your preferred web server
```

## Security Notes

- API keys are stored in environment variables
- CORS is configured for local development
- No persistent data storage (stateless design)
- Input validation using Pydantic models

## License

This project is provided as-is for educational and development purposes.