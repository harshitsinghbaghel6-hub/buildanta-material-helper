// pages/api/suggest.js
//
// This route is the only place that talks to Groq. The API key never
// reaches the browser because this code only runs on the server (Vercel
// serverless function).

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { material } = req.body || {};

  // Guard against empty / whitespace-only input even though the client
  // already checks this — never trust the client alone.
  if (!material || !material.trim()) {
    return res.status(400).json({ error: "Please enter a material." });
  }

  if (!process.env.GROQ_API_KEY) {
    console.error("Missing GROQ_API_KEY environment variable");
    return res.status(500).json({
      error: "Server is not configured correctly. Please contact the site owner.",
    });
  }

  try {
    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `List 3 things a first-time homeowner should check before buying ${material.trim()}. Keep each point short (one sentence).`,
          },
        ],
        temperature: 0.6,
        max_tokens: 300,
      }),
    });

    if (!groqRes.ok) {
      // Log the real reason server-side, but never leak raw API errors
      // (or the key) to the client.
      const errBody = await groqRes.text();
      console.error("Groq API error:", groqRes.status, errBody);
      return res
        .status(502)
        .json({ error: "Couldn't get suggestions right now. Please try again." });
    }

    const data = await groqRes.json();
    const content = data?.choices?.[0]?.message?.content?.trim();

    if (!content) {
      return res.status(502).json({ error: "No suggestions came back. Please try again." });
    }

    return res.status(200).json({ result: content });
  } catch (err) {
    console.error("Unexpected error calling Groq:", err);
    return res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
}