import { z } from "zod";

export const SERVICES = [
  "Cloud Platform Engineering",
  "AI & Machine Learning",
  "Cybersecurity",
  "Custom Software",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  company: z.string().trim().min(2, "Please enter your company name."),
  phone: z
    .string()
    .trim()
    .regex(/^$|^[+()\d\s.-]{7,20}$/, "Please enter a valid phone number.")
    .optional(),
  service: z.enum(SERVICES, { error: "Please choose a service." }),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a bit more (at least 20 characters).")
    .max(2000, "Please keep your message under 2000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.email("Please enter a valid email address."),
  /** Honeypot: hidden from people, so any value means a bot. Never validated as an error. */
  website: z.string().max(200).optional(),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;
