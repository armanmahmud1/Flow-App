// Local Development API Endpoint
// Run with: node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');

// Load .env.local
try {
    const envPath = path.join(__dirname, '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
        line = line.trim();
        if (line && !line.startsWith('#') && line.includes('=')) {
            const [key, ...vals] = line.split('=');
            const value = vals.join('=').replace(/^["']|["']$/g, '');
            if (!process.env[key]) {
                process.env[key] = value;
            }
        }
    });
    console.log('📄 Loaded .env.local');
} catch (e) {
    console.warn('⚠️  No .env.local found');
}


async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'OPTIONS') {
        return res.writeHead(200).end();
    }

    if (req.method !== 'POST') {
        return res.writeHead(405).end(JSON.stringify({ error: 'Method not allowed' }));
    }

    if (req.url !== '/api/generate') {
        return res.writeHead(404).end(JSON.stringify({ error: 'Not found' }));
    }

    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
        try {
            const apiKey = process.env.API_KEY;
            if (!apiKey || apiKey === 'your_google_ai_api_key_here') {
                console.error('API_KEY not configured');
                return res.writeHead(500).end(JSON.stringify({ error: 'AI service not configured - add API_KEY to .env.local' }));
            }

            let parsedBody;
            try {
                parsedBody = JSON.parse(body);
            } catch {
                return res.writeHead(400).end(JSON.stringify({ error: 'Invalid JSON' }));
            }

            if (!parsedBody.contents || !Array.isArray(parsedBody.contents)) {
                return res.writeHead(400).end(JSON.stringify({ error: 'Contents field is required' }));
            }

            const modelVersion = process.env.API_MODEL_VERSION || 'gemini-2.5-flash';
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelVersion}:generateContent?key=${apiKey}`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: body
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Gemini API error:', response.status, errorText);
                return res.writeHead(response.status).end(JSON.stringify({ error: 'AI service request failed' }));
            }

            const data = await response.json();
            return res.writeHead(200).end(JSON.stringify(data));

        } catch (error) {
            console.error('Error:', error);
            return res.writeHead(500).end(JSON.stringify({ error: 'Internal server error' }));
        }
    });
}

const server = http.createServer(handler);
const PORT = 3001;

server.listen(PORT, () => {
    console.log(`🚀 Flow App API running on http://localhost:${PORT}`);
    console.log(`📝 API endpoint: http://localhost:${PORT}/api/generate`);
    console.log(`✅ Ready for testing!`);
});