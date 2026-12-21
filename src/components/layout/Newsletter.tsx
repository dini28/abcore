"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { newsletterSchema, type NewsletterInput } from "@/lib/validations";

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

/** Footer subscribe form: borderless input under its own hairline + square arrow button. */
export function Newsletter() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema) });

  async function onSubmit(values: NewsletterInput) {
    setStatus({ kind: "idle" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      // Success is shown only when the API explicitly confirms it.
      if (!res.ok || data.ok !== true) {
        setStatus({ kind: "error", message: data.error ?? "Something went wrong. Please try again." });
        return;
      }
      setStatus({ kind: "success" });
      reset();
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again." });
    }
  }

  const message = isSubmitting
    ? "Subscribing…"
    : errors.email?.message
      ? errors.email.message
      : status.kind === "success"
        ? "Thanks, you are on the list."
        : status.kind === "error"
          ? status.message
          : "";
  const invalid = !!errors.email || status.kind === "error";

  return (
    <div className="sub-wrap">
      {/* Visible copy. The live region below is what assistive tech announces. */}
      <p id="ft-status" className="form-status" aria-hidden="true">
        {message}
      </p>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
      <form
        className="sub-form"
        noValidate
        aria-label="Newsletter signup"
        aria-busy={isSubmitting}
        onSubmit={handleSubmit(onSubmit)}
      >
        <label className="sr-only" htmlFor="ft-email">
          Email address
        </label>
        <input
          id="ft-email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          aria-invalid={invalid}
          aria-describedby="ft-status"
          {...register("email", { onChange: () => status.kind !== "idle" && setStatus({ kind: "idle" }) })}
        />
        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" inert style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
          <label>
            Leave this field empty
            <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
          </label>
        </div>
        <button type="submit" aria-label="Subscribe" disabled={isSubmitting} style={isSubmitting ? { opacity: 0.6 } : undefined}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </button>
      </form>
    </div>
  );
}
