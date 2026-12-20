import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/`);
  }
  return NextResponse.redirect(`${origin}/login?error=confirmation_failed`);
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { action, role, level, mode, question, answer } = body;

    if (
      !["question", "evaluate"].includes(action) ||
      typeof role !== "string" ||
      !role.trim() ||
      !["Fresher", "Experienced"].includes(level) ||
      !["HR", "Technical"].includes(mode)
    ) {
      return NextResponse.json(
        { error: "Please provide valid interview settings." },
        { status: 400 }
      );
    }

    if (action === "evaluate" &&
      (typeof question !== "string" ||
       typeof answer !== "string" ||
       !answer.trim() ||
       answer.length > 5000)
    ) {
      return NextResponse.json(
        { error: "Please enter a valid answer (maximum 5000 characters)." },
        { status: 400 }
      );
    }

    const instructions = `
You are a professional interview coach inside CareerPilot.
Interview mode: ${mode}
Candidate experience: ${level}
Target role: ${role}

If action is question:
Generate one realistic, useful ${mode} interview question for this role and experience level.
Do not give the answer. Keep it concise.

If action is evaluate:
Evaluate the candidate's answer honestly and constructively.
Return:
1. Score out of 10
2. What was good
3. What needs improvement
4. A stronger sample answer
5. One relevant follow-up question

Do not invent candidate experience or achievements.
Use clear, beginner-friendly English.
`;

    const input =
      action === "question"
        ? "Generate my next interview question."
        : `Interview question: ${question}\nCandidate answer: ${answer}`;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        instructions,
        input,
        max_output_tokens: 900,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI interview API error:", data?.error?.message || response.status);
      return NextResponse.json(
        { error: "AI service could not complete the request. Check API billing, model access, and server configuration." },
        { status: 502 }
      );
    }

    const feedback = (data.output || [])
      .filter((item: { type?: string }) => item.type === "message")
      .flatMap((item: { content?: Array<{ type?: string; text?: string }> }) =>
        item.content || []
      )
      .filter((part: { type?: string }) => part.type === "output_text")
      .map((part: { text?: string }) => part.text || "")
      .join("\n")
      .trim();

    if (!feedback) {
      return NextResponse.json(
        { error: "AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, feedback });
  } catch (error) {
    console.error("Interview API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
