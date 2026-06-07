# Flow App - Development Instructions

## Project Overview
This is a static HTML application with React (via CDN) and Vercel API endpoints. It's a work-life balance application with AI features.

## Running the Application

### Option 1: Direct File Opening (Simplest)
1. Double-click `index.html` to open it directly in your browser
2. Or open `index.html` in your web browser (Chrome, Firefox, etc.)

### Option 2: Using Python HTTP Server
```bash
# Navigate to project directory
cd "H:\My Drive\00_Workspace\Repositories\Flow-App"

# Start Python server
python -m http.server 3000

# Open http://localhost:3000 in your browser
```

### Option 3: Using Node.js Serve (if npm works)
```bash
# Install serve (if npm install worked)
npm install -g serve

# Start the server
serve -s . -p 3000

# Open http://localhost:3000 in your browser
```

## AI Features Configuration

The AI features are ready but require configuration on Vercel:

1. **Get Google AI API Key**
   - Go to https://makersuite.google.com/app/apikey
   - Create a new API key

2. **Deploy to Vercel**
   - Push your code to GitHub
   - Connect to Vercel
   - Add `API_KEY` environment variable
   - Deploy

3. **Test Features**
   - Add tasks to the app
   - Click "Get AI Suggestions" or "Generate Steps"
   - AI features will work once deployed

## File Structure
- `index.html` - Main React application
- `api/generate.mjs` - Vercel API endpoint for AI features
- `vercel.json` - Vercel configuration
- `VERCEL_SETUP.md` - Setup instructions

## Development Notes
- No build process required - pure HTML/JavaScript
- React loads from CDN via Babel Standalone
- API calls go through Vercel endpoint for security
- Design is preserved exactly as-is