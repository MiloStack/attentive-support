import { DemoTriage } from "@/components/demo-triage";
import { LeadCapture } from "@/components/lead-capture";

const painPoints = [
  "Solo founders miss chats while coding or sleeping.",
  "Intercom/Zendesk pricing gets painful before product-market fit.",
  "Generic bots deflect, but don’t resolve account-specific issues.",
];

const wedge = [
  "Autonomous ticket triage with explicit SLA targets",
  "Context-aware draft replies that sound human, not robotic",
  "Escalation rules for high-risk billing + account lockout issues",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-12 md:px-10">
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Attentive Support
          </p>

          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            A support teammate for indie SaaS that responds like your best hire.
          </h1>

          <p className="mt-4 max-w-2xl text-zinc-600 md:text-lg">
            We’re building the first support agent that owns triage, reply quality,
            and follow-up cadence — so founders stop losing customers to slow or
            inconsistent support.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {painPoints.map((point) => (
              <div
                key={point}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-700"
              >
                {point}
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <DemoTriage />
          <LeadCapture />
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {wedge.map((item) => (
            <div key={item} className="rounded-xl border border-zinc-200 bg-white p-4">
              <p className="text-sm font-medium text-zinc-800">{item}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
