"use client";

import { useState } from "react";
import { translations, type Locale } from "@/lib/i18n";
import Logo from "@/components/Logo";
import WaitlistForm from "@/components/WaitlistForm";

export default function LandingPage() {
  const [locale, setLocale] = useState<Locale>("pt");
  const t = translations[locale];

  return (
    <div className="min-h-screen">
      {/* ---------- Nav ---------- */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-900/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-white/70 transition hover:text-white">
              {t.nav.features}
            </a>
            <a href="#how" className="text-sm text-white/70 transition hover:text-white">
              {t.nav.how}
            </a>
            <a href="#faq" className="text-sm text-white/70 transition hover:text-white">
              {t.nav.faq}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle locale={locale} setLocale={setLocale} />
            <a
              href="#waitlist"
              className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              {t.nav.cta}
            </a>
          </div>
        </nav>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="glow relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center sm:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-200">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              {t.hero.badge}
            </span>
          </div>
          <h1 className="animate-fade-up mt-7 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
            {t.hero.title}
            <br />
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              {t.hero.titleAccent}
            </span>
          </h1>
          <p className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg text-white/70">
            {t.hero.subtitle}
          </p>
          <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#waitlist"
              className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:from-brand-400 hover:to-accent-400 sm:w-auto"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#features"
              className="w-full rounded-xl border border-white/15 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/5 sm:w-auto"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
          <p className="animate-fade-up mt-6 text-sm text-white/40">
            {t.hero.socialProof}
          </p>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.features.title}</h2>
          <p className="mt-4 text-white/60">{t.features.subtitle}</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-400/40 hover:bg-white/[0.06]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-2xl">
                {f.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
              <p className="text-sm leading-relaxed text-white/60">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="border-y border-white/5 bg-ink-800/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.how.title}</h2>
            <p className="mt-4 text-white/60">{t.how.subtitle}</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {t.how.steps.map((s) => (
              <div key={s.step} className="relative">
                <div className="mb-4 bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-5xl font-extrabold text-transparent">
                  {s.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{s.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Waitlist ---------- */}
      <section id="waitlist" className="mx-auto max-w-2xl px-5 py-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8 sm:p-10">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.waitlist.title}</h2>
            <p className="mt-4 text-white/60">{t.waitlist.subtitle}</p>
          </div>
          <WaitlistForm t={t.waitlist} locale={locale} />
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="border-t border-white/5 bg-ink-800/50">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <h2 className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl">
            {t.faq.title}
          </h2>
          <div className="space-y-4">
            {t.faq.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-5 transition open:border-brand-400/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-white">
                  {item.q}
                  <span className="ml-4 text-brand-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row">
          <div>
            <Logo />
            <p className="mt-2 text-sm text-white/40">{t.footer.tagline}</p>
          </div>
          <div className="text-center text-sm text-white/40 sm:text-right">
            <a
              href="mailto:diomanuel10@gmail.com"
              className="text-white/60 transition hover:text-white"
            >
              {t.footer.contact}: diomanuel10@gmail.com
            </a>
            <p className="mt-2">
              © {new Date().getFullYear()} FlowGenix. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LanguageToggle({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
}) {
  return (
    <div className="flex items-center rounded-lg border border-white/10 p-0.5 text-xs font-medium">
      {(["pt", "en"] as Locale[]).map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          className={`rounded-md px-2.5 py-1 uppercase transition ${
            locale === l ? "bg-white/15 text-white" : "text-white/50 hover:text-white"
          }`}
          aria-pressed={locale === l}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
