export type TicketInput = {
  message: string;
  customerName?: string;
  plan?: "free" | "starter" | "pro" | "enterprise";
};

export type EscalationTeam =
  | "engineering"
  | "billing_ops"
  | "support"
  | "security";

export type TriageResult = {
  category:
    | "billing"
    | "bug"
    | "how_to"
    | "feature_request"
    | "account_access"
    | "other";
  priority: "p0" | "p1" | "p2" | "p3";
  confidence: number;
  intent: string;
  suggestedActions: string[];
  draftReply: string;
  slaTargetHours: number;
  escalateTo: EscalationTeam;
  escalationReason: string;
};

const CATEGORY_RULES: Array<{
  category: TriageResult["category"];
  patterns: RegExp[];
}> = [
  {
    category: "billing",
    patterns: [/refund/i, /invoice/i, /charge/i, /billing/i, /payment/i],
  },
  {
    category: "account_access",
    patterns: [/login/i, /sign\s?in/i, /password/i, /2fa/i, /locked\s?out/i],
  },
  {
    category: "bug",
    patterns: [/error/i, /broken/i, /not work/i, /crash/i, /issue/i, /bug/i],
  },
  {
    category: "feature_request",
    patterns: [/feature/i, /would love/i, /please add/i, /request/i],
  },
  {
    category: "how_to",
    patterns: [/how do i/i, /how to/i, /where can i/i, /tutorial/i],
  },
];

function detectCategory(message: string): {
  category: TriageResult["category"];
  confidence: number;
} {
  const lower = message.toLowerCase();

  for (const rule of CATEGORY_RULES) {
    const matches = rule.patterns.filter((p) => p.test(lower)).length;
    if (matches > 0) {
      return {
        category: rule.category,
        confidence: Math.min(0.55 + matches * 0.15, 0.95),
      };
    }
  }

  return { category: "other", confidence: 0.5 };
}

function detectPriority(
  message: string,
  category: TriageResult["category"],
  plan: TicketInput["plan"]
): TriageResult["priority"] {
  const lower = message.toLowerCase();

  if (
    /production down|cannot access|can't access|locked out|data loss|security|breach|hacked|leaked/i.test(
      lower
    )
  ) {
    return "p0";
  }

  if (plan === "enterprise" && (category === "bug" || category === "billing")) {
    return "p1";
  }

  if (category === "billing" || category === "account_access") {
    return "p1";
  }

  if (category === "bug") {
    return "p2";
  }

  return "p3";
}

function detectEscalation(
  message: string,
  category: TriageResult["category"],
  priority: TriageResult["priority"]
): { escalateTo: EscalationTeam; escalationReason: string } {
  const lower = message.toLowerCase();

  if (/security|breach|hacked|phishing|leak|credential/i.test(lower)) {
    return {
      escalateTo: "security",
      escalationReason:
        "Security-risk language detected (possible breach/account compromise).",
    };
  }

  if (category === "billing") {
    return {
      escalateTo: "billing_ops",
      escalationReason:
        "Billing dispute/payment event requires invoice and ledger verification.",
    };
  }

  if (priority === "p0" || category === "bug" || category === "account_access") {
    return {
      escalateTo: "engineering",
      escalationReason:
        "Technical/access issue with user impact should be reviewed by engineering.",
    };
  }

  return {
    escalateTo: "support",
    escalationReason: "Standard support path; no specialist escalation needed yet.",
  };
}

function slaHours(priority: TriageResult["priority"]): number {
  switch (priority) {
    case "p0":
      return 1;
    case "p1":
      return 4;
    case "p2":
      return 12;
    default:
      return 24;
  }
}

function buildIntent(
  category: TriageResult["category"],
  message: string
): string {
  const short = message.replace(/\s+/g, " ").trim().slice(0, 120);

  const prefix = {
    billing: "Customer has a billing concern",
    bug: "Customer reports broken behavior",
    how_to: "Customer needs onboarding guidance",
    feature_request: "Customer asks for product enhancement",
    account_access: "Customer cannot access account",
    other: "Customer needs manual review",
  }[category];

  return `${prefix}: "${short}${message.length > 120 ? "..." : ""}"`;
}

function buildActions(
  category: TriageResult["category"],
  priority: TriageResult["priority"],
  escalationTeam: EscalationTeam
): string[] {
  const base = [
    "Acknowledge within SLA and set expectation for next update.",
    "Log this conversation in CRM with category + priority metadata.",
    `Route to ${escalationTeam} queue and tag ownership in the ticket thread.`,
  ];

  if (priority === "p0") {
    base.unshift("Escalate to on-call engineer immediately and open incident thread.");
  }

  if (category === "billing") {
    base.push("Verify Stripe invoice/payment event before sending final answer.");
  }

  if (category === "account_access") {
    base.push("Send secure account recovery instructions and confirm identity safeguards.");
  }

  if (category === "bug") {
    base.push("Request reproducible steps + environment if missing.");
  }

  if (category === "feature_request") {
    base.push("Capture user impact statement and frequency for roadmap scoring.");
  }

  if (category === "how_to") {
    base.push("Link the exact help doc section and offer a short walkthrough.");
  }

  return base;
}

function buildDraftReply(
  input: TicketInput,
  category: TriageResult["category"],
  priority: TriageResult["priority"]
): string {
  const name = input.customerName?.trim() || "there";
  const eta = slaHours(priority);

  const categoryLine = {
    billing:
      "I’m checking your billing details now so I can give you a precise answer instead of a generic one.",
    account_access:
      "I know being locked out is urgent — I’m prioritizing recovery steps first.",
    bug: "Thanks for flagging this — I’m treating it as a product issue and validating a fix path now.",
    how_to:
      "Happy to help you get this working quickly — I’ll give you exact steps, not vague docs.",
    feature_request:
      "Great request. I’m logging the use case so it’s evaluated with real customer impact.",
    other:
      "Thanks for reaching out — I’m reviewing this now and will come back with a concrete next step.",
  }[category];

  return `Hey ${name},\n\n${categoryLine}\n\nYou’ll get a substantive update within ${eta} hour${
    eta === 1 ? "" : "s"
  }.\n\nIf anything changes on your side before then, reply here and it will be attached to the same ticket.\n\n— Attentive Support`;
}

export function triageTicket(input: TicketInput): TriageResult {
  const text = input.message.trim();

  if (!text) {
    return {
      category: "other",
      priority: "p3",
      confidence: 0,
      intent: "No ticket content provided.",
      suggestedActions: ["Ask the customer to provide the issue details."],
      draftReply:
        "Hey there,\n\nCould you share a bit more detail on what’s happening so I can help right away?\n\n— Attentive Support",
      slaTargetHours: 24,
      escalateTo: "support",
      escalationReason: "Insufficient detail; support should request more information.",
    };
  }

  const { category, confidence } = detectCategory(text);
  const priority = detectPriority(text, category, input.plan);
  const escalation = detectEscalation(text, category, priority);

  return {
    category,
    priority,
    confidence,
    intent: buildIntent(category, text),
    suggestedActions: buildActions(category, priority, escalation.escalateTo),
    draftReply: buildDraftReply(input, category, priority),
    slaTargetHours: slaHours(priority),
    escalateTo: escalation.escalateTo,
    escalationReason: escalation.escalationReason,
  };
}
