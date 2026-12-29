import { NextResponse } from "next/server";
import { dictionaries } from "@/i18n/dictionaries";
import { getRequestLocale } from "@/i18n/request-locale";
import { renderEnquiryEmail } from "@/lib/email/templates";
import { sendAcademyEmail } from "@/lib/email/resend";

type TrialPayload = {
  fullName?: string;
  phone?: string;
  ageGroup?: string;
  course?: string;
  preferredTime?: string;
  privacyAcknowledged?: boolean;
  website?: string;
};

const ageGroups: Record<string, string> = {
  child: "Child (5–12)",
  youth: "Youth (13–17)",
  adult: "Adult (18+)",
};

const preferredTimes: Record<string, string> = {
  morning: "Morning (6am–12pm)",
  afternoon: "Afternoon (12pm–5pm)",
  evening: "Evening (5pm–10pm)",
  flexible: "Flexible / any time",
};

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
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
  let body: TrialPayload;
  try {
    body = (await request.json()) as TrialPayload;
  } catch {
    return NextResponse.json({ ok: false, error: t("Invalid request.") }, { status: 400 });
  }

  // Honeypot: silently accept obvious bot submissions.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const fullName = clean(body.fullName, 120);
  const phone = clean(body.phone, 40);
  const ageGroup = clean(body.ageGroup, 40);
  const course = clean(body.course, 160);
  const preferredTime = clean(body.preferredTime, 40);
  const privacyAcknowledged = body.privacyAcknowledged === true;

  const errors: Record<string, string> = {};
  if (!fullName) errors.fullName = t("Enter the learner's full name.");
  if (!phone) errors.phone = t("Enter a WhatsApp or phone number.");
  else if (!isValidPhone(phone)) errors.phone = t("Enter a valid number, including the country code.");
  if (!ageGroups[ageGroup]) errors.ageGroup = t("Select an age group.");
  if (!course) errors.course = t("Select a course or general guidance.");
  if (!preferredTimes[preferredTime]) errors.preferredTime = t("Select a preferred class time.");
  if (!privacyAcknowledged) errors.privacyAcknowledged = t("Please confirm you have read the privacy notice.");

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: t("Please check the highlighted fields."), errors }, { status: 400 });
  }

  const submittedAt = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date()) + " UTC";

  const { html, text } = renderEnquiryEmail({
    title: "New Student Enquiry",
    intro: "A new free trial enquiry was submitted through the QSNA website.",
    submittedAt,
    sections: [
      {
        title: "Personal Information",
        fields: [
          { label: "Full Name", value: fullName },
          { label: "WhatsApp / Phone Number", value: phone },
        ],
      },
      {
        title: "Student Information",
        fields: [
          { label: "Student Age Group", value: ageGroups[ageGroup] },
          { label: "Course Interested In", value: course },
        ],
      },
      {
        title: "Class Preferences",
        fields: [{ label: "Preferred Class Time", value: preferredTimes[preferredTime] }],
      },
      {
        title: "Consent",
        fields: [
          { label: "Privacy Notice", value: "The visitor confirmed they read the privacy notice and consented to be contacted." },
        ],
      },
    ],
  });

  const result = await sendAcademyEmail({
    subject: "New Free Trial Enquiry — Quran & Sunnah Nexus Academy",
    html,
    text,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: t("We could not send your enquiry right now. Please try again.") },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
