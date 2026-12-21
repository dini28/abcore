import nodemailer from "nodemailer";
import type { ContactInput } from "@/lib/validations";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  to: string;
  from: string;
};

function required(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

/** Gmail app passwords are often copied with spaces; SMTP expects the 16 characters only. */
function smtpPassword(): string | undefined {
  const value = required("SMTP_PASS");
  return value?.replace(/\s+/g, "");
}

export function getSmtpConfig(): SmtpConfig | null {
  const host = required("SMTP_HOST") ?? "smtp.gmail.com";
  const user = required("SMTP_USER");
  const pass = smtpPassword();
  const to = required("CONTACT_TO_EMAIL");
  if (!user || !pass || !to) return null;

  const port = Number(required("SMTP_PORT") ?? "587");
  const secure = (required("SMTP_SECURE") ?? "false").toLowerCase() === "true";
  const from = required("CONTACT_FROM_EMAIL") ?? `AB core Website <${user}>`;

  return { host, port: Number.isFinite(port) ? port : 587, secure, user, pass, to, from };
}

export function enquiryHtml(d: ContactInput): string {
  return `
    <h2>New website enquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(d.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(d.email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(d.company)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(d.phone || "-")}</p>
    <p><strong>Service:</strong> ${escapeHtml(d.service)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(d.message).replace(/\n/g, "<br>")}</p>`;
}

export async function sendContactEmail(d: ContactInput, config: SmtpConfig): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
  });

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: d.email,
    subject: `New enquiry from ${d.name} (${d.company})`,
    html: enquiryHtml(d),
    text: [
      "New website enquiry",
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Company: ${d.company}`,
      `Phone: ${d.phone || "-"}`,
      `Service: ${d.service}`,
      "",
      d.message,
    ].join("\n"),
  });
}
