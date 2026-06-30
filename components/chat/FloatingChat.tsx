"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

import { siteConfig, uiText } from "@/content/site";
import type { Locale } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";

type ChatLink = {
  label: string;
  href: string;
};

type Message = {
  role: "assistant" | "user";
  content: string;
  links?: ChatLink[];
};

export function FloatingChat({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: siteConfig.chatEnabled ? t(uiText.chat.initial, locale) : t(uiText.chat.unavailable, locale)
    }
  ]);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ block: "end" });
  }, [messages, loading, open]);

  const sendMessage = async (message: string, form?: HTMLFormElement | null) => {
    if (!siteConfig.chatEnabled || loading) {
      return;
    }

    const cleaned = message.trim();
    if (!cleaned) {
      return;
    }

    const history = messages.slice(-8).map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, { role: "user", content: cleaned }]);
    form?.reset();
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: cleaned, locale, history })
    }).catch(() => null);

    if (!response?.ok) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: locale === "zh" ? "暂时无法连接聊天服务。请稍后再试。" : "I could not reach the chat service right now. Please try again soon."
        }
      ]);
    } else {
      const data = (await response.json()) as { answer?: string; links?: ChatLink[] };
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.answer ?? "",
          links: data.links?.filter((item) => item.href && item.label).slice(0, 3)
        }
      ]);
    }

    setLoading(false);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    await sendMessage(String(formData.get("message") ?? ""), event.currentTarget);
  };

  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) {
      return;
    }

    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };

  const suggestedQuestions = uiText.chat.suggestions.map((question) => t(question, locale));

  return (
    <>
      <button
        aria-label={t(uiText.chat.buttonLabel, locale)}
        className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-lg border border-[var(--border)] bg-[var(--foreground)] text-[var(--background)] shadow-2xl transition hover:-translate-y-1"
        onClick={() => setOpen(true)}
        type="button"
      >
        <Bot aria-hidden size={22} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.aside
            aria-label={t(uiText.chat.title, locale)}
            className="fixed bottom-20 right-5 z-40 flex h-[min(620px,calc(100vh-110px))] w-[min(440px,calc(100vw-28px))] flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel-strong)] shadow-2xl backdrop-blur-2xl"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--panel-soft)_72%,transparent)] px-4 py-3">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold">
                  <Sparkles aria-hidden size={16} />
                  {t(uiText.chat.title, locale)}
                </p>
                <p className="text-xs text-[var(--muted)]">{t(uiText.chat.subtitle, locale)}</p>
              </div>
              <button className="icon-button h-9 w-9" onClick={() => setOpen(false)} type="button" aria-label={locale === "zh" ? "关闭助手" : "Close chat"}>
                <X aria-hidden size={18} />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.length === 1 ? (
                <div className="grid gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-left text-xs leading-5 text-[var(--muted-strong)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                      disabled={!siteConfig.chatEnabled || loading}
                      key={question}
                      onClick={() => sendMessage(question)}
                      type="button"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              ) : null}
              {messages.map((message, index) => (
                <div className={message.role === "user" ? "flex justify-end" : "flex justify-start"} key={`${message.role}-${index}`}>
                  <div
                    className={
                      message.role === "user"
                        ? "max-w-[84%] rounded-lg bg-[var(--foreground)] px-3 py-2 text-sm leading-6 text-[var(--background)]"
                        : "max-w-[88%] rounded-lg border border-[var(--border)] bg-[var(--paper)] px-3 py-2 text-sm leading-6 text-[var(--muted-strong)]"
                    }
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                    {message.role === "assistant" && message.links?.length ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.links.map((item) => (
                          <Link
                            className="focus-ring rounded-md border border-[var(--border-strong)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--foreground)] transition hover:border-[var(--accent)]"
                            href={localizedPath(locale, item.href)}
                            key={`${item.href}-${item.label}`}
                            onClick={() => setOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
              {loading ? (
                <p className="inline-flex items-center gap-2 text-sm text-[var(--muted)]">
                  <Loader2 aria-hidden className="animate-spin" size={15} />
                  {locale === "zh" ? "正在查找本地内容" : "Reading local content"}
                </p>
              ) : null}
              <div ref={scrollRef} />
            </div>
            <form className="flex gap-2 border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--panel-soft)_72%,transparent)] p-3" onSubmit={submit}>
              <textarea
                className="max-h-28 min-h-11 min-w-0 flex-1 resize-none rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm leading-6 outline-none focus:border-[var(--accent)]"
                disabled={!siteConfig.chatEnabled}
                name="message"
                onKeyDown={submitOnEnter}
                placeholder={t(uiText.chat.placeholder, locale)}
                ref={inputRef}
                rows={1}
              />
              <button className="icon-button" disabled={loading || !siteConfig.chatEnabled} type="submit" aria-label={t(uiText.chat.send, locale)}>
                <Send aria-hidden size={17} />
              </button>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
