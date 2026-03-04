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
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-zinc-900">Live triage demo</h3>
      <p className="mt-2 text-sm text-zinc-600">
        Paste any support ticket. Attentive classifies urgency, picks SLA, and drafts
        a human-quality response in one pass.
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer name"
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
        />
        <select
          value={plan}
          onChange={(e) => setPlan(e.target.value as typeof plan)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
        >
          <option value="free">Free</option>
          <option value="starter">Starter</option>
          <option value="pro">Pro</option>
          <option value="enterprise">Enterprise</option>
        </select>
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
        className="mt-3 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900"
      />

      <button
        onClick={runTriage}
        disabled={loading}
        className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Running..." : "Run triage"}
      </button>

      {result && (
        <div className="mt-6 space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm">
          <div className="grid gap-2 md:grid-cols-4">
            <Stat label="Category" value={result.category} />
            <Stat label="Priority" value={result.priority.toUpperCase()} />
            <Stat label="SLA" value={`${result.slaTargetHours}h`} />
            <Stat label="Confidence" value={`${Math.round(result.confidence * 100)}%`} />
          </div>

          <div>
            <p className="font-semibold text-zinc-900">Intent</p>
            <p className="mt-1 text-zinc-700">{result.intent}</p>
          </div>

          <div>
            <p className="font-semibold text-zinc-900">Suggested actions</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-zinc-700">
              {result.suggestedActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-zinc-900">Draft reply</p>
            <pre className="mt-1 whitespace-pre-wrap rounded-md bg-white p-3 text-zinc-700">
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
    <div className="rounded-lg border border-zinc-200 bg-white p-3">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{label}</p>
      <p className="mt-1 font-semibold text-zinc-900">{value}</p>
    </div>
  );
}
