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
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-zinc-900">Join pilot customers</h3>
      <p className="mt-1 text-sm text-zinc-600">
        We’re onboarding 10 indie SaaS teams for the first paid cohort.
      </p>

      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
        />

        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company (optional)"
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
        />

        <textarea
          value={pain}
          onChange={(e) => setPain(e.target.value)}
          placeholder="What support pain should we fix first?"
          rows={3}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
        />

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Saving..." : "Join paid pilot"}
        </button>

        {status === "ok" && (
          <p className="text-sm text-emerald-700">Got it. We’ll reach out with pilot setup steps.</p>
        )}
        {status === "error" && (
          <p className="text-sm text-rose-700">Couldn’t submit. Try again in a moment.</p>
        )}
      </form>
    </section>
  );
}
