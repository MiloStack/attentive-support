"use client";

import { FormEvent, useState } from "react";

type SubmitStatus = "idle" | "saving" | "ok" | "error";

type ConfirmationMode = "email" | "fallback" | null;

export function OnboardingIntake() {
  const [email, setEmail] = useState("");
  const [contactName, setContactName] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [supportChannel, setSupportChannel] = useState("");
  const [goals, setGoals] = useState("");

  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [confirmationMode, setConfirmationMode] = useState<ConfirmationMode>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("saving");
    setConfirmationMode(null);

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          contactName,
          company,
          teamSize,
          supportChannel,
          goals,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      const payload = (await response.json()) as { confirmationMode?: "email" | "fallback" };

      setStatus("ok");
      setConfirmationMode(payload.confirmationMode ?? "fallback");
      setGoals("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-6 shadow-xl shadow-emerald-900/20">
      <h2 className="font-[family-name:var(--font-outfit)] text-3xl text-white">Pilot onboarding intake</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-300">
        Finished checkout? Share your support setup so we can ship your implementation checklist.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <label htmlFor="onboarding-email" className="block space-y-1 text-sm text-slate-200 md:col-span-1">
          <span>Work email</span>
          <input
            id="onboarding-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          />
        </label>

        <label htmlFor="onboarding-name" className="block space-y-1 text-sm text-slate-200 md:col-span-1">
          <span>Primary contact</span>
          <input
            id="onboarding-name"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          />
        </label>

        <label htmlFor="onboarding-company" className="block space-y-1 text-sm text-slate-200 md:col-span-1">
          <span>Company</span>
          <input
            id="onboarding-company"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          />
        </label>

        <label htmlFor="onboarding-team-size" className="block space-y-1 text-sm text-slate-200 md:col-span-1">
          <span>Support team size</span>
          <input
            id="onboarding-team-size"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            placeholder="e.g. 2 agents + founder"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          />
        </label>

        <label htmlFor="onboarding-channel" className="block space-y-1 text-sm text-slate-200 md:col-span-2">
          <span>Current support channels</span>
          <input
            id="onboarding-channel"
            value={supportChannel}
            onChange={(e) => setSupportChannel(e.target.value)}
            placeholder="Gmail, Intercom, Discord, in-app chat..."
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          />
        </label>

        <label htmlFor="onboarding-goals" className="block space-y-1 text-sm text-slate-200 md:col-span-2">
          <span>Top onboarding goals</span>
          <textarea
            id="onboarding-goals"
            rows={4}
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="What outcomes do you want in the first 30 days?"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
          />
        </label>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={status === "saving"}
            className="min-h-11 w-full rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
          >
            {status === "saving" ? "Submitting..." : "Submit onboarding intake"}
          </button>
        </div>
      </form>

      {status === "ok" && confirmationMode === "email" && (
        <p className="mt-4 text-sm text-emerald-300">
          Intake received. Confirmation email sent — we’ll follow up with kickoff details within 1 business day.
        </p>
      )}

      {status === "ok" && confirmationMode === "fallback" && (
        <p className="mt-4 text-sm text-emerald-300">
          Intake received. We logged your confirmation event and will follow up manually within 1 business day.
        </p>
      )}

      {status === "error" && (
        <p className="mt-4 text-sm text-rose-300">Couldn’t submit onboarding intake. Please retry in a moment.</p>
      )}
    </section>
  );
}
