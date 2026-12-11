import nodemailer from "nodemailer";
import type { ContactInput } from "./contact-schema";

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 200);

export async function sendEnquiry(data: ContactInput, meta: { ip: string; userAgent: string }) {
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = (process.env.SMTP_SECURE ?? (port === 465 ? "true" : "false")) === "true";

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure, // 465: implicit TLS
    requireTLS: !secure, // 587: STARTTLS is mandatory — never fall back to plaintext
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    tls: { minVersion: "TLSv1.2" },
  });

  const to = process.env.CONTACT_TO || process.env.SMTP_USER;
  const from = process.env.CONTACT_FROM || `EA-Folks Website <${process.env.SMTP_USER}>`;

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Organization", data.organization],
    ["Email", data.email],
    ["Industry", data.industry || "Not specified"],
    ["Area of interest", data.interest],
  ];

  const text = `New consultation enquiry from ea-folks.com\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nRequirements:\n${data.message}\n\n—\nSubmitted ${new Date().toISOString()} · IP ${meta.ip}`;

  const html = `<div style="font-family:Arial,sans-serif;color:#0f2440;max-width:640px">
  <h2 style="margin:0 0 16px;font-size:18px">New consultation enquiry — ea-folks.com</h2>
  <table cellpadding="6" style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#6f86a3;padding-right:16px">${esc(k)}</td><td>${esc(v)}</td></tr>`)
    .join("")}</table>
  <h3 style="margin:20px 0 8px;font-size:14px;color:#6f86a3">Requirements</h3>
  <p style="white-space:pre-wrap;font-size:14px;line-height:1.6">${esc(data.message)}</p>
  <p style="margin-top:24px;font-size:12px;color:#9fb1c7">Submitted ${new Date().toISOString()} · IP ${esc(meta.ip)} · ${esc(meta.userAgent.slice(0, 160))}</p>
</div>`;

  await transporter.sendMail({
    from,
    to,
    replyTo: { name: oneLine(data.name), address: data.email },
    subject: `Consultation enquiry: ${oneLine(data.organization)} — ${data.interest}`,
    text,
    html,
  });
}
