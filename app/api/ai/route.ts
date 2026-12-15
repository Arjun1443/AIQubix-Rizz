import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  try {
    const { prompt, context } = await req.json();
    if (typeof prompt !== "string" || !prompt.trim()) return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
    const key = process.env.GROQ_API_KEY;
    if (!key) return NextResponse.json({ error: "AI is not configured yet. Add GROQ_API_KEY in Vercel project settings." }, { status: 503 });
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile", temperature: 0.3, max_tokens: 900, messages: [{ role: "system", content: "You are the AIQUBIX-RIZZ workflow design copilot. Turn automation requests into clear, concise node-by-node workflow plans. Mention triggers, actions, conditions, inputs, outputs and failure handling. Do not claim to execute workflows." }, { role: "user", content: `${context || ""}\n\nAutomation request: ${prompt}` }] })
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || "Groq request failed." }, { status: response.status });
    return NextResponse.json({ text: data.choices?.[0]?.message?.content || "No response returned." });
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}