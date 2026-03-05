import Link from "next/link";
import { OnboardingIntake } from "@/components/onboarding-intake";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100 md:px-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div>
          <Link
            href="/"
            className="text-sm text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-sky-200"
          >
            ← Back to pilot landing page
          </Link>
        </div>

        <OnboardingIntake />
      </div>
    </main>
  );
}
