"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, LockKeyhole, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  email: string;
  phone: string;
  nativeLanguage: string;
  country: string;
  ageGroup: string;
  studentCount: string;
  course: string;
  tutorPreference: string;
  guardianName: string;
  guardianRelationship: string;
  preferredTime: string;
  preferredDays: string[];
  learningFormat: string;
  message: string;
  privacyAcknowledged: boolean;
  guardianConsent: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  nativeLanguage: "",
  country: "",
  ageGroup: "",
  studentCount: "",
  course: "",
  tutorPreference: "",
  guardianName: "",
  guardianRelationship: "",
  preferredTime: "",
  preferredDays: [],
  learningFormat: "",
  message: "",
  privacyAcknowledged: false,
  guardianConsent: false,
};

const ageGroups = [
  { value: "child", label: "Child (5–12)", requiresGuardian: true },
  { value: "youth", label: "Youth (13–17)", requiresGuardian: true },
  { value: "adult", label: "Adult (18+)", requiresGuardian: false },
];

const dayOptions = ["Weekdays", "Weekends", "Flexible / any day"];

function requiresGuardian(ageGroup: string) {
  return ageGroups.some((group) => group.value === ageGroup && group.requiresGuardian);
}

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
  required = true,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} {required && <span className="text-destructive">*</span>}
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
  const guardianNeeded = requiresGuardian(values.ageGroup);

  function setField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      if (field === "ageGroup" && !requiresGuardian(String(value))) {
        delete next.guardianName;
        delete next.guardianRelationship;
        delete next.guardianConsent;
      }
      return next;
    });
  }

  function toggleDay(day: string) {
    setValues((current) => ({
      ...current,
      preferredDays: current.preferredDays.includes(day)
        ? current.preferredDays.filter((item) => item !== day)
        : [...current.preferredDays, day],
    }));
    setErrors((current) => {
      const next = { ...current };
      delete next.preferredDays;
      return next;
    });
  }

  function validate(current: FormState): FormErrors {
    const next: FormErrors = {};
    const requiredText: Array<[keyof FormState, string]> = [
      ["fullName", "Enter the learner's full name."],
      ["email", "Enter an email address."],
      ["phone", "Enter a WhatsApp or phone number."],
      ["nativeLanguage", "Select a native language."],
      ["ageGroup", "Select an age group."],
      ["studentCount", "Select the number of students."],
      ["course", "Select a course or general guidance."],
      ["tutorPreference", "Select a tutor preference."],
      ["preferredTime", "Select a preferred class time."],
      ["learningFormat", "Select a learning format."],
    ];

    for (const [field, message] of requiredText) {
      if (!String(current[field]).trim()) {
        next[field] = message;
      }
    }

    if (current.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = "Enter a valid email address.";
    }

    if (current.phone.trim() && !/^\+?[0-9\s().-]{7,20}$/.test(current.phone.trim())) {
      next.phone = "Enter a valid number, including the country code.";
    }

    if (current.preferredDays.length === 0) {
      next.preferredDays = "Choose at least one preferred day option.";
    }

    if (requiresGuardian(current.ageGroup)) {
      if (!current.guardianName.trim()) {
        next.guardianName = "Enter the parent or guardian's full name.";
      }
      if (!current.guardianRelationship) {
        next.guardianRelationship = "Select the relationship to the learner.";
      }
      if (!current.guardianConsent) {
        next.guardianConsent = "Parent or guardian consent is required for under-18 learners.";
      }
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
    const ageLabel = ageGroups.find((g) => g.value === current.ageGroup)?.label ?? current.ageGroup;
    const lines = [
      "Assalam-o-Alaikum! I would like to book a 3-day free trial at Quran & Sunnah Nexus Academy.",
      "",
      `Name: ${current.fullName.trim()}`,
      `Email: ${current.email.trim()}`,
      `WhatsApp/Phone: ${current.phone.trim()}`,
      `Native language: ${current.nativeLanguage}`,
    ];
    if (current.country.trim()) lines.push(`Country: ${current.country.trim()}`);
    lines.push(
      `Age group: ${ageLabel}`,
      `Number of students: ${current.studentCount}`,
      `Course: ${course}`,
      `Preferred tutor: ${current.tutorPreference}`,
      `Preferred time: ${current.preferredTime}`,
      `Preferred days: ${current.preferredDays.join(", ")}`,
      `Learning format: ${current.learningFormat}`,
    );
    if (requiresGuardian(current.ageGroup)) {
      lines.push(`Guardian name: ${current.guardianName.trim()}`);
      lines.push(`Guardian relationship: ${current.guardianRelationship}`);
    }
    if (current.message.trim()) {
      lines.push("", "Notes:", current.message.trim());
    }
    return lines.join("\n");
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
              <MessageCircle className="size-4" aria-hidden="true" /> Open WhatsApp message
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
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Step 1 of 5</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">Personal information</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">How the academy could contact you about your 3-day trial.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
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

          <Field id="trial-email" label="Email address" error={errors.email}>
            <input
              id="trial-email"
              type="email"
              className={fieldClass(Boolean(errors.email))}
              value={values.email}
              onChange={(event) => setField("email", event.target.value)}
              placeholder="name@example.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "trial-email-error" : undefined}
            />
          </Field>

          <Field
            id="trial-phone"
            label="WhatsApp / phone"
            error={errors.phone}
            hint="Include the country code, for example +44 7700 900123."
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

          <Field id="trial-nativeLanguage" label="Native language" error={errors.nativeLanguage}>
            <select
              id="trial-nativeLanguage"
              className={fieldClass(Boolean(errors.nativeLanguage))}
              value={values.nativeLanguage}
              onChange={(event) => setField("nativeLanguage", event.target.value)}
              aria-invalid={Boolean(errors.nativeLanguage)}
              aria-describedby={errors.nativeLanguage ? "trial-nativeLanguage-error" : undefined}
            >
              <option value="">Select a language</option>
              <option value="english">English</option>
              <option value="arabic">Arabic</option>
              <option value="urdu">Urdu</option>
            </select>
          </Field>

          <Field
            id="trial-country"
            label="Country of residence"
            required={false}
            error={errors.country}
            hint="Optional — helps show the regional class pages."
            className="sm:col-span-2"
          >
            <input
              id="trial-country"
              className={fieldClass(Boolean(errors.country))}
              value={values.country}
              onChange={(event) => setField("country", event.target.value)}
              placeholder="e.g. United Kingdom"
              autoComplete="country-name"
            />
          </Field>
        </div>
      </section>

      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Step 2 of 5</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">Student information</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">A little context so the trial can be shaped around the learner.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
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

          <Field id="trial-studentCount" label="Number of students" error={errors.studentCount}>
            <select
              id="trial-studentCount"
              className={fieldClass(Boolean(errors.studentCount))}
              value={values.studentCount}
              onChange={(event) => setField("studentCount", event.target.value)}
              aria-invalid={Boolean(errors.studentCount)}
              aria-describedby={errors.studentCount ? "trial-studentCount-error" : undefined}
            >
              <option value="">Select number</option>
              <option value="1">1 student</option>
              <option value="2">2 students</option>
              <option value="3+">3 or more students</option>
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

          <Field id="trial-tutorPreference" label="Preferred tutor" error={errors.tutorPreference}>
            <select
              id="trial-tutorPreference"
              className={fieldClass(Boolean(errors.tutorPreference))}
              value={values.tutorPreference}
              onChange={(event) => setField("tutorPreference", event.target.value)}
              aria-invalid={Boolean(errors.tutorPreference)}
              aria-describedby={errors.tutorPreference ? "trial-tutorPreference-error" : undefined}
            >
              <option value="">Select a preference</option>
              <option value="male">Male tutor</option>
              <option value="female">Female tutor</option>
              <option value="no-preference">No preference</option>
            </select>
          </Field>
        </div>
      </section>

      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Step 3 of 5</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">Parent / guardian information</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Required only when the student is under 18.</p>

        {guardianNeeded ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Field id="trial-guardianName" label="Guardian full name" error={errors.guardianName}>
              <input
                id="trial-guardianName"
                className={fieldClass(Boolean(errors.guardianName))}
                value={values.guardianName}
                onChange={(event) => setField("guardianName", event.target.value)}
                placeholder="Enter parent or guardian name"
                aria-invalid={Boolean(errors.guardianName)}
                aria-describedby={errors.guardianName ? "trial-guardianName-error" : undefined}
              />
            </Field>

            <Field
              id="trial-guardianRelationship"
              label="Relationship to student"
              error={errors.guardianRelationship}
            >
              <select
                id="trial-guardianRelationship"
                className={fieldClass(Boolean(errors.guardianRelationship))}
                value={values.guardianRelationship}
                onChange={(event) => setField("guardianRelationship", event.target.value)}
                aria-invalid={Boolean(errors.guardianRelationship)}
                aria-describedby={errors.guardianRelationship ? "trial-guardianRelationship-error" : undefined}
              >
                <option value="">Select relationship</option>
                <option value="parent">Parent</option>
                <option value="legal-guardian">Legal guardian</option>
                <option value="other-adult">Other adult family member</option>
              </select>
            </Field>

            <div className="sm:col-span-2">
              <div className="flex gap-3 rounded-xl border border-border bg-background/60 p-4">
                <input
                  id="trial-guardianConsent"
                  type="checkbox"
                  checked={values.guardianConsent}
                  onChange={(event) => setField("guardianConsent", event.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-brand-emerald"
                  aria-invalid={Boolean(errors.guardianConsent)}
                  aria-describedby={errors.guardianConsent ? "trial-guardianConsent-error" : undefined}
                />
                <Label htmlFor="trial-guardianConsent" className="cursor-pointer text-sm leading-6 font-normal text-foreground">
                  I am the parent, guardian or authorised adult, and I consent to the academy contacting me about this
                  under-18 learner. <span className="text-destructive">*</span>
                </Label>
              </div>
              {errors.guardianConsent && (
                <p id="trial-guardianConsent-error" role="alert" className="mt-1.5 text-sm text-destructive">
                  {errors.guardianConsent}
                </p>
              )}
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                Child details are only used to prepare the WhatsApp message on this device.
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-6 rounded-xl border border-dashed border-border bg-background/40 p-5 text-sm leading-6 text-muted-foreground">
            Select an under-18 age group to show guardian details and consent.
          </p>
        )}
      </section>

      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Step 4 of 5</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">Class preferences</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Helpful guidance for discussing a suitable trial time.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Field id="trial-preferredTime" label="Preferred class time" error={errors.preferredTime}>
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

          <Field id="trial-learningFormat" label="Learning format" error={errors.learningFormat}>
            <select
              id="trial-learningFormat"
              className={fieldClass(Boolean(errors.learningFormat))}
              value={values.learningFormat}
              onChange={(event) => setField("learningFormat", event.target.value)}
              aria-invalid={Boolean(errors.learningFormat)}
              aria-describedby={errors.learningFormat ? "trial-learningFormat-error" : undefined}
            >
              <option value="">Select a format</option>
              <option value="one-to-one">One-to-one</option>
              <option value="group">Group (where available)</option>
              <option value="no-preference">No preference</option>
            </select>
          </Field>

          <fieldset
            id="trial-preferredDays"
            className="sm:col-span-2"
            aria-invalid={Boolean(errors.preferredDays)}
            aria-describedby={errors.preferredDays ? "trial-preferredDays-error" : undefined}
          >
            <legend className="text-sm font-medium text-foreground">
              Preferred days <span className="text-destructive">*</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {dayOptions.map((day) => (
                <label
                  key={day}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground hover:border-brand-emerald/60"
                >
                  <input
                    type="checkbox"
                    checked={values.preferredDays.includes(day)}
                    onChange={() => toggleDay(day)}
                    className="size-4 accent-brand-emerald"
                  />
                  {day}
                </label>
              ))}
            </div>
            {errors.preferredDays && (
              <p id="trial-preferredDays-error" role="alert" className="mt-1.5 text-sm text-destructive">
                {errors.preferredDays}
              </p>
            )}
          </fieldset>

          <div className="sm:col-span-2">
            <Label htmlFor="trial-message" className="text-sm font-medium text-foreground">
              Message or previous learning experience <span className="text-muted-foreground">(optional)</span>
            </Label>
            <textarea
              id="trial-message"
              rows={5}
              className={cn(fieldClass(false), "h-auto py-3")}
              value={values.message}
              onChange={(event) => setField("message", event.target.value)}
              placeholder="Tell us anything that would help prepare the 3-day trial."
            />
          </div>
        </div>
      </section>

      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Step 5 of 5</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">Confirmation</h2>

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

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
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
