import "server-only";

/**
 * Transactional email through the SendGrid v3 HTTP API (no SDK).
 * Env: SENDGRID_API_KEY, MAIL_FROM_EMAIL (a verified sender), MAIL_FROM_NAME.
 */
export type Attachment = { filename: string; content: string; type: string };
export type Email = { to: string; subject: string; text: string; html: string; replyTo?: string; attachments?: Attachment[] };

export function emailConfigured(): boolean {
  return Boolean(process.env.SENDGRID_API_KEY);
}

export async function sendEmail({ to, subject, text, html, replyTo, attachments }: Email): Promise<void> {
  if (!emailConfigured()) throw new Error("Email is not configured (SENDGRID_API_KEY)");
  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: process.env.MAIL_FROM_EMAIL || "info@moocads.com", name: process.env.MAIL_FROM_NAME || "MOOC Creative Lab" },
      ...(replyTo ? { reply_to: { email: replyTo } } : {}),
      subject,
      content: [
        { type: "text/plain", value: text },
        { type: "text/html", value: html },
      ],
      ...(attachments?.length
        ? { attachments: attachments.map((file) => ({ filename: file.filename, type: file.type, disposition: "attachment", content: Buffer.from(file.content).toString("base64") })) }
        : {}),
    }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`SendGrid ${response.status}: ${(await response.text()).slice(0, 300)}`);
}

/** Escape user text before it goes into an HTML email. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}
