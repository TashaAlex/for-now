import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const fallback = {
  finalBucket: "do_now",
  reason:
    "The main problem is overload, so the best move is to narrow the field and take one honest step.",
  nextMove: "Choose one contained action for today and stop reopening the whole pile.",
  timeTag: "30 min"
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(fallback);
  }

  const client = new OpenAI({ apiKey });

  const prompt = `You are the result engine for an app called "For Now".
Return only valid JSON with:
finalBucket, reason, nextMove, timeTag.

Allowed final buckets:
do_now
delay
needs_deeper_thought
let_go

Allowed time tags:
5 min
15 min
30 min
60+ min

User state:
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