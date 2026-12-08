import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Simple best-effort rate limit (per server instance): 5 messages per 10 minutes per visitor.
const hits = new Map<string, { n: number; t: number }>();
const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ] as string,
  );

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now(),
    rec = hits.get(ip);
  if (rec && now - rec.t < 600_000) {
    if (rec.n >= 5)
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    rec.n++;
  } else hits.set(ip, { n: 1, t: now });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "bad_request", message: "Invalid request." },
      { status: 400 },
    );
  }

  if (typeof body.website === "string" && body.website)
    return NextResponse.json({ ok: true }); // honeypot: bots fill this in

  const name = String(body.name ?? "").trim(),
    email = String(body.email ?? "").trim(),
    service = String(body.service ?? "")
      .trim()
      .slice(0, 80),
    message = String(body.message ?? "").trim();
  if (!name || name.length > 80)
    return NextResponse.json(
      { error: "invalid", message: "Please enter your name." },
      { status: 400 },
    );
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120)
    return NextResponse.json(
      { error: "invalid", message: "Please enter a valid email address." },
      { status: 400 },
    );
  if (message.length < 10 || message.length > 2000)
    return NextResponse.json(
      {
        error: "invalid",
        message: "Your message should be between 10 and 2000 characters.",
      },
      { status: 400 },
    );

  const key = process.env.RESEND_API_KEY,
    to = process.env.CONTACT_TO;
  if (!key || !to)
    return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>New message from your portfolio</h2><p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Interested in:</b> ${esc(service || "Not specified")}</p><p style="white-space:pre-wrap;border-left:4px solid #2fc4ff;padding-left:12px">${esc(message)}</p></div>`;
  const text = `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nInterested in: ${service || "Not specified"}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New portfolio message from ${name}${service ? ` (${service})` : ""}`,
      html,
      text,
    }),
  });
  if (!res.ok)
    return NextResponse.json(
      {
        error: "send_failed",
        message:
          "Your message could not be sent right now. Please try again, or reach me on WhatsApp or email.",
      },
      { status: 502 },
    );
  return NextResponse.json({ ok: true });
}
