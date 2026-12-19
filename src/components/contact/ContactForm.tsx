"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Info, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  buildEmailBody,
  buildEmailSubject,
  buildMailtoUrl,
  contactSchema,
  emptyContactForm,
  serviceOptions,
  type ContactFormValues,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type FieldName = keyof ContactFormValues;

const inputClass =
  "block w-full rounded-xl border bg-navy-900/70 px-4 py-3 text-base text-white placeholder:text-subtle/70 transition-colors focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/30 sm:text-sm";

const fieldOrder: FieldName[] = ["name", "email", "phone", "website", "service", "subject", "message"];

const labels: Record<FieldName, string> = {
  name: "Full name",
  email: "Email address",
  phone: "Phone number",
  website: "Website URL",
  service: "Service of interest",
  subject: "Subject",
  message: "Message",
};

function FieldLabel({ name, optional }: { name: FieldName; optional?: boolean }) {
  return (
    <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-medium text-ink">
      {labels[name]}
      {optional ? (
        <span className="ml-1 font-normal text-subtle">(optional)</span>
      ) : (
        <span className="ml-0.5 text-brand-sky" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

function FieldError({ name, message }: { name: FieldName; message?: string }) {
  if (!message) return null;
  return (
    <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-rose-300">
      {message}
    </p>
  );
}

export function ContactForm() {
  const reduce = useReducedMotion();
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    formState: { errors, isSubmitted },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyContactForm,
    mode: "onTouched",
  });

  // Pre-select a service from ?service=slug (links from service and pricing pages).
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("service");
    if (param && serviceOptions.some((o) => o.value === param)) {
      setValue("service", param);
    }
  }, [setValue]);

  const onValid = (values: ContactFormValues) => {
    const url = buildMailtoUrl(values);
    setSubmittedValues(values);
    setMailtoUrl(url);
    setCopied(false);
    // window.location.href = url;
    window.location.assign(url);
  };

  const onInvalid = (errs: FieldErrors<ContactFormValues>) => {
    const first = fieldOrder.find((f) => errs[f]);
    if (first) setFocus(first);
  };

  const copyMessage = async () => {
    if (!submittedValues) return;
    const text = `To: ${siteConfig.contact.email}\nSubject: ${buildEmailSubject(submittedValues)}\n\n${buildEmailBody(submittedValues).replace(/\r\n/g, "\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = fieldOrder.filter((f) => errors[f]).length;

  const fieldProps = (name: FieldName) => ({
    id: `contact-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: cn(inputClass, errors[name] ? "border-rose-400/70" : "border-white/10"),
  });

  return (
    <div>
      <div className="mb-6 flex gap-3 rounded-2xl border border-brand-blue/25 bg-brand-blue/[0.07] p-4 text-sm text-ink">
        <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-sky" />
        <p className="leading-relaxed">
          This form doesn’t send anything from the website. When you press the button, your email app opens with your
          message ready to go. <strong className="font-semibold text-white">You’ll need to press Send in your email app</strong>{" "}
          to deliver it.
        </p>
      </div>

      {isSubmitted && errorCount > 0 ? (
        <div role="alert" className="mb-6 rounded-2xl border border-rose-400/40 bg-rose-400/10 p-4 text-sm text-rose-200">
          Please fix {errorCount === 1 ? "1 field" : `${errorCount} fields`} highlighted below.
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onValid, onInvalid)} noValidate aria-label="Contact form" className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel name="name" />
          <input type="text" autoComplete="name" placeholder="Jane Smith" {...fieldProps("name")} {...register("name")} />
          <FieldError name="name" message={errors.name?.message} />
        </div>
        <div>
          <FieldLabel name="email" />
          <input type="email" autoComplete="email" inputMode="email" placeholder="jane@company.com" {...fieldProps("email")} {...register("email")} />
          <FieldError name="email" message={errors.email?.message} />
        </div>
        <div>
          <FieldLabel name="phone" optional />
          <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+1 555 000 0000" {...fieldProps("phone")} {...register("phone")} />
          <FieldError name="phone" message={errors.phone?.message} />
        </div>
        <div>
          <FieldLabel name="website" optional />
          <input type="url" autoComplete="url" inputMode="url" placeholder="yourwebsite.com" {...fieldProps("website")} {...register("website")} />
          <FieldError name="website" message={errors.website?.message} />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel name="service" />
          <select {...fieldProps("service")} {...register("service")}>
            <option value="">
              Choose a service…
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError name="service" message={errors.service?.message} />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel name="subject" />
          <input type="text" placeholder="e.g. SEO audit for our online store" {...fieldProps("subject")} {...register("subject")} />
          <FieldError name="subject" message={errors.subject?.message} />
        </div>
        <div className="sm:col-span-2">
          <FieldLabel name="message" />
          <textarea rows={6} placeholder="Tell us about your website, your goals and any deadlines." {...fieldProps("message")} {...register("message")} />
          <FieldError name="message" message={errors.message?.message} />
        </div>
        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-subtle">
            Fields marked <span className="text-brand-sky">*</span> are required. See our{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Send aria-hidden="true" className="size-4" />
            Open email to send
          </Button>
        </div>
      </form>

      <div aria-live="polite">
        <AnimatePresence>
          {mailtoUrl ? (
            <motion.div
              key="sent"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.07] p-5 text-sm"
            >
              <p className="flex items-center gap-2 font-semibold text-emerald-200">
                <Mail aria-hidden="true" className="size-4" />
                Your email app should now be open
              </p>
              <p className="mt-2 leading-relaxed text-ink/90">
                Review the message and press <strong className="text-white">Send</strong> in your email app. Nothing has
                been sent yet. If your email app didn’t open:
              </p>
              <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4">
                <li>
                  <a href={mailtoUrl} className="font-medium text-brand-sky underline underline-offset-2 hover:text-white">
                    Try opening it again
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={copyMessage}
                    className="inline-flex items-center gap-1.5 font-medium text-brand-sky underline underline-offset-2 hover:text-white"
                  >
                    {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                    {copied ? "Message copied" : "Copy your message"}
                  </button>
                </li>
                <li>
                  Email us directly at{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-brand-sky underline underline-offset-2 hover:text-white">
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
