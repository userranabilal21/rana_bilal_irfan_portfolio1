import { NextResponse } from "next/server";
import {
  chatbotTopics,
  fallbackAnswer,
  findChatAnswer,
} from "@/src/data/chatbotKnowledge";

/**
 * Ask Rana answers from the local knowledge base only.
 *
 * There is no external AI provider, no API key and no network request: the
 * same keyword matcher the floating widget uses runs here so older clients
 * that still post to this route get an answer instead of a 502.
 */

export const runtime = "nodejs";

type IncomingMessage = {
  role?: unknown;
  content?: unknown;
  text?: unknown;
};

function extractQuestion(body: unknown): string {
  if (!body || typeof body !== "object") return "";

  const payload = body as { question?: unknown; messages?: unknown };

  if (typeof payload.question === "string") {
    return payload.question.trim().slice(0, 500);
  }

  if (!Array.isArray(payload.messages)) return "";

  const messages = payload.messages as IncomingMessage[];

  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (!message || typeof message !== "object") continue;
    if (message.role !== "user") continue;

    const text =
      typeof message.content === "string"
        ? message.content
        : typeof message.text === "string"
          ? message.text
          : "";

    if (text.trim()) return text.trim().slice(0, 500);
  }

  return "";
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    transport: "local",
    topics: chatbotTopics.map(({ id, title }) => ({ id, title })),
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const question = extractQuestion(body);

  if (!question) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message." },
      { status: 400 },
    );
  }

  const result = findChatAnswer(question);

  return NextResponse.json({
    ok: true,
    transport: "local",
    topicId: result?.topicId ?? null,
    reply: result?.answer ?? fallbackAnswer,
  });
}
