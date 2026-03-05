"use client";

import { useMemo, useState } from "react";

type Plan = "free" | "starter" | "pro" | "enterprise";

type BatchResultRow = {
  id: string;
  customerName: string;
  plan: Plan;
  message: string;
  triage: {
    category: string;
    priority: string;
    confidence: number;
    intent: string;
    draftReply: string;
    slaTargetHours: number;
    escalateTo: string;
    escalationReason: string;
  };
};

type ParsedTicket = {
  id: string;
  customerName: string;
  plan: Plan;
  message: string;
};

const starterInput = `Northline|starter|We were charged twice for invoice 9421 and need a refund today.
Framebase|enterprise|Our owner is locked out after 2FA reset and onboarding is blocked.
Portico|pro|How do I export a monthly usage report for finance?`;

const validPlans = new Set(["free", "starter", "pro", "enterprise"]);

function normalizePlan(value: string): Plan {
  const normalized = value.trim().toLowerCase();
  return validPlans.has(normalized) ? (normalized as Plan) : "free";
}

function splitTicketLine(line: string): [string, string, string] {
  if (line.includes("|")) {
    const [customer = "", plan = "free", ...messageParts] = line.split("|");
    return [customer, plan, messageParts.join("|")];
  }

  const [customer = "", plan = "free", ...messageParts] = line.split(",");
  return [customer, plan, messageParts.join(",")];
}

function parseTickets(raw: string): ParsedTicket[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [customer, plan, message] = splitTicketLine(line);
      return {
        id: `ticket-${index + 1}`,
        customerName: customer.trim() || `Customer ${index + 1}`,
        plan: normalizePlan(plan),
        message: message.trim(),
      };
    })
    .filter((ticket) => ticket.message.length > 0);
}

function escapeCsv(value: string | number): string {
  const text = String(value ?? "");
  if (!/[",\n]/.test(text)) {
    return text;
  }

  return `"${text.replaceAll('"', '""')}"`;
}

export function OperatorTriageConsole() {
  const [input, setInput] = useState(starterInput);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<BatchResultRow[]>([]);

  const parsedPreview = useMemo(() => parseTickets(input), [input]);

  async function runBatchTriage() {
    const tickets = parseTickets(input);

    if (!tickets.length) {
      setError("Add at least one ticket line before running triage.");
      setRows([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/triage/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tickets }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error ?? "Batch triage failed.");
      }

      setRows(data.results as BatchResultRow[]);
    } catch (err) {
      setRows([]);
      setError(err instanceof Error ? err.message : "Batch triage failed.");
    } finally {
      setLoading(false);
    }
  }

  function exportCsv() {
    if (!rows.length) {
      return;
    }

    const headers = [
      "id",
      "customerName",
      "plan",
      "category",
      "priority",
      "escalateTo",
      "slaTargetHours",
      "confidence",
      "escalationReason",
      "intent",
      "message",
      "draftReply",
    ];

    const csv = [
      headers.join(","),
      ...rows.map((row) =>
        [
          row.id,
          row.customerName,
          row.plan,
          row.triage.category,
          row.triage.priority,
          row.triage.escalateTo,
          row.triage.slaTargetHours,
          `${Math.round(row.triage.confidence * 100)}%`,
          row.triage.escalationReason,
          row.triage.intent,
          row.message,
          row.triage.draftReply,
        ]
          .map((value) => escapeCsv(value))
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `attentive-triage-export-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl shadow-sky-900/20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl text-white">
            Operator triage console
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Paste one ticket per line in <span className="font-semibold">customer|plan|message</span> format.
          </p>
        </div>
        <span className="rounded-full border border-sky-300/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-200">
          Founder mode
        </span>
      </div>

      <label className="mt-4 block space-y-1 text-sm text-slate-200" htmlFor="batch-input">
        <span>Ticket batch</span>
        <textarea
          id="batch-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          className="w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        />
      </label>

      <p className="mt-2 text-xs text-slate-400">
        Parsed tickets: <span className="font-semibold text-slate-200">{parsedPreview.length}</span>
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={runBatchTriage}
          disabled={loading}
          className="min-h-11 cursor-pointer rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Running triage..." : "Run batch triage"}
        </button>

        <button
          onClick={exportCsv}
          disabled={!rows.length}
          className="min-h-11 cursor-pointer rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Export CSV
        </button>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-300/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-100">
          {error}
        </div>
      )}

      {!!rows.length && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left text-sm text-slate-200">
            <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-300">
              <tr>
                <th className="px-3 py-2">Customer</th>
                <th className="px-3 py-2">Plan</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Priority</th>
                <th className="px-3 py-2">Escalation</th>
                <th className="px-3 py-2">SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="px-3 py-2 font-medium text-white">{row.customerName}</td>
                  <td className="px-3 py-2">{row.plan}</td>
                  <td className="px-3 py-2">{row.triage.category}</td>
                  <td className="px-3 py-2 font-semibold uppercase text-amber-200">
                    {row.triage.priority}
                  </td>
                  <td className="px-3 py-2">
                    <div className="font-semibold text-sky-200">{row.triage.escalateTo}</div>
                    <div className="text-xs text-slate-400">{row.triage.escalationReason}</div>
                  </td>
                  <td className="px-3 py-2">{row.triage.slaTargetHours}h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
