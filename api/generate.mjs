// This file stays on Vercel's server. Your API key is safe here.
export default async function handler(req, res) {
    const apiKey = process.env.API_KEY; // Pulled from Vercel Settings
    
    // Using the stable Gemini 2.5 Flash endpoint
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body) 
        });

        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: "AI Bridge Failed" });
    }
}