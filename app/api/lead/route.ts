import { NextResponse } from "next/server";

const TEXT_FIELDS = ["name", "business", "website", "email", "phone", "budget", "message"] as const;
const MAX_LENGTH = 2000;

type Lead = Record<(typeof TEXT_FIELDS)[number], string> & { services: string[] };

const clean = (value: unknown) => (typeof value === "string" ? value.trim().slice(0, MAX_LENGTH) : "");

const parseLead = (input: unknown): Lead | null => {
  if (typeof input !== "object" || input === null) return null;
  const record = input as Record<string, unknown>;
  const text = Object.fromEntries(TEXT_FIELDS.map((key) => [key, clean(record[key])])) as Omit<Lead, "services">;
  const services = Array.isArray(record.services) ? record.services.map(clean).filter(Boolean).slice(0, 10) : [];
  return text.name && text.email ? { ...text, services } : null;
};

export async function POST(request: Request) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ ok: false, reason: "not-configured" }, { status: 503 });

  const lead = parseLead(await request.json().catch(() => null));
  if (!lead) return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });

  const forwarded = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, source: "website-audit-request", receivedAt: new Date().toISOString() }),
  }).catch(() => null);

  if (!forwarded?.ok) return NextResponse.json({ ok: false, reason: "upstream" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
