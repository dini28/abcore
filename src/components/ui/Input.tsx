"use client";

import { ChevronDown } from "lucide-react";
import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  label: string;
  error?: string;
  id: string;
}

/* Square, hairline, no shadow. Focus = 2px ink outline (from globals). */
const fieldBase =
  "peer block w-full border bg-transparent px-4 pb-2 pt-6 text-[18px] text-ink placeholder-transparent transition-colors duration-200 hover:border-ink focus:border-ink";

const labelBase =
  "pointer-events-none absolute left-4 top-4 origin-left font-mono text-[13px] uppercase tracking-[0.08em] text-muted transition-transform duration-200 peer-focus:-translate-y-2.5 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-2.5 peer-[:not(:placeholder-shown)]:scale-90";

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 font-mono text-[13px] tracking-[0.02em] text-red-800">
      {error}
    </p>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className, ...props },
  ref,
) {
  const id = useId();
  return (
    <div>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(fieldBase, error ? "border-red-800" : "border-line", className)}
          {...props}
        />
        <label htmlFor={id} className={labelBase}>
          {label}
        </label>
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
});

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, className, ...props },
  ref,
) {
  const id = useId();
  return (
    <div>
      <div className="relative">
        <textarea
          ref={ref}
          id={id}
          placeholder=" "
          rows={5}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(fieldBase, "resize-y", error ? "border-red-800" : "border-line", className)}
          {...props}
        />
        <label htmlFor={id} className={labelBase}>
          {label}
        </label>
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: readonly string[];
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, error, options, className, ...props },
  ref,
) {
  const id = useId();
  return (
    <div>
      <div className="relative">
        <select
          ref={ref}
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          defaultValue=""
          className={cn(fieldBase, "appearance-none rounded-none", error ? "border-red-800" : "border-line", className)}
          {...props}
        >
          <option value="" disabled />
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-1.5 origin-left scale-90 font-mono text-[13px] uppercase tracking-[0.08em] text-muted"
        >
          {label}
        </label>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink"
        />
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
});

export type { FieldShellProps };
