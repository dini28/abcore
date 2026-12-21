import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please enter a valid email address." },
      { status: 422 },
    );
  }

  // Honeypot: people never see this field. Pretend it worked so bots learn nothing.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const email = parsed.data.email;
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    if (process.env.NODE_ENV === "production") {
      console.error("Newsletter: RESEND_API_KEY / RESEND_AUDIENCE_ID not configured.");
      return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
    }
    console.info("[newsletter:dev] audience not configured; signup:", email);
    return NextResponse.json({ ok: true });
  }

  // Resend's Contacts API: the audience ID is passed as a segment ID.
  const res = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, unsubscribed: false, segments: [{ id: audienceId }] }),
  }).catch((e: unknown) => {
    console.error("Resend request failed", e);
    return null;
  });

  if (!res) {
    return NextResponse.json({ error: "We couldn't subscribe you. Please try again." }, { status: 502 });
  }
  if (!res.ok && res.status !== 409) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "We couldn't subscribe you. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
