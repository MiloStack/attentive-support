"use client";

import { useState } from "react";

type TriageResult = {
  category: string;
  priority: string;
  confidence: number;
  intent: string;
  suggestedActions: string[];
  draftReply: string;
  slaTargetHours: number;
  escalateTo?: string;
  escalationReason?: string;
};

const sampleTicket = `Hi team, we just got charged twice on invoice #9421 and our account owner can’t log in anymore. This is blocking onboarding today.`;

export function DemoTriage() {
  const [customerName, setCustomerName] = useState("Alex");
  const [plan, setPlan] = useState<"free" | "starter" | "pro" | "enterprise">(
    "starter"
  );
  const [message, setMessage] = useState(sampleTicket);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResult | null>(null);

  async function runTriage() {
    setLoading(true);
    try {
      const res = await fetch("/api/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName, plan, message }),
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-sky-900/20 backdrop-blur md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-[family-name:var(--font-outfit)] text-2xl text-white">Live triage demo</h3>
          <p className="mt-1 text-sm text-slate-300">
            Drop in a real ticket. Attentive sets urgency, SLA, and a reply draft in one pass.
          </p>
        </div>
        <span className="rounded-full border border-sky-300/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-200">
          Real API output
        </span>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-sm text-slate-200" htmlFor="customer-name">
          <span>Customer name</span>
          <input
            id="customer-name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer name"
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          />
        </label>

        <label className="space-y-1 text-sm text-slate-200" htmlFor="customer-plan">
          <span>Plan</span>
          <select
            id="customer-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value as typeof plan)}
            className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <option value="free" className="bg-slate-900 text-white">Free</option>
            <option value="starter" className="bg-slate-900 text-white">Starter</option>
            <option value="pro" className="bg-slate-900 text-white">Pro</option>
            <option value="enterprise" className="bg-slate-900 text-white">Enterprise</option>
          </select>
        </label>
      </div>

      <label className="mt-4 block space-y-1 text-sm text-slate-200" htmlFor="ticket-message">
        <span>Ticket message</span>
        <textarea
          id="ticket-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        />
      </label>

      <button
        onClick={runTriage}
        disabled={loading}
        className="mt-4 min-h-11 cursor-pointer rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-200"
      >
        {loading ? "Running triage..." : "Run triage"}
      </button>

      {result && (
        <div className="mt-6 space-y-4 rounded-xl border border-white/10 bg-slate-950/70 p-4 text-sm">
          <div className="grid gap-2 md:grid-cols-5">
            <Stat label="Category" value={result.category} />
            <Stat label="Priority" value={result.priority.toUpperCase()} />
            <Stat label="Escalate" value={(result.escalateTo ?? "support").toUpperCase()} />
            <Stat label="SLA" value={`${result.slaTargetHours}h`} />
            <Stat label="Confidence" value={`${Math.round(result.confidence * 100)}%`} />
          </div>

          <div>
            <p className="font-semibold text-slate-100">Intent</p>
            <p className="mt-1 text-slate-300">{result.intent}</p>
          </div>

          {result.escalationReason && (
            <div>
              <p className="font-semibold text-slate-100">Escalation reason</p>
              <p className="mt-1 text-slate-300">{result.escalationReason}</p>
            </div>
          )}

          <div>
            <p className="font-semibold text-slate-100">Suggested actions</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-300">
              {result.suggestedActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-100">Draft reply</p>
            <pre className="mt-1 whitespace-pre-wrap rounded-md border border-white/10 bg-slate-900 p-3 text-slate-200">
              {result.draftReply}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 font-semibold text-white">{value}</p>
    </div>
  );
}
