"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { contactSchema, SERVICES, type ContactInput } from "@/lib/validations";

function Success({ onReset }: { onReset: () => void }) {
  const reduce = useReducedMotion();
  return (
    <div role="status" className="flex min-h-[28rem] flex-col items-center justify-center text-center">
      <svg viewBox="0 0 52 52" className="size-24" aria-hidden>
        <motion.circle
          cx="26" cy="26" r="24" fill="none" stroke="#1a1a1a" strokeWidth="3"
          initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.path
          d="M14 27l8 8 16-17" fill="none" stroke="#1a1a1a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: reduce ? 0 : 0.5, ease: "easeOut" }}
        />
      </svg>
      <h3 className="display-title mt-6 text-ink">Message sent</h3>
      <p className="mt-2 max-w-sm">
        Thanks for reaching out. An AB core engineer will reply within one business day with a clear
        next step.
      </p>
      <div className="mt-6">
        <Button variant="secondary" onClick={onReset}>Send another message</Button>
      </div>
    </div>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  useEffect(() => {
    const email = searchParams.get("email");
    if (email) setValue("email", email, { shouldValidate: true });
  }, [searchParams, setValue]);

  async function onSubmit(values: ContactInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data: { error?: string } = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong.");
      }
      setSent(true);
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      {sent ? (
        <Success onReset={() => { reset(); setSent(false); }} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Contact form">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
            <Input label="Work email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
            <Input label="Company" autoComplete="organization" error={errors.company?.message} {...register("company")} />
            <Input label="Phone (optional)" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
          </div>
          <Select label="Service of interest" options={SERVICES} error={errors.service?.message} {...register("service")} />
          <Textarea label="How can we help?" error={errors.message?.message} {...register("message")} />
          {serverError && (
            <p role="alert" className="border border-red-800 px-4 py-3 font-mono text-[13px] tracking-[0.02em] text-red-800">{serverError}</p>
          )}
          <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? (<><Loader2 aria-hidden className="size-4 animate-spin" /> Sending…</>) : "Send message"}
          </Button>
        </form>
      )}
    </div>
  );
}
