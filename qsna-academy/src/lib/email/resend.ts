import { Resend } from "resend";

export type EmailDeliveryResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

type SendAcademyEmailInput = {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

function getEnv(name: "RESEND_API_KEY" | "RESEND_FROM_EMAIL" | "ACADEMY_EMAIL") {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export function getEmailConfig() {
  return {
    apiKey: getEnv("RESEND_API_KEY"),
    from: getEnv("RESEND_FROM_EMAIL"),
    to: getEnv("ACADEMY_EMAIL") ?? "qsnaacademy@gmail.com",
  };
}

export async function sendAcademyEmail(
  input: SendAcademyEmailInput
): Promise<EmailDeliveryResult> {
  const { apiKey, from, to } = getEmailConfig();

  if (!apiKey || !from) {
    return {
      ok: false,
      error:
        "Email service is not configured yet. Please contact the academy on WhatsApp for now.",
    };
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject: input.subject,
    html: input.html,
    text: input.text,
    replyTo: input.replyTo,
  });

  if (error || !data?.id) {
    return {
      ok: false,
      error: "We could not send your enquiry right now. Please try again in a moment.",
    };
  }

  return { ok: true, id: data.id };
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
