import Link from "next/link";
import { OperatorTriageConsole } from "@/components/operator-triage-console";

export default function OperatorPage() {
  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100 md:px-10">
      <main className="mx-auto w-full max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-sky-300">Attentive Support</p>
            <h1 className="mt-2 font-[family-name:var(--font-outfit)] text-3xl text-white">
              Founder operator workspace
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Run triage on batches of inbound tickets and export a queue-ready CSV.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to landing page
          </Link>
        </header>

        <OperatorTriageConsole />
      </main>
    </div>
  );
}
