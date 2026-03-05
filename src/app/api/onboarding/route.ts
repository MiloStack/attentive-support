import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

type OnboardingPayload = {
  email?: string;
  company?: string;
  contactName?: string;
  teamSize?: string;
  supportChannel?: string;
  goals?: string;
};

type ConfirmationResult = {
  delivered: boolean;
  mode: "email" | "fallback";
  reason?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendConfirmationEmail(input: {
  email: string;
  contactName: string;
  company: string;
  onboardingId: string;
}) {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFromEmail = process.env.RESEND_FROM_EMAIL?.trim();

  if (!resendApiKey || !resendFromEmail) {
    const reason = "mail-transport-unavailable";
    console.info(
      "ONBOARDING_CONFIRMATION_FALLBACK",
      JSON.stringify({
        reason,
        onboardingId: input.onboardingId,
        email: input.email,
      }),
    );

    return {
      delivered: false,
      mode: "fallback",
      reason,
    } satisfies ConfirmationResult;
  }

  const subject = "Attentive Support onboarding received";
  const introName = input.contactName || "there";

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; line-height: 1.5; color: #0f172a;">
      <p>Hi ${introName},</p>
      <p>
        You’re in. We received your onboarding intake for <strong>${input.company}</strong>.
      </p>
      <p>
        Next step: we’ll review your goals and send your implementation kickoff checklist
        within 1 business day.
      </p>
      <p style="font-size: 12px; color: #475569;">
        Reference ID: ${input.onboardingId}
      </p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: resendFromEmail,
        to: [input.email],
        subject,
        html,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Resend returned ${response.status}`);
    }

    const data = (await response.json()) as { id?: string };

    console.info(
      "ONBOARDING_CONFIRMATION_SENT",
      JSON.stringify({
        provider: "resend",
        email: input.email,
        onboardingId: input.onboardingId,
        messageId: data.id ?? null,
      }),
    );

    return {
      delivered: true,
      mode: "email",
    } satisfies ConfirmationResult;
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown-mail-error";

    console.info(
      "ONBOARDING_CONFIRMATION_FALLBACK",
      JSON.stringify({
        reason,
        onboardingId: input.onboardingId,
        email: input.email,
      }),
    );

    return {
      delivered: false,
      mode: "fallback",
      reason,
    } satisfies ConfirmationResult;
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as OnboardingPayload;
    const email = String(body.email ?? "").trim().toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    }

    const company = String(body.company ?? "").trim();
    const contactName = String(body.contactName ?? "").trim();
    const teamSize = String(body.teamSize ?? "").trim();
    const supportChannel = String(body.supportChannel ?? "").trim();
    const goals = String(body.goals ?? "").trim();

    if (!company) {
      return NextResponse.json({ error: "Company is required." }, { status: 400 });
    }

    const onboarding = {
      id: randomUUID(),
      email,
      company,
      contactName,
      teamSize,
      supportChannel,
      goals,
      createdAt: new Date().toISOString(),
    };

    const blob = await put(`onboarding/${onboarding.id}.json`, JSON.stringify(onboarding), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });

    const dataDir = path.join(os.tmpdir(), "attentive-support");
    const filePath = path.join(dataDir, "onboarding.ndjson");
    await mkdir(dataDir, { recursive: true });
    await appendFile(filePath, `${JSON.stringify({ ...onboarding, blobUrl: blob.url })}\n`, "utf8");

    console.info("NEW_ONBOARDING", JSON.stringify({ ...onboarding, blobUrl: blob.url }));

    const confirmation = await sendConfirmationEmail({
      email,
      company,
      contactName,
      onboardingId: onboarding.id,
    });

    return NextResponse.json(
      {
        ok: true,
        onboardingId: onboarding.id,
        confirmationMode: confirmation.mode,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ error: "Could not submit onboarding intake." }, { status: 500 });
  }
}
