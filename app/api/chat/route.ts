import { NextResponse } from "next/server";

import { defaultLocale } from "@/content/site";
import type { Locale } from "@/content/types";
import type { ChatHistoryMessage } from "@/lib/chat";
import { answerQuestion, chatIsEnabled } from "@/lib/chat";
import { isLocale } from "@/lib/i18n";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 18;
const buckets = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "local";
}

function allowed(request: Request) {
  const now = Date.now();
  const key = clientKey(request);
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (bucket.count >= MAX_REQUESTS) {
    return false;
  }

  bucket.count += 1;
  return true;
}

export async function POST(request: Request) {
  if (!chatIsEnabled()) {
    return NextResponse.json({ error: "Chat is disabled." }, { status: 403 });
  }

  if (!allowed(request)) {
    return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 });
  }

  const body = (await request.json().catch(() => null)) as {
    message?: string;
    locale?: Locale;
    history?: ChatHistoryMessage[];
  } | null;

  const message = body?.message?.trim();
  const locale = isLocale(body?.locale) ? body.locale : defaultLocale;
  const history = Array.isArray(body?.history)
    ? body.history
        .filter((item): item is ChatHistoryMessage => item?.role === "assistant" || item?.role === "user")
        .map((item) => ({
          role: item.role,
          content: String(item.content ?? "").slice(0, 700)
        }))
        .filter((item) => item.content.trim())
        .slice(-8)
    : [];

  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  const result = await answerQuestion(message.slice(0, 800), locale, history);

  return NextResponse.json(result);
}
