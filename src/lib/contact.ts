import { z } from "zod";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";

export const serviceOptions: { value: string; label: string }[] = [
  ...services.map((s) => ({ value: s.slug, label: s.name })),
  { value: "affiliate-partnership", label: "Affiliate / referral partnership" },
  { value: "general", label: "General enquiry / not sure yet" },
];

const serviceValues = serviceOptions.map((o) => o.value);

const phonePattern = /^[+()\-.\s\d]{7,20}$/;

/** Accepts "example.com" or a full http(s) URL. */
function isWebsite(value: string): boolean {
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    return url.hostname.includes(".") && !url.hostname.endsWith(".");
  } catch {
    return false;
  }
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z.string().trim().min(1, "Please enter your email address.").email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || phonePattern.test(v), "Please enter a valid phone number, or leave it blank."),
  website: z
    .string()
    .trim()
    .max(200, "Website URL is too long.")
    .refine((v) => v === "" || isWebsite(v), "Please enter a valid website, e.g. example.com."),
  service: z
    .string()
    .refine((v) => serviceValues.includes(v), "Please choose the service you’re interested in."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so we can help.")
    .max(1500, "Message must be 1,500 characters or fewer."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const emptyContactForm: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  website: "",
  service: "",
  subject: "",
  message: "",
};

function serviceLabel(value: string): string {
  return serviceOptions.find((o) => o.value === value)?.label ?? value;
}

/** Plain-text email body with CRLF line breaks (RFC 6068). */
export function buildEmailBody(values: ContactFormValues): string {
  const lines = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "Not provided"}`,
    `Website: ${values.website || "Not provided"}`,
    `Service: ${serviceLabel(values.service)}`,
    "",
    "Message:",
    values.message,
    "",
    "—",
    `Sent from the contact form at ${siteConfig.url}`,
  ];
  return lines.join("\n").replace(/\r?\n/g, "\r\n");
}

export function buildEmailSubject(values: ContactFormValues): string {
  return `[Website enquiry] ${values.subject}`;
}

/** Encoded mailto: URL. encodeURIComponent keeps spaces as %20 (not "+"), which mail clients expect. */
export function buildMailtoUrl(values: ContactFormValues, to: string = siteConfig.contact.email): string {
  const subject = encodeURIComponent(buildEmailSubject(values));
  const body = encodeURIComponent(buildEmailBody(values));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
