import { NextResponse } from "next/server";
import { triageTicket } from "@/lib/triage";

type BatchTicket = {
  id?: string;
  message?: string;
  customerName?: string;
  plan?: "free" | "starter" | "pro" | "enterprise";
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const tickets = Array.isArray(body?.tickets) ? (body.tickets as BatchTicket[]) : [];

    if (!tickets.length) {
      return NextResponse.json(
        { error: "tickets must be a non-empty array." },
        { status: 400 }
      );
    }

    const results = tickets.map((ticket, index) => ({
      id: ticket.id ?? `ticket-${index + 1}`,
      customerName: ticket.customerName ?? "",
      plan: ticket.plan ?? "free",
      message: String(ticket.message ?? ""),
      triage: triageTicket({
        message: String(ticket.message ?? ""),
        customerName: ticket.customerName ? String(ticket.customerName) : undefined,
        plan: ticket.plan,
      }),
    }));

    return NextResponse.json(
      {
        count: results.length,
        results,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
