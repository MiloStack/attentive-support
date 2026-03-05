"use client";

import { FormEvent, useState } from "react";

export function LeadCapture() {
  const pilotPaymentUrl = process.env.NEXT_PUBLIC_PILOT_PAYMENT_URL?.trim();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [source, setSource] = useState("website");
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
        body: JSON.stringify({ name, email, company, source, pain }),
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
        10 paid pilot seats at $299/mo. Onboarding starts immediately.
      </p>

      <ul className="mt-4 space-y-2 text-sm text-slate-200">
        <li>• White-glove setup + integration help</li>
        <li>• Weekly product updates during pilot</li>
        <li>• Founder-response SLA playbook configured in week 1</li>
      </ul>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <label htmlFor="pilot-name" className="block space-y-1 text-sm text-slate-200">
          <span>Name</span>
          <input
            id="pilot-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          />
        </label>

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

        <label htmlFor="pilot-source" className="block space-y-1 text-sm text-slate-200">
          <span>How did you find us?</span>
          <select
            id="pilot-source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <option value="website">Website</option>
            <option value="email-outreach">Email outreach</option>
            <option value="x-twitter">X / Twitter</option>
            <option value="referral">Referral</option>
            <option value="other">Other</option>
          </select>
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
          {saving ? "Saving..." : "Apply for paid pilot"}
        </button>

        {pilotPaymentUrl ? (
          <>
            <a
              href={pilotPaymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
            >
              Pay $299 and start onboarding
            </a>
            <a
              href="/onboarding"
              className="flex min-h-11 w-full items-center justify-center rounded-lg border border-emerald-300/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-100 transition duration-200 hover:bg-emerald-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
            >
              Already paid? Complete onboarding intake
            </a>
          </>
        ) : (
          <p className="text-xs text-slate-400">
            Instant checkout link can be enabled with <code>NEXT_PUBLIC_PILOT_PAYMENT_URL</code>.
          </p>
        )}

        {status === "ok" && (
          <p className="text-sm text-emerald-300">
            Application received. Lead alert dispatched and onboarding + payment steps follow within 24 hours.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-rose-300">Couldn’t submit. Try again in a moment.</p>
        )}
      </form>
    </section>
  );
}
