"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { contactSchema, freeMailDomains, industryOptions, interestOptions, toFieldErrors, type FieldErrors } from "@/lib/contact-schema";
import { site } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const field =
  "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-3 text-[0.95rem] text-ink-900 placeholder:text-ink-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400/40";

export function ContactForm({ defaultInterest }: { defaultInterest?: string }) {
  const startedAt = useRef<number>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [emailHint, setEmailHint] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const read = (form: HTMLFormElement) => {
    const f = new FormData(form);
    return {
      name: String(f.get("name") || ""),
      organization: String(f.get("organization") || ""),
      email: String(f.get("email") || ""),
      industry: String(f.get("industry") || ""),
      interest: String(f.get("interest") || ""),
      message: String(f.get("message") || ""),
      consent: f.get("consent") === "on",
      website: String(f.get("website") || ""),
      startedAt: startedAt.current,
    };
  };

  const validateField = (name: keyof FieldErrors) => {
    if (!formRef.current) return;
    const r = contactSchema.safeParse(read(formRef.current));
    const all = r.success ? {} : toFieldErrors(r.error);
    setErrors((e) => ({ ...e, [name]: all[name] }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = read(form);
    const r = contactSchema.safeParse(data);
    if (!r.success) {
      const fe = toFieldErrors(r.error);
      setErrors(fe);
      const first = Object.keys(fe)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(r.data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setStatus({ kind: "sent" });
        form.reset();
      } else if (body.error === "validation" && body.fields) {
        setErrors(body.fields);
        setStatus({ kind: "error", message: "Please correct the highlighted fields." });
      } else {
        setStatus({
          kind: "error",
          message: body.message || `Something went wrong. Please email ${site.email} or call ${site.phoneDisplay}.`,
        });
      }
    } catch {
      setStatus({ kind: "error", message: `Network error. Please email ${site.email} or call ${site.phoneDisplay}.` });
    }
    setTimeout(() => statusRef.current?.focus(), 50);
  }

  if (status.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-brand-600/30 bg-white p-8">
        <CircleCheck aria-hidden className="h-8 w-8 text-signal-700" />
        <h3 className="mt-4 text-2xl font-semibold text-ink-900">Thank you — your enquiry has been sent.</h3>
        <p className="mt-3 leading-relaxed text-slate">
          It has been delivered to {site.email}. We&apos;ll respond to the email address you provided. If your matter is time-sensitive,
          you can also call {site.phoneDisplay}.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-6 text-sm font-medium text-brand-700 hover:text-brand-600">
          Send another enquiry
        </button>
      </div>
    );
  }

  const cls = (k: keyof FieldErrors) => `${field} ${errors[k] ? "border-red-500/70" : "border-line hover:border-ink-400"}`;
  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-red-700">
        <CircleAlert aria-hidden className="h-3.5 w-3.5" /> {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof FieldErrors) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-2xl border border-line bg-white p-6 sm:p-8" aria-labelledby="form-title">
      <h2 id="form-title" className="text-xl font-semibold text-ink-900">
        Consultation enquiry
      </h2>
      <p className="mt-1 text-sm text-slate">All fields are required. We use these details only to respond to your enquiry.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink-900">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" className={cls("name")} onBlur={() => validateField("name")} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="organization" className="text-sm font-medium text-ink-900">
            Organization
          </label>
          <input
            id="organization"
            name="organization"
            autoComplete="organization"
            className={cls("organization")}
            onBlur={() => validateField("organization")}
            {...aria("organization")}
          />
          {err("organization")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="text-sm font-medium text-ink-900">
            Business email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className={cls("email")}
            onBlur={(e) => {
              validateField("email");
              const domain = e.target.value.split("@")[1]?.toLowerCase();
              setEmailHint(domain && freeMailDomains.includes(domain) ? "A business email address helps us respond in the right context." : "");
            }}
            {...aria("email")}
          />
          {err("email")}
          {!errors.email && emailHint && <p className="mt-1.5 text-[0.82rem] text-amber-600">{emailHint}</p>}
        </div>
        <div>
          <label htmlFor="industry" className="text-sm font-medium text-ink-900">
            Industry
          </label>
          <select id="industry" name="industry" defaultValue="" className={cls("industry")} onChange={() => validateField("industry")} {...aria("industry")}>
            <option value="" disabled>
              Select industry
            </option>
            {industryOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("industry")}
        </div>
        <div>
          <label htmlFor="interest" className="text-sm font-medium text-ink-900">
            Area of interest
          </label>
          <select
            id="interest"
            name="interest"
            defaultValue={defaultInterest && (interestOptions as readonly string[]).includes(defaultInterest) ? defaultInterest : ""}
            className={cls("interest")}
            onChange={() => validateField("interest")}
            {...aria("interest")}
          >
            <option value="" disabled>
              Select area
            </option>
            {interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("interest")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-medium text-ink-900">
            Brief description of requirements
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={4000}
            placeholder="E.g. the transformation you're planning, the architecture questions you face, and any timelines."
            className={cls("message")}
            onBlur={() => validateField("message")}
            {...aria("message")}
          />
          {err("message")}
        </div>

        {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-slate">
            <input
              type="checkbox"
              name="consent"
              className="mt-0.5 h-4 w-4 rounded border-line accent-brand-600"
              onChange={() => validateField("consent")}
              {...aria("consent")}
            />
            <span>
              I agree that EA-Folks may use these details to respond to my enquiry, as described in the{" "}
              <a href="/privacy" className="text-brand-700 underline underline-offset-2">
                privacy notice
              </a>
              .
            </span>
          </label>
          {err("consent")}
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {status.kind === "error" && (
          <div role="alert" className="mt-6 flex gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              {status.message}{" "}
              <a href={`mailto:${site.email}`} className="font-medium underline underline-offset-2">
                Email directly
              </a>
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
        >
          {status.kind === "sending" ? <LoaderCircle aria-hidden className="h-4 w-4 animate-spin" /> : <Send aria-hidden className="h-4 w-4" />}
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-xs text-ink-400">Sent over HTTPS · delivered via TLS-secured email</p>
      </div>
    </form>
  );
}
