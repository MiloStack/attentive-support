import { NextResponse } from "next/server";
import { triageTicket } from "@/lib/triage";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = triageTicket({
      message: String(body?.message ?? ""),
      customerName: body?.customerName ? String(body.customerName) : undefined,
      plan: body?.plan,
    });

    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
