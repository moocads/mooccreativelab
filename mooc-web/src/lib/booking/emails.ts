import "server-only";
import { contact } from "@/data/site";
import { escapeHtml, type Email } from "@/lib/email";
import { bookingIcs } from "./ics";
import { BOOKING } from "./slots";
import type { BookingInput } from "./store";

type Booking = BookingInput & { documentId: string };

function when(iso: string, timeZone: string, locale: "en" | "zh") {
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(iso));
}

const METHOD = {
  en: {
    video: () => "Video call: we'll email you the meeting link before the call.",
    phone: (detail: string) => `Phone call: we'll call you at ${detail}.`,
    wechat: (detail: string) => `WeChat: we'll reach you at ${detail}.`,
    whatsapp: (detail: string) => `WhatsApp: we'll reach you at ${detail}.`,
  },
  zh: {
    video: () => "视频会议：我们会在通话前把会议链接发到您的邮箱。",
    phone: (detail: string) => `电话：我们会拨打 ${detail}。`,
    wechat: (detail: string) => `微信：我们会通过 ${detail} 联系您。`,
    whatsapp: (detail: string) => `WhatsApp：我们会通过 ${detail} 联系您。`,
  },
} as const;

function methodLine(booking: Booking) {
  const detail = booking.contactDetail || booking.phone || booking.email;
  return METHOD[booking.locale][booking.contactMethod](detail);
}

const paragraphs = (lines: string[]) => lines.map((line) => `<p style="margin:0 0 12px">${escapeHtml(line)}</p>`).join("");
const wrap = (body: string) =>
  `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#3F495E;max-width:560px">${body}</div>`;

/** Confirmation to the visitor, in their language, with a calendar invite attached. */
export function clientEmail(booking: Booking): Email {
  const zh = booking.locale === "zh";
  const local = when(booking.startAt, booking.visitorTimezone, booking.locale);
  const toronto = when(booking.startAt, BOOKING.timeZone, booking.locale);
  const sameZone = booking.visitorTimezone === BOOKING.timeZone;
  const lines = zh
    ? [
        `${booking.name}，您好：`,
        "感谢预约 MOOC Creative Lab 的沟通电话，我们已收到您的预约。",
        `时间：${local}${sameZone ? "" : `（多伦多时间 ${toronto}）`}`,
        `时长：${booking.durationMinutes} 分钟`,
        `方式：${methodLine(booking)}`,
        `如需改期或取消，请直接回复这封邮件，或致电 ${contact.phone}。`,
        "MOOC Creative Lab",
      ]
    : [
        `Hi ${booking.name},`,
        "Thanks for booking a call with MOOC Creative Lab. Your time is confirmed.",
        `When: ${local}${sameZone ? "" : ` (Toronto: ${toronto})`}`,
        `Length: ${booking.durationMinutes} minutes`,
        `How: ${methodLine(booking)}`,
        `To reschedule or cancel, just reply to this email or call ${contact.phone}.`,
        "MOOC Creative Lab",
      ];
  const summary = zh ? "MOOC Creative Lab 沟通电话" : "Call with MOOC Creative Lab";
  return {
    to: booking.email,
    replyTo: contact.email,
    subject: zh ? `预约成功：${local}` : `Your call with MOOC is booked: ${local}`,
    text: lines.join("\n\n"),
    html: wrap(paragraphs(lines)),
    attachments: [
      {
        filename: "mooc-call.ics",
        type: "text/calendar",
        content: bookingIcs({
          uid: `${booking.documentId}@moocads.com`,
          startAt: booking.startAt,
          endAt: booking.endAt,
          summary,
          description: methodLine(booking),
          organizerEmail: contact.email,
        }),
      },
    ],
  };
}

/** Notification to MOOC with every field and a link to the Strapi entry. */
export function adminEmail(booking: Booking): Email {
  const toronto = when(booking.startAt, BOOKING.timeZone, "en");
  const strapiUrl = process.env.STRAPI_URL?.replace(/\/$/, "");
  const fields: [string, string | undefined][] = [
    ["When (Toronto)", toronto],
    ["Visitor time zone", booking.visitorTimezone],
    ["Name", booking.name],
    ["Email", booking.email],
    ["Company", booking.company],
    ["Role", booking.role],
    ["Client type", booking.clientType],
    ["Service", booking.service],
    ["Contact method", booking.contactMethod],
    ["Contact detail", booking.contactDetail],
    ["Phone", booking.phone],
    ["Language", booking.locale],
    ["Page", booking.sourcePage],
    ["Message", booking.message],
  ];
  const present = fields.filter(([, value]) => value);
  const link = strapiUrl ? `${strapiUrl}/admin/content-manager/collection-types/api::call-booking.call-booking/${booking.documentId}` : "";
  const rows = present
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;font-weight:bold;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(value ?? "")}</td></tr>`)
    .join("");
  return {
    to: process.env.BOOKING_NOTIFY_EMAIL || contact.email,
    replyTo: booking.email,
    subject: `New call booking: ${booking.company} (${booking.service}), ${toronto}`,
    text: [...present.map(([label, value]) => `${label}: ${value}`), link && `Strapi: ${link}`].filter(Boolean).join("\n"),
    html: wrap(`<h2 style="color:#2A3D97;margin:0 0 16px">New call booking</h2><table>${rows}</table>${link ? `<p style="margin-top:16px"><a href="${link}">Open in Strapi</a></p>` : ""}`),
  };
}
