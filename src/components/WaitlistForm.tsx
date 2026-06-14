"use client";

import { useState } from "react";
import type { Locale, Translation } from "@/lib/i18n";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistForm({
  t,
  locale,
}: {
  t: Translation["waitlist"];
  locale: Locale;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus("error");
      setErrorMsg(t.errorEmail);
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, locale }),
      });

      if (res.ok) {
        setStatus("success");
        return;
      }

      const data = await res.json().catch(() => ({}));
      setStatus("error");
      if (data?.error === "duplicate") {
        setErrorMsg(t.errorDuplicate);
      } else if (data?.error === "invalid_email") {
        setErrorMsg(t.errorEmail);
      } else {
        setErrorMsg(t.errorGeneric);
      }
    } catch {
      setStatus("error");
      setErrorMsg(t.errorGeneric);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-brand-500/30 bg-brand-500/10 p-8 text-center animate-fade-up">
        <div className="mb-3 text-4xl">🎉</div>
        <h3 className="mb-2 text-2xl font-bold text-white">{t.successTitle}</h3>
        <p className="text-brand-100/80">{t.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-brand-100/80">
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-brand-100/80">
            {t.company}
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={t.companyPlaceholder}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-brand-100/80">
          {t.email}
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
        />
      </div>

      {status === "error" && errorMsg && (
        <p className="text-sm text-red-400">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:from-brand-400 hover:to-accent-400 hover:shadow-brand-500/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? t.submitting : t.submit}
      </button>

      <p className="text-center text-xs text-white/40">{t.privacy}</p>
    </form>
  );
}
