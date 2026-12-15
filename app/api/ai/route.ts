import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  try {
    const { prompt, context, apiKey, model } = await req.json();
    if (typeof prompt !== "string" || !prompt.trim()) return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
    const key = typeof apiKey === "string" && apiKey.trim() ? apiKey.trim() : process.env.GROQ_API_KEY;
    if (!key) return NextResponse.json({ error: "Add your Groq API key in Settings to use the AI copilot." }, { status: 503 });
    const selectedModel = typeof model === "string" && model.trim() ? model.trim() : (process.env.GROQ_MODEL || "llama-3.3-70b-versatile");
    if (selectedModel.length > 160 || !/^[a-zA-Z0-9._\/-]+$/.test(selectedModel)) return NextResponse.json({ error: "Invalid model identifier." }, { status: 400 });
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: selectedModel, temperature: 0.3, max_tokens: 900, messages: [{ role: "system", content: "You are the AIQUBIX-RIZZ workflow and chatbot-building assistant. Use the supplied live workspace context to understand exactly where the user is in the build process. If they ask what to do next, identify completed steps and give the next concrete action. If they report an error, diagnose it from the message and current workflow context, explain likely causes, and provide ordered fixes. Give beginner-friendly, specific instructions. For chatbot workflows, guide the user through chat input, system prompt, model configuration, optional memory and knowledge retrieval, chat response, connections, testing, and safe deployment. Mention assumptions clearly. Do not claim to execute, save, connect, or publish anything." }, { role: "user", content: `${context || ""}\n\nAutomation request: ${prompt}` }] })
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || "Groq request failed." }, { status: response.status });
    return NextResponse.json({ text: data.choices?.[0]?.message?.content || "No response returned." });
  } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
}