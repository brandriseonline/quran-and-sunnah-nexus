"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site-config";
import { whatsappUrl } from "@/lib/whatsapp";

type FreeTrialFormProps = {
  courses: { id: string; title: string }[];
};

type FormState = {
  fullName: string;
  phone: string;
  ageGroup: string;
  course: string;
  preferredTime: string;
  privacyAcknowledged: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  phone: "",
  ageGroup: "",
  course: "",
  preferredTime: "",
  privacyAcknowledged: false,
};

const ageGroups = [
  { value: "child", label: "Child (5–12)" },
  { value: "youth", label: "Youth (13–17)" },
  { value: "adult", label: "Adult (18+)" },
];

function fieldClass(hasError?: boolean) {
  return cn(
    "mt-2 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground shadow-sm outline-none placeholder:text-muted-foreground/70 focus-visible:border-brand-emerald focus-visible:ring-2 focus-visible:ring-brand-emerald/25",
    hasError && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25"
  );
}

function Field({
  id,
  label,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} <span className="text-destructive">*</span>
      </Label>
      {children}
      {hint && <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function FreeTrialForm({ courses }: FreeTrialFormProps) {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function setField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function validate(current: FormState): FormErrors {
    const next: FormErrors = {};

    if (!current.fullName.trim()) {
      next.fullName = "Enter the learner's full name.";
    }
    if (!current.phone.trim()) {
      next.phone = "Enter a WhatsApp or phone number.";
    } else if (!/^\+?[0-9\s().-]{7,20}$/.test(current.phone.trim())) {
      next.phone = "Enter a valid number, including the country code.";
    }
    if (!current.ageGroup) {
      next.ageGroup = "Select an age group.";
    }
    if (!current.course) {
      next.course = "Select a course or general guidance.";
    }
    if (!current.preferredTime) {
      next.preferredTime = "Select a preferred class time.";
    }
    if (!current.privacyAcknowledged) {
      next.privacyAcknowledged = "Please confirm you have read the privacy notice.";
    }

    return next;
  }

  function buildWhatsAppMessage(current: FormState) {
    const selectedCourse = courses.find((course) => course.id === current.course);
    const course =
      current.course === "guidance"
        ? "General guidance / scholar recommendation"
        : selectedCourse?.title ?? current.course;
    const ageLabel = ageGroups.find((group) => group.value === current.ageGroup)?.label ?? current.ageGroup;

    return [
      "Assalam-o-Alaikum! I would like to book a 3-day free trial at Quran & Sunnah Nexus Academy.",
      "",
      `Name: ${current.fullName.trim()}`,
      `WhatsApp/Phone: ${current.phone.trim()}`,
      `Age group: ${ageLabel}`,
      `Course: ${course}`,
      `Preferred time: ${current.preferredTime}`,
    ].join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      requestAnimationFrame(() => document.getElementById(`trial-${firstError}`)?.focus());
      return;
    }

    const url = whatsappUrl(buildWhatsAppMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function resetDemo() {
    setValues(initialState);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    const messageUrl = whatsappUrl(buildWhatsAppMessage(values));
    return (
      <Card role="status" className="surface p-8 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full bg-brand-emerald/10 text-brand-emerald">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-heading text-3xl font-semibold text-foreground">WhatsApp message ready</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          Your trial request details have been added to a WhatsApp message. WhatsApp should have opened in a new tab. If it did not open, use the button below.
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
          Press Send in WhatsApp to complete your 3-day free-trial request.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90">
            <a href={messageUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" aria-hidden="true" /> Open WhatsApp message
            </a>
          </Button>
          <Button variant="outline" onClick={resetDemo}>
            Edit details
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Free trial request</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">Request your 3-day trial</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Only the essentials are needed to prepare your WhatsApp request.
        </p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field id="trial-fullName" label="Full name" error={errors.fullName}>
            <input
              id="trial-fullName"
              className={fieldClass(Boolean(errors.fullName))}
              value={values.fullName}
              onChange={(event) => setField("fullName", event.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "trial-fullName-error" : undefined}
            />
          </Field>

          <Field
            id="trial-phone"
            label="WhatsApp / phone"
            error={errors.phone}
            hint="Include the country code, for example +92 323 1234567."
          >
            <input
              id="trial-phone"
              type="tel"
              className={fieldClass(Boolean(errors.phone))}
              value={values.phone}
              onChange={(event) => setField("phone", event.target.value)}
              placeholder="+00 000 0000000"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "trial-phone-error" : undefined}
            />
          </Field>

          <Field id="trial-ageGroup" label="Student age group" error={errors.ageGroup}>
            <select
              id="trial-ageGroup"
              className={fieldClass(Boolean(errors.ageGroup))}
              value={values.ageGroup}
              onChange={(event) => setField("ageGroup", event.target.value)}
              aria-invalid={Boolean(errors.ageGroup)}
              aria-describedby={errors.ageGroup ? "trial-ageGroup-error" : undefined}
            >
              <option value="">Select an age group</option>
              {ageGroups.map((group) => (
                <option key={group.value} value={group.value}>
                  {group.label}
                </option>
              ))}
            </select>
          </Field>

          <Field id="trial-course" label="Course interested in" error={errors.course}>
            <select
              id="trial-course"
              className={fieldClass(Boolean(errors.course))}
              value={values.course}
              onChange={(event) => setField("course", event.target.value)}
              aria-invalid={Boolean(errors.course)}
              aria-describedby={errors.course ? "trial-course-error" : undefined}
            >
              <option value="">Select a course</option>
              <option value="guidance">General guidance / scholar recommendation</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </Field>

          <Field id="trial-preferredTime" label="Preferred class time" className="sm:col-span-2" error={errors.preferredTime}>
            <select
              id="trial-preferredTime"
              className={fieldClass(Boolean(errors.preferredTime))}
              value={values.preferredTime}
              onChange={(event) => setField("preferredTime", event.target.value)}
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={errors.preferredTime ? "trial-preferredTime-error" : undefined}
            >
              <option value="">Select a time window</option>
              <option value="morning">Morning (6am–12pm)</option>
              <option value="afternoon">Afternoon (12pm–5pm)</option>
              <option value="evening">Evening (5pm–10pm)</option>
              <option value="flexible">Flexible / any time</option>
            </select>
          </Field>
        </div>

        <div className="mt-6 flex gap-3 rounded-xl border border-border bg-background/60 p-4">
          <input
            id="trial-privacyAcknowledged"
            type="checkbox"
            checked={values.privacyAcknowledged}
            onChange={(event) => setField("privacyAcknowledged", event.target.checked)}
            className="mt-1 size-4 shrink-0 accent-brand-emerald"
            aria-invalid={Boolean(errors.privacyAcknowledged)}
            aria-describedby={errors.privacyAcknowledged ? "trial-privacyAcknowledged-error" : undefined}
          />
          <div>
            <Label htmlFor="trial-privacyAcknowledged" className="cursor-pointer text-sm leading-6 font-normal text-foreground">
              I have read the privacy notice and consent to the academy contacting me about this trial request. <span className="text-destructive">*</span>
            </Label>
            <Link href="/privacy-policy" className="mt-1 block text-xs text-brand-emerald underline underline-offset-4">
              Read the privacy notice
            </Link>
          </div>
        </div>
        {errors.privacyAcknowledged && (
          <p id="trial-privacyAcknowledged-error" role="alert" className="mt-1.5 text-sm text-destructive">
            {errors.privacyAcknowledged}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
            <LockKeyhole className="mt-0.5 size-4 shrink-0 text-brand-emerald" aria-hidden="true" />
            Your details are checked on this page, then WhatsApp opens with your request ready to send to {siteConfig.whatsapp.displayNumber}.
          </p>
          <Button type="submit" size="lg" className="w-full shrink-0 bg-brand-emerald text-white hover:bg-brand-emerald/90 sm:w-auto">
            Submit free trial request
          </Button>
        </div>
      </section>
    </form>
  );
}
