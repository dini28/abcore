import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 422 });
  }
  const d = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      console.error("Contact form: RESEND_API_KEY / CONTACT_TO_EMAIL not configured.");
      return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
    }
    console.info("[contact:dev] email not configured; submission:", d);
    return NextResponse.json({ ok: true });
  }

  const html = `
    <h2>New website enquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(d.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(d.company)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(d.phone || "-")}</p>
    <p><strong>Service:</strong> ${escapeHtml(d.service)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(d.message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: d.email, subject: `New enquiry from ${d.name} (${d.company})`, html }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return NextResponse.json({ error: "We couldn't send your message. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
