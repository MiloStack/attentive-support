import { mkdir, appendFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { NextResponse } from "next/server";

type LeadPayload = {
  email?: string;
  company?: string;
  pain?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LeadPayload;
    const email = String(body.email ?? "").trim().toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    }

    const company = String(body.company ?? "").trim();
    const pain = String(body.pain ?? "").trim();

    const dataDir = path.join(os.tmpdir(), "attentive-support");
    const filePath = path.join(dataDir, "leads.ndjson");

    await mkdir(dataDir, { recursive: true });
    await appendFile(
      filePath,
      `${JSON.stringify({
        email,
        company,
        pain,
        createdAt: new Date().toISOString(),
      })}\n`,
      "utf8"
    );

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Could not save lead." }, { status: 500 });
  }
}
