import { NextResponse } from "next/server";
import { dictionaries } from "@/i18n/dictionaries";
import { getRequestLocale } from "@/i18n/request-locale";
import { renderEnquiryEmail } from "@/lib/email/templates";
import { sendAcademyEmail } from "@/lib/email/resend";

type ContactPayload = {
  fullName?: string;
  email?: string;
  phone?: string;
  nativeLanguage?: string;
  country?: string;
  subject?: string;
  course?: string;
  contactMethod?: string;
  message?: string;
  privacyAcknowledged?: boolean;
  website?: string;
};

const allowedContactMethods = new Set(["WhatsApp", "Email", "Either is fine"]);

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  return /^\+?[0-9\s().-]{7,20}$/.test(value);
}

export async function POST(request: Request) {
  const locale = await getRequestLocale();
  const t = (value: string) => {
    const entry = (dictionaries[locale] as Record<string, unknown>)[value];
    return typeof entry === "string" ? entry : value;
  };
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: t("Invalid request.") }, { status: 400 });
  }

  // Honeypot: silently accept obvious bot submissions.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const fullName = clean(body.fullName, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const nativeLanguage = clean(body.nativeLanguage, 80);
  const country = clean(body.country, 120);
  const subject = clean(body.subject, 160);
  const course = clean(body.course, 160);
  const contactMethod = clean(body.contactMethod, 40);
  const message = clean(body.message, 4000);
  const privacyAcknowledged = body.privacyAcknowledged === true;

  const errors: Record<string, string> = {};
  if (!fullName) errors.fullName = t("Enter your full name.");
  if (!email) errors.email = t("Enter an email address.");
  else if (!isValidEmail(email)) errors.email = t("Enter a valid email address.");
  if (phone && !isValidPhone(phone)) errors.phone = t("Enter a valid number, including the country code.");
  if (!nativeLanguage) errors.nativeLanguage = t("Select your native language.");
  if (!subject) errors.subject = t("Select a subject for your enquiry.");
  if (!allowedContactMethods.has(contactMethod)) errors.contactMethod = t("Select how you would prefer to be contacted.");
  if (!message) errors.message = t("Write a short message so the academy can help.");
  if (!privacyAcknowledged) errors.privacyAcknowledged = t("Please confirm you have read the privacy policy.");

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: t("Please check the highlighted fields."), errors }, { status: 400 });
  }

  const submittedAt = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date()) + " UTC";

  const personalFields = [
    { label: "Full Name", value: fullName },
    { label: "Email Address", value: email },
    ...(phone ? [{ label: "WhatsApp / Phone Number", value: phone }] : []),
    { label: "Native Language", value: nativeLanguage },
    ...(country ? [{ label: "Country of Residence", value: country }] : []),
  ];

  const enquiryFields = [
    { label: "Subject", value: subject },
    ...(course ? [{ label: "Course / Area", value: course }] : []),
    { label: "Preferred Contact Method", value: contactMethod },
  ];

  const { html, text } = renderEnquiryEmail({
    title: "New Contact Enquiry",
    intro: "A new contact enquiry was submitted through the QSNA website.",
    submittedAt,
    sections: [
      { title: "Contact Details", fields: personalFields },
      { title: "Enquiry Details", fields: enquiryFields },
      { title: "Message", fields: [{ label: "Message", value: message }] },
      {
        title: "Consent",
        fields: [{ label: "Privacy Policy", value: "The visitor confirmed they read the privacy policy and consented to be contacted." }],
      },
    ],
  });

  const result = await sendAcademyEmail({
    subject: "New Contact Enquiry — Quran & Sunnah Nexus Academy",
    html,
    text,
    replyTo: email,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: t("We could not send your enquiry right now. Please try again.") },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
