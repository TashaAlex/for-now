import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const fallback = {
  pattern: "mental sprawl",
  firstRead:
    "This looks less like one problem and more like too many active tabs competing for the same attention.",
  challengePrompt: "What is actually first, not just loud?",
  bucketTendency: "needs_deeper_thought"
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(fallback);
  }

  const client = new OpenAI({ apiKey });

  const prompt = `You are the reasoning engine for an app called "For Now".
Return only valid JSON with:
pattern, firstRead, challengePrompt, bucketTendency.

Allowed patterns:
mental sprawl
fake urgency
day-pressure overload
avoidance disguised as planning
emotional pre-living
background admin drag
rumination with low return
value friction
body-state distortion
real complexity

Allowed bucket tendencies:
do_now
delay
needs_deeper_thought
let_go

User input:
${JSON.stringify(body, null, 2)}`;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    temperature: 0.7,
    response_format: { type: "json_object" },
    messages: [{ role: "user", content: prompt }]
  });

  const content = response.choices[0]?.message?.content || JSON.stringify(fallback);
  return NextResponse.json(JSON.parse(content));
}