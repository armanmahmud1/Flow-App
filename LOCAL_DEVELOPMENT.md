# Flow App - Local Development Guide

## Overview
This guide helps you set up and run the Flow App locally for development and testing.

## Quick Start

### Option 1: Simple Local Testing (No AI Features)
```bash
# Start the static HTML server
npm run dev

# Open http://localhost:3000 in your browser
```

### Option 2: Full Local Development (With AI Features)
```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env.local

# 3. Add your Google AI API key to .env.local
# Edit .env.local and replace 'your_google_api_key_here' with your actual API key

# 4. Start both frontend and backend
npm run dev:full
```

## Environment Setup

### 1. Get Google AI API Key
- Go to https://makersuite.google.com/app/apikey
- Click "Create API Key"
- Copy the key

### 2. Configure Local Environment
```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local and add your API key
API_KEY=your_actual_api_key_here
```

### 3. Required Environment Variables
```env
# Required
API_KEY=your_google_api_key_here

# Optional
API_MODEL_VERSION=gemini-2.5-flash
API_TIMEOUT=30000
MAX_PAYLOAD_SIZE=50000
ALLOWED_ORIGIN=http://localhost:3000
LOG_REQUESTS=false
```

## Running the Application

### Frontend Only (No AI)
```bash
npm run dev
# Opens http://localhost:3000
```

### Backend Only (API Testing)
```bash
npm run dev:api
# Opens http://localhost:3001
# Health check: http://localhost:3001/health
```

### Full Stack (Frontend + Backend with AI)
```bash
npm run dev:full
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
```

## Project Structure
```
Flow-App/
├── index.html              # Main React application
├── api/generate.mjs       # Vercel production API
├── server.js              # Local development API
├── package.json           # Project configuration
├── .env.example           # Environment template
├── .gitignore             # Git ignore rules
├── vercel.json            # Vercel deployment config
└── DEVELOPMENT.md         # Development instructions
```

## AI Features Testing

### Local Testing
1. Start full stack: `npm run dev:full`
2. Open http://localhost:3000
3. Add some tasks
4. Test "Get AI Suggestions" or "Generate Steps"
5. AI features should work with local API

### Production Testing
1. Deploy to Vercel
2. Add `API_KEY` environment variable in Vercel dashboard
3. AI features will work automatically

## Common Issues

### API Key Not Working
- Check your API key is correct
- Verify the key has Gemini API access
- Check network connectivity

### CORS Issues
- Ensure `ALLOWED_ORIGIN` matches your frontend URL
- Try different ports if needed

### Port Conflicts
- Change port in package.json scripts
- Use different ports for frontend/backend

## Deployment

### Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. Add `API_KEY` environment variable
3. Deploy automatically

### Other Platforms
- The application works on any static hosting
- API endpoint needs to be deployed separately

## Development Tips

### Debugging AI Responses
- Enable `LOG_REQUESTS=true` in .env.local
- Check server console for detailed errors
- Use browser DevTools for network requests

### Testing Without AI
- All core features work without AI
- Timer, task management, UI all functional
- AI features show appropriate error messages

## Support
- Email: armanmahmud.du18@gmail.com
- Website: https://sites.google.com/view/armanmahmud1