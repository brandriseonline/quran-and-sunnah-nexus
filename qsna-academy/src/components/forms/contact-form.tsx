"use client";

import { useI18n } from "@/i18n/client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

type ContactFormProps = {
  courses: { id: string; title: string }[];
};

type ContactFormState = {
  fullName: string;
  email: string;
  phone: string;
  nativeLanguage: string;
  country: string;
  subject: string;
  course: string;
  contactMethod: string;
  message: string;
  privacyAcknowledged: boolean;
  website: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>> & { form?: string };

const initialState: ContactFormState = {
  fullName: "",
  email: "",
  phone: "",
  nativeLanguage: "",
  country: "",
  subject: "",
  course: "",
  contactMethod: "",
  message: "",
  privacyAcknowledged: false,
  website: "",
};

const nativeLanguages = [
  "English",
  "Portuguese",
  "Arabic (العربية)",
  "French (Français)",
  "German (Deutsch)",
  "Spanish (Español)",
  "Other",
];

const subjects = [
  "Quran Reading with Tajweed",
  "Hifz-ul-Quran",
  "Islamic Studies / Dars-e-Nizami",
  "Arabic Language",
  "Hadith & Fiqh Specialization",
  "Other / General Inquiry",
];

const contactMethods = ["WhatsApp", "Email", "Either is fine"];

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

export function ContactForm({ courses }: ContactFormProps) {
  const { t } = useI18n();
  const [values, setValues] = useState<ContactFormState>(initialState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function setField<K extends keyof ContactFormState>(field: K, value: ContactFormState[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      delete next.form;
      return next;
    });
  }

  function validate(current: ContactFormState): ContactFormErrors {
    const next: ContactFormErrors = {};

    if (!current.fullName.trim()) next.fullName = t("Enter your full name.");
    if (!current.email.trim()) next.email = t("Enter an email address.");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) next.email = t("Enter a valid email address.");
    if (current.phone.trim() && !/^\+?[0-9\s().-]{7,20}$/.test(current.phone.trim())) next.phone = t("Enter a valid number, including the country code.");
    if (!current.nativeLanguage) next.nativeLanguage = t("Select your native language.");
    if (!current.subject) next.subject = t("Select a subject for your enquiry.");
    if (!current.contactMethod) next.contactMethod = t("Select how you would prefer to be contacted.");
    if (!current.message.trim()) next.message = t("Write a short message so the academy can help.");
    if (!current.privacyAcknowledged) next.privacyAcknowledged = t("Please confirm you have read the privacy policy.");

    return next;
  }

  function buildWhatsAppFallback(current: ContactFormState) {
    const selectedCourse = courses.find((course) => course.id === current.course);
    const courseLabel = selectedCourse?.title ?? current.course;
    const lines = [
      "Assalam-o-Alaikum! I would like to contact Quran & Sunnah Nexus Academy.",
      "",
      `Name: ${current.fullName.trim()}`,
      `Email: ${current.email.trim()}`,
    ];
    if (current.phone.trim()) lines.push(`WhatsApp/Phone: ${current.phone.trim()}`);
    lines.push(`Native language: ${current.nativeLanguage}`);
    if (current.country.trim()) lines.push(`Country: ${current.country.trim()}`);
    lines.push(`Subject: ${current.subject}`);
    if (courseLabel.trim()) lines.push(`Course/Area: ${courseLabel}`);
    lines.push(`Preferred contact method: ${current.contactMethod}`);
    lines.push("", "Message:", current.message.trim());
    return whatsappUrl(lines.join("\n"));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors).find((key) => key !== "form");
    if (firstError) {
      requestAnimationFrame(() =>
        document.getElementById(`contact-${firstError}`)?.focus()
      );
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const selectedCourse = courses.find((course) => course.id === values.course);
    const courseLabel = selectedCourse?.title ?? values.course;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          nativeLanguage: values.nativeLanguage,
          country: values.country.trim(),
          subject: values.subject,
          course: courseLabel,
          contactMethod: values.contactMethod,
          message: values.message.trim(),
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
      <div
        role="status"
        className="h-full rounded-2xl border border-border bg-card p-8 shadow-[0_18px_50px_-42px_rgba(23,76,58,0.65)] sm:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-brand-emerald/10 text-brand-emerald">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-heading text-3xl font-semibold text-foreground">{t("Enquiry submitted successfully")}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          {t("Your enquiry has been submitted successfully. Our academy team will review your request and contact you soon.")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" aria-hidden="true" /> {t("Message on WhatsApp")}
            </a>
          </Button>
          <Button onClick={resetForm} className="bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90">
            {t("Send another enquiry")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      noValidate
      data-reveal="right"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_50px_-42px_rgba(23,76,58,0.65)]"
    >
      <div className="border-b border-white/10 bg-brand-emerald p-6 text-white sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">
          {t("Send a message")}
        </p>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
          {t("Tell us how we can help")}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
          {t("Share a few details about your question, course or preferred schedule. Fields marked with an asterisk are required.")}
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">{t("Website")}</label>
          <input
            id="contact-website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => setField("website", event.target.value)}
          />
        </div>

        <section>
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-brand-emerald/10 text-sm font-bold text-brand-emerald">
              1
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">{t("Your details")}</h3>
              <p className="text-xs text-muted-foreground">{t("So the academy knows who to reply to.")}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field id="contact-fullName" label={t("Full name")} error={errors.fullName}>
              <input
                id="contact-fullName"
                className={fieldClass(Boolean(errors.fullName))}
                value={values.fullName}
                onChange={(event) => setField("fullName", event.target.value)}
                placeholder={t("Your complete name")}
                autoComplete="name"
                maxLength={120}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
              />
            </Field>

            <Field id="contact-email" label={t("Email address")} error={errors.email}>
              <input
                id="contact-email"
                type="email"
                className={fieldClass(Boolean(errors.email))}
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                maxLength={160}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
              />
            </Field>

            <Field
              id="contact-phone"
              label={t("WhatsApp / phone")}
              required={false}
              error={errors.phone}
              hint={t("Optional, but useful for scheduling.")}
            >
              <input
                id="contact-phone"
                type="tel"
                className={fieldClass(Boolean(errors.phone))}
                value={values.phone}
                onChange={(event) => setField("phone", event.target.value)}
                placeholder="+00 000 0000000"
                autoComplete="tel"
                maxLength={40}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              />
            </Field>

            <Field id="contact-nativeLanguage" label={t("Native language")} error={errors.nativeLanguage}>
              <select
                id="contact-nativeLanguage"
                className={fieldClass(Boolean(errors.nativeLanguage))}
                value={values.nativeLanguage}
                onChange={(event) => setField("nativeLanguage", event.target.value)}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.nativeLanguage)}
                aria-describedby={errors.nativeLanguage ? "contact-nativeLanguage-error" : undefined}
              >
                <option value="">{t("Select your native language")}</option>
                {nativeLanguages.map((language) => (
                  <option key={t(language)} value={t(language)}>
                    {t(language)}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              id="contact-country"
              label={t("Country of residence")}
              required={false}
              error={errors.country}
              hint={t("Helps the academy suggest suitable class times.")}
            >
              <input
                id="contact-country"
                className={fieldClass(Boolean(errors.country))}
                value={values.country}
                onChange={(event) => setField("country", event.target.value)}
                placeholder={t("e.g. United Kingdom")}
                autoComplete="country-name"
                maxLength={120}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.country)}
                aria-describedby={errors.country ? "contact-country-error" : undefined}
              />
            </Field>
          </div>
        </section>

        <section className="mt-8 border-t border-border pt-8">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-brand-emerald/10 text-sm font-bold text-brand-emerald">
              2
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">{t("Your enquiry")}</h3>
              <p className="text-xs text-muted-foreground">{t("Tell us what you would like to know.")}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Field id="contact-subject" label={t("Subject")} error={errors.subject}>
              <select
                id="contact-subject"
                className={fieldClass(Boolean(errors.subject))}
                value={values.subject}
                onChange={(event) => setField("subject", event.target.value)}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              >
                <option value="">{t("Select a subject")}</option>
                {subjects.map((subject) => (
                  <option key={t(subject)} value={t(subject)}>
                    {t(subject)}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="contact-course" label={t("Course or area")} required={false} error={errors.course}>
              <select
                id="contact-course"
                className={fieldClass(Boolean(errors.course))}
                value={values.course}
                onChange={(event) => setField("course", event.target.value)}
                disabled={isSubmitting}
              >
                <option value="">{t("General guidance / not sure")}</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="contact-contactMethod" label={t("Preferred contact method")} error={errors.contactMethod} className="sm:col-span-2">
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {contactMethods.map((method) => (
                  <label
                    key={t(method)}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                      values.contactMethod === method
                        ? "border-brand-emerald bg-brand-emerald/5 text-brand-emerald"
                        : "border-border bg-background text-muted-foreground hover:border-brand-emerald/40"
                    )}
                  >
                    <input
                      id={method === contactMethods[0] ? "contact-contactMethod" : undefined}
                      type="radio"
                      name="contactMethod"
                      value={t(method)}
                      checked={values.contactMethod === method}
                      onChange={(event) => setField("contactMethod", event.target.value)}
                      disabled={isSubmitting}
                      className="size-4 accent-brand-emerald"
                    />
                    {t(method)}
                  </label>
                ))}
              </div>
              {errors.contactMethod && (
                <p id="contact-contactMethod-error" role="alert" className="mt-1.5 text-sm text-destructive">
                  {errors.contactMethod}
                </p>
              )}
            </Field>

            <Field id="contact-message" label={t("Your message")} error={errors.message} className="sm:col-span-2">
              <textarea
                id="contact-message"
                rows={6}
                className={cn(fieldClass(Boolean(errors.message)), "h-auto py-3")}
                value={values.message}
                onChange={(event) => setField("message", event.target.value)}
                placeholder={t("Tell us about your goals, preferred timings or any question you have.")}
                maxLength={4000}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              />
            </Field>
          </div>
        </section>

        <div className="mt-8 border-t border-border pt-6">
          <label
            htmlFor="contact-privacyAcknowledged"
            className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground"
          >
            <input
              id="contact-privacyAcknowledged"
              type="checkbox"
              checked={values.privacyAcknowledged}
              onChange={(event) => setField("privacyAcknowledged", event.target.checked)}
              disabled={isSubmitting}
              className="mt-1 size-4 rounded border-border accent-brand-emerald"
              aria-invalid={Boolean(errors.privacyAcknowledged)}
              aria-describedby={errors.privacyAcknowledged ? "contact-privacyAcknowledged-error" : undefined}
            />
            <span>
              {t("I have read the")}{" "}
              <Link href="/privacy-policy" className="font-medium text-brand-emerald underline underline-offset-4">
                {t("privacy policy")}
              </Link>{" "}
              {t("and understand how my details would be used for this enquiry.")}
            </span>
          </label>
          {errors.privacyAcknowledged && (
            <p id="contact-privacyAcknowledged-error" role="alert" className="mt-1.5 text-sm text-destructive">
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

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="mt-6 w-full bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90 disabled:opacity-60"
          >
            {isSubmitting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
            {isSubmitting ? t("Sending...") : t("Send message")}
          </Button>
          <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
            {t("Your message is submitted securely to the academy team.")}
          </p>
        </div>
      </div>
    </form>
  );
}
