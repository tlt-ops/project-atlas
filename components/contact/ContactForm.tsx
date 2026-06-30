"use client";

import { FormEvent, useState } from "react";

import { uiText } from "@/content/site";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";

export function ContactForm({ locale }: { locale: Locale }) {
  const [prepared, setPrepared] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPrepared(true);
  };

  return (
    <form className="story-card p-5" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">
          {t(uiText.contact.formName, locale)}
          <input className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-3 font-normal outline-none transition focus:border-[var(--accent)]" name="name" />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          {t(uiText.contact.formEmail, locale)}
          <input className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-3 font-normal outline-none transition focus:border-[var(--accent)]" name="email" type="email" />
        </label>
      </div>
      <label className="mt-4 grid gap-2 text-sm font-bold">
        {t(uiText.contact.formMessage, locale)}
        <textarea className="min-h-36 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-3 font-normal outline-none transition focus:border-[var(--accent)]" name="message" />
      </label>
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{t(uiText.contact.formNotice, locale)}</p>
      <button className="mt-5 rounded-lg bg-[var(--foreground)] px-5 py-3 text-sm font-bold text-[var(--background)]" type="submit">
        {t(uiText.contact.formSubmit, locale)}
      </button>
      {prepared ? (
        <p className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--panel-soft)] p-3 text-sm text-[var(--muted-strong)]">
          {locale === "zh" ? "留言已在本地准备好。接入真实后端前不会发送任何信息。" : "Message prepared locally. Nothing is sent until a real backend is connected."}
        </p>
      ) : null}
    </form>
  );
}
