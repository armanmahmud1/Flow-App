# Vercel Environment Setup for Flow App AI Features

## Required Environment Variables

Add these environment variables to your Vercel project settings:

### Required Variables
- `API_KEY`: Your Google Gemini AI API key (obtain from https://makersuite.google.com/app/apikey)
- `API_MODEL_VERSION`: Gemini model version (default: "gemini-2.5-flash")
- `API_TIMEOUT`: Request timeout in milliseconds (default: 30000)
- `MAX_PAYLOAD_SIZE`: Maximum payload size in bytes (default: 50000)
- `ALLOWED_ORIGIN`: Allowed CORS origin (default: "*")
- `LOG_REQUESTS`: Enable request logging (true/false, default: "false")

### Optional Variables
- `ALLOWED_ORIGIN`: Specific origin for CORS (e.g., "https://yourdomain.com")

## Setup Instructions

1. **Get Google AI API Key**
   - Go to https://makersuite.google.com/app/apikey
   - Create a new API key
   - Copy the key

2. **Configure Vercel Environment**
   - Open your Vercel dashboard
   - Select your Flow App project
   - Go to Settings > Environment Variables
   - Add each variable with its value
   - Deploy your project

3. **Test AI Features**
   - Open the Flow App
   - Add some tasks
   - Click "Get AI Suggestions" or "Generate Steps"
   - AI features should now work

## API Endpoint

- **URL**: `/api/generate`
- **Method**: POST
- **Headers**: `Content-Type: application/json`
- **Body**: 
  ```json
  {
    "contents": [{"parts": [{"text": "Your prompt here"}]}],
    "systemInstruction": {"parts": [{"text": "System prompt here"}]}
  }
  ```

## Error Handling

The API provides detailed error messages:
- 400: Invalid request body
- 413: Payload too large
- 429: Rate limit exceeded
- 500: AI service error
- 503: Network error
- 504: Request timeout

## Security Features

- API keys stored securely in Vercel environment
- Input validation and sanitization
- Request size limits
- CORS protection
- Structured error handling
- Request timeout protection

## Monitoring

Set `LOG_REQUESTS=true` to enable request logging for monitoring and debugging.