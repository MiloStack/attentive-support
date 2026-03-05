import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  source?: string;
  pain?: string;
};

type LeadRecord = {
  id: string;
  name: string;
  email: string;
  company: string;
  source: string;
  pain: string;
  urgencyScore: number;
  createdAt: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function scoreUrgency(pain: string) {
  const text = pain.toLowerCase();
  let score = 2;

  const urgentSignals = [
    "down",
    "outage",
    "billing",
    "charge",
    "refund",
    "cancel",
    "churn",
    "login",
    "locked out",
    "security",
    "data loss",
  ];

  const mediumSignals = ["slow", "backlog", "miss", "sla", "angry", "escalation", "late"];

  if (urgentSignals.some((keyword) => text.includes(keyword))) {
    score += 2;
  }

  if (mediumSignals.some((keyword) => text.includes(keyword))) {
    score += 1;
  }

  return Math.min(5, Math.max(1, score));
}

async function sendDiscordLeadAlert(lead: LeadRecord) {
  const webhookUrl = process.env.DISCORD_LEAD_ALERT_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    const reason = "discord-webhook-missing";
    console.info(
      "DISCORD_LEAD_ALERT_FALLBACK",
      JSON.stringify({ reason, leadId: lead.id, email: lead.email }),
    );

    return {
      mode: "fallback",
      reason,
    } as const;
  }

  const content = [
    "🚨 **New pilot lead**",
    `• Name: ${lead.name || "(not provided)"}`,
    `• Email: ${lead.email}`,
    `• Company: ${lead.company || "(not provided)"}`,
    `• Source: ${lead.source || "unknown"}`,
    `• Urgency score: ${lead.urgencyScore}/5`,
    lead.pain ? `• Pain: ${lead.pain}` : "• Pain: (not provided)",
    `• Lead ID: ${lead.id}`,
  ].join("\n");

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `Discord webhook returned ${response.status}`);
    }

    console.info(
      "DISCORD_LEAD_ALERT_SENT",
      JSON.stringify({ leadId: lead.id, email: lead.email, urgencyScore: lead.urgencyScore }),
    );

    return {
      mode: "discord",
    } as const;
  } catch (error) {
    const reason = error instanceof Error ? error.message : "discord-alert-unknown-error";

    console.info(
      "DISCORD_LEAD_ALERT_FALLBACK",
      JSON.stringify({ reason, leadId: lead.id, email: lead.email }),
    );

    return {
      mode: "fallback",
      reason,
    } as const;
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LeadPayload;
    const email = String(body.email ?? "").trim().toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    }

    const lead: LeadRecord = {
      id: randomUUID(),
      name: String(body.name ?? "").trim(),
      email,
      company: String(body.company ?? "").trim(),
      source: String(body.source ?? "").trim(),
      pain: String(body.pain ?? "").trim(),
      urgencyScore: scoreUrgency(String(body.pain ?? "").trim()),
      createdAt: new Date().toISOString(),
    };

    const blob = await put(`leads/${lead.id}.json`, JSON.stringify(lead), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });

    const dataDir = path.join(os.tmpdir(), "attentive-support");
    const filePath = path.join(dataDir, "leads.ndjson");
    await mkdir(dataDir, { recursive: true });
    await appendFile(filePath, `${JSON.stringify({ ...lead, blobUrl: blob.url })}\n`, "utf8");

    console.info("NEW_LEAD", JSON.stringify({ ...lead, blobUrl: blob.url }));

    const alertResult = await sendDiscordLeadAlert(lead);

    return NextResponse.json(
      {
        ok: true,
        urgencyScore: lead.urgencyScore,
        alertMode: alertResult.mode,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ error: "Could not save lead." }, { status: 500 });
  }
}
