export async function POST(req) {
  const { messages, system } = await req.json();

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: system }] },
        contents,
        generationConfig: { maxOutputTokens: 1000 },
      }),
    }
  );

  const data = await response.json();
  const text =
    data.candidates?.[0]?.content?.parts?.[0]?.text ??
    "J'ai planté. Mais c'est ta faute, t'aurais pas dû poser cette question.";

  return Response.json({ text });
}
