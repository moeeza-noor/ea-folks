import { z } from "zod";

export const industryOptions = [
  "Banking & Financial Services",
  "Telecommunications",
  "Communications Service Provider",
  "Government & Public Sector",
  "Other",
] as const;

export const interestOptions = [
  "Enterprise Architecture Strategy",
  "EA Practice Establishment",
  "Current-State Assessment",
  "Target-State Architecture & Roadmap",
  "Application Portfolio Rationalization",
  "Technology & IT Advisory",
  "Architecture Governance & Assurance",
  "Not sure yet",
] as const;

// Common free-mail domains: a business email is requested, but we only warn
// on the client rather than reject, to avoid losing a genuine enquiry.
export const freeMailDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "live.com", "icloud.com", "aol.com", "proton.me", "protonmail.com"];

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  organization: z.string().trim().min(2, "Please enter your organization.").max(150, "Organization name is too long."),
  email: z.email("Please enter a valid email address.").trim().max(200),
  industry: z.enum(industryOptions).optional(), // optional: asked only to route the enquiry
  interest: z.enum(interestOptions, { message: "Please select an area of interest." }),
  message: z
    .string()
    .trim()
    .min(15, "Please add a little more detail (at least 15 characters).")
    .max(4000, "Please keep the description under 4,000 characters."),
  consent: z.literal(true, { message: "Please confirm we may use these details to respond." }),
  // anti-spam fields
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().int().positive(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactInput;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
