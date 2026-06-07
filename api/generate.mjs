// Vercel API handler for Gemini AI integration
// API key is secure in Vercel environment variables

export default async function handler(req, res) {
    // Set headers for CORS and security
    res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Content-Type', 'application/json');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        // Validate request body
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({ error: 'Invalid request body' });
        }

        // Check if API key is configured
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
            console.error('API_KEY not configured in Vercel environment');
            return res.status(500).json({ error: 'AI service not configured' });
        }

        // Validate required fields
        if (!req.body.contents || !Array.isArray(req.body.contents)) {
            return res.status(400).json({ error: 'Contents field is required and must be an array' });
        }

        // Validate payload size (prevent abuse)
        const payloadSize = JSON.stringify(req.body).length;
        const maxSize = process.env.MAX_PAYLOAD_SIZE || 50000; // 50KB default
        if (payloadSize > maxSize) {
            return res.status(413).json({ error: 'Payload too large' });
        }

        // Get model version from environment or use default
        const modelVersion = process.env.API_MODEL_VERSION || 'gemini-2.5-flash';
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelVersion}:generateContent?key=${apiKey}`;

        // Set timeout for API request
        const timeout = parseInt(process.env.API_TIMEOUT) || 30000; // 30 seconds default
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'User-Agent': 'Flow-App/1.0'
                },
                body: JSON.stringify(req.body),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // Handle non-successful responses
            if (!response.ok) {
                const errorData = await response.text();
                console.error('Gemini API error:', response.status, errorData);
                
                if (response.status === 401) {
                    return res.status(500).json({ error: 'AI service authentication failed' });
                } else if (response.status === 429) {
                    return res.status(429).json({ error: 'AI service rate limit exceeded' });
                } else if (response.status >= 500) {
                    return res.status(500).json({ error: 'AI service temporarily unavailable' });
                } else {
                    return res.status(response.status).json({ error: 'AI service request failed' });
                }
            }

            const data = await response.json();
            
            // Validate response structure
            if (!data.candidates || !Array.isArray(data.candidates) || data.candidates.length === 0) {
                console.error('Invalid response structure from Gemini API:', data);
                return res.status(500).json({ error: 'Invalid response from AI service' });
            }

            // Log successful request for monitoring (optional)
            if (process.env.LOG_REQUESTS === 'true') {
                console.log(`AI request processed successfully. Model: ${modelVersion}`);
            }

            return res.status(200).json(data);

        } catch (fetchError) {
            clearTimeout(timeoutId);
            
            if (fetchError.name === 'AbortError') {
                return res.status(504).json({ error: 'AI request timeout' });
            }
            
            console.error('Network error calling Gemini API:', fetchError);
            return res.status(503).json({ error: 'AI service network error' });
        }

    } catch (error) {
        console.error('Unexpected error in API handler:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}