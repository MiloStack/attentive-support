"use client";

import { FormEvent, useState } from "react";

export function LeadCapture() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [pain, setPain] = useState("");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, pain }),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setStatus("ok");
      setPain("");
    } catch {
      setStatus("error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-3xl border border-sky-300/20 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-6 shadow-xl shadow-sky-900/20">
      <h3 className="font-[family-name:var(--font-outfit)] text-2xl text-white">Join pilot customers</h3>
      <p className="mt-1 text-sm text-slate-300">
        Onboarding 10 indie SaaS teams for the first paid cohort.
      </p>

      <ul className="mt-4 space-y-2 text-sm text-slate-200">
        <li>• White-glove setup + integration help</li>
        <li>• Weekly product updates during pilot</li>
        <li>• Direct line for escalation feedback</li>
      </ul>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <label htmlFor="pilot-email" className="block space-y-1 text-sm text-slate-200">
          <span>Email</span>
          <input
            id="pilot-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          />
        </label>

        <label htmlFor="pilot-company" className="block space-y-1 text-sm text-slate-200">
          <span>Company</span>
          <input
            id="pilot-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company (optional)"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          />
        </label>

        <label htmlFor="pilot-pain" className="block space-y-1 text-sm text-slate-200">
          <span>Main support pain</span>
          <textarea
            id="pilot-pain"
            value={pain}
            onChange={(e) => setPain(e.target.value)}
            placeholder="What support pain should we fix first?"
            rows={3}
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          />
        </label>

        <button
          type="submit"
          disabled={saving}
          className="min-h-11 w-full cursor-pointer rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200"
        >
          {saving ? "Saving..." : "Reserve pilot seat"}
        </button>

        {status === "ok" && (
          <p className="text-sm text-emerald-300">
            Got it. We’ll reach out with pilot setup steps.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-rose-300">Couldn’t submit. Try again in a moment.</p>
        )}
      </form>
    </section>
  );
}
