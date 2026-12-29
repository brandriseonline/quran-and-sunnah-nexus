"use client";

import { useI18n } from "@/i18n/client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, LoaderCircle, LockKeyhole } from "lucide-react";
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
  website: string;
};

type FormErrors = Partial<Record<keyof FormState, string>> & { form?: string };

const initialState: FormState = {
  fullName: "",
  phone: "",
  ageGroup: "",
  course: "",
  preferredTime: "",
  privacyAcknowledged: false,
  website: "",
};

const ageGroups = [
  { value: "child", label: "Child (5–12)" },
  { value: "youth", label: "Youth (13–17)" },
  { value: "adult", label: "Adult (18+)" },
];

function fieldClass(hasError?: boolean) {
  return cn(
    "mt-2 h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground shadow-sm outline-none placeholder:text-muted-foreground/70 focus-visible:border-brand-emerald focus-visible:ring-2 focus-visible:ring-brand-emerald/25 disabled:cursor-not-allowed disabled:opacity-70",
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
  const { t } = useI18n();
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function setField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      delete next.form;
      return next;
    });
  }

  function validate(current: FormState): FormErrors {
    const next: FormErrors = {};

    if (!current.fullName.trim()) next.fullName = t("Enter the learner's full name.");
    if (!current.phone.trim()) {
      next.phone = t("Enter a WhatsApp or phone number.");
    } else if (!/^\+?[0-9\s().-]{7,20}$/.test(current.phone.trim())) {
      next.phone = t("Enter a valid number, including the country code.");
    }
    if (!current.ageGroup) next.ageGroup = t("Select an age group.");
    if (!current.course) next.course = t("Select a course or general guidance.");
    if (!current.preferredTime) next.preferredTime = t("Select a preferred class time.");
    if (!current.privacyAcknowledged) next.privacyAcknowledged = t("Please confirm you have read the privacy notice.");

    return next;
  }

  function buildWhatsAppFallback(current: FormState) {
    const selectedCourse = courses.find((course) => course.id === current.course);
    const course =
      current.course === "guidance"
        ? "General guidance / scholar recommendation"
        : selectedCourse?.title ?? current.course;
    const ageLabel = ageGroups.find((group) => group.value === current.ageGroup)?.label ?? current.ageGroup;
    return whatsappUrl([
      "Assalam-o-Alaikum! I would like to book a 3-day free trial at Quran & Sunnah Nexus Academy.",
      "",
      `Name: ${current.fullName.trim()}`,
      `WhatsApp/Phone: ${current.phone.trim()}`,
      `Age group: ${ageLabel}`,
      `Course: ${course}`,
      `Preferred time: ${current.preferredTime}`,
    ].join("\n"));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors).find((key) => key !== "form");
    if (firstError) {
      requestAnimationFrame(() => document.getElementById(`trial-${firstError}`)?.focus());
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const selectedCourse = courses.find((course) => course.id === values.course);
    const courseLabel = values.course === "guidance" ? "General guidance / scholar recommendation" : (selectedCourse?.title ?? values.course);

    try {
      const response = await fetch("/api/free-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          ageGroup: values.ageGroup,
          course: courseLabel,
          preferredTime: values.preferredTime,
          privacyAcknowledged: values.privacyAcknowledged,
          website: values.website,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok: boolean; error?: string; errors?: Record<string, string> }
        | null;

      if (!response.ok || !result?.ok) {
        setErrors({
          ...(result?.errors ?? {}),
          form: t(result?.error ?? "We could not send your enquiry right now. Please try again."),
        });
        return;
      }

      setSubmitted(true);
    } catch {
      setErrors({ form: t("We could not send your enquiry right now. Please check your connection and try again.") });
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setValues(initialState);
    setErrors({});
    setSubmitted(false);
    setIsSubmitting(false);
  }

  if (submitted) {
    return (
      <Card role="status" className="surface p-8 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full bg-brand-emerald/10 text-brand-emerald">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-heading text-3xl font-semibold text-foreground">{t("Enquiry submitted successfully")}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          {t("Your enquiry has been submitted successfully. Our academy team will review your request and contact you soon.")}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
          {t("If you need an urgent response, you can also message the academy on WhatsApp at")} {siteConfig.whatsapp.displayNumber}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" aria-hidden="true" /> {t("Message on WhatsApp")}
            </a>
          </Button>
          <Button onClick={resetForm} className="bg-brand-emerald text-white hover:bg-brand-emerald/90">
            {t("Send another enquiry")}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <section data-reveal="up" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">{t("Free trial request")}</p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">{t("Request your 3-day trial")}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {t("Only the essentials are needed so the academy can review your request and contact you.")}
        </p>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="trial-website">{t("Website")}</label>
          <input
            id="trial-website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => setField("website", event.target.value)}
          />
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field id="trial-fullName" label={t("Full name")} error={errors.fullName}>
            <input
              id="trial-fullName"
              className={fieldClass(Boolean(errors.fullName))}
              value={values.fullName}
              onChange={(event) => setField("fullName", event.target.value)}
              placeholder={t("Enter your full name")}
              autoComplete="name"
              maxLength={120}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "trial-fullName-error" : undefined}
            />
          </Field>

          <Field
            id="trial-phone"
            label={t("WhatsApp / phone")}
            error={errors.phone}
            hint={t("Include the country code, for example +92 323 1234567.")}
          >
            <input
              id="trial-phone"
              type="tel"
              className={fieldClass(Boolean(errors.phone))}
              value={values.phone}
              onChange={(event) => setField("phone", event.target.value)}
              placeholder="+00 000 0000000"
              autoComplete="tel"
              maxLength={40}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "trial-phone-error" : undefined}
            />
          </Field>

          <Field id="trial-ageGroup" label={t("Student age group")} error={errors.ageGroup}>
            <select
              id="trial-ageGroup"
              className={fieldClass(Boolean(errors.ageGroup))}
              value={values.ageGroup}
              onChange={(event) => setField("ageGroup", event.target.value)}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.ageGroup)}
              aria-describedby={errors.ageGroup ? "trial-ageGroup-error" : undefined}
            >
              <option value="">{t("Select an age group")}</option>
              {ageGroups.map((group) => (
                <option key={group.value} value={group.value}>
                  {t(group.label)}
                </option>
              ))}
            </select>
          </Field>

          <Field id="trial-course" label={t("Course interested in")} error={errors.course}>
            <select
              id="trial-course"
              className={fieldClass(Boolean(errors.course))}
              value={values.course}
              onChange={(event) => setField("course", event.target.value)}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.course)}
              aria-describedby={errors.course ? "trial-course-error" : undefined}
            >
              <option value="">{t("Select a course")}</option>
              <option value="guidance">{t("General guidance / scholar recommendation")}</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </Field>

          <Field id="trial-preferredTime" label={t("Preferred class time")} className="sm:col-span-2" error={errors.preferredTime}>
            <select
              id="trial-preferredTime"
              className={fieldClass(Boolean(errors.preferredTime))}
              value={values.preferredTime}
              onChange={(event) => setField("preferredTime", event.target.value)}
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={errors.preferredTime ? "trial-preferredTime-error" : undefined}
            >
              <option value="">{t("Select a time window")}</option>
              <option value="morning">{t("Morning (6am–12pm)")}</option>
              <option value="afternoon">{t("Afternoon (12pm–5pm)")}</option>
              <option value="evening">{t("Evening (5pm–10pm)")}</option>
              <option value="flexible">{t("Flexible / any time")}</option>
            </select>
          </Field>
        </div>

        <div className="mt-6 flex gap-3 rounded-xl border border-border bg-background/60 p-4">
          <input
            id="trial-privacyAcknowledged"
            type="checkbox"
            checked={values.privacyAcknowledged}
            onChange={(event) => setField("privacyAcknowledged", event.target.checked)}
            disabled={isSubmitting}
            className="mt-1 size-4 shrink-0 accent-brand-emerald"
            aria-invalid={Boolean(errors.privacyAcknowledged)}
            aria-describedby={errors.privacyAcknowledged ? "trial-privacyAcknowledged-error" : undefined}
          />
          <div>
            <Label htmlFor="trial-privacyAcknowledged" className="cursor-pointer text-sm leading-6 font-normal text-foreground">
              {t("I have read the privacy notice and consent to the academy contacting me about this trial request.")} <span className="text-destructive">*</span>
            </Label>
            <Link href="/privacy-policy" className="mt-1 block text-xs text-brand-emerald underline underline-offset-4">
              {t("Read the privacy notice")}
            </Link>
          </div>
        </div>
        {errors.privacyAcknowledged && (
          <p id="trial-privacyAcknowledged-error" role="alert" className="mt-1.5 text-sm text-destructive">
            {errors.privacyAcknowledged}
          </p>
        )}

        {errors.form && (
          <div role="alert" className="mt-5 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm leading-6 text-destructive">
            <p>{errors.form}</p>
            <a href={buildWhatsAppFallback(values)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-medium underline underline-offset-4">
              <WhatsAppIcon className="size-4" aria-hidden="true" /> {t("Contact us on WhatsApp instead")}
            </a>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
            <LockKeyhole className="mt-0.5 size-4 shrink-0 text-brand-emerald" aria-hidden="true" />
            Your details are securely submitted to the academy team. If needed, you can also reach us on WhatsApp at {siteConfig.whatsapp.displayNumber}.
          </p>
          <Button type="submit" size="lg" disabled={isSubmitting} className="w-full shrink-0 bg-brand-emerald text-white hover:bg-brand-emerald/90 sm:w-auto">
            {isSubmitting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
            {isSubmitting ? t("Submitting...") : t("Submit free trial request")}
          </Button>
        </div>
      </section>
    </form>
  );
}
