"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { contactSchema, freeMailDomains, industryOptions, interestOptions, toFieldErrors, type FieldErrors } from "@/lib/contact-schema";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; interest: string } | { kind: "error"; message: string };

const field =
  "mt-2 w-full rounded-lg border bg-white px-4 py-3 text-[0.95rem] text-ink placeholder:text-mute/70 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";

/* Consultation enquiry form — the site's single point of contact.
   Client-side validation mirrors the server schema; the server is the
   source of truth and the form never reports success unless delivery
   succeeded. Spam protection: honeypot field and minimum fill time. */
export function ContactForm({ defaultInterest }: { defaultInterest?: string }) {
  const startedAt = useRef<number>(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [emailHint, setEmailHint] = useState("");
  const [interest, setInterest] = useState<string>(
    defaultInterest && (interestOptions as readonly string[]).includes(defaultInterest) ? defaultInterest : "",
  );
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const read = (form: HTMLFormElement) => {
    const f = new FormData(form);
    const industry = String(f.get("industry") || "");
    return {
      name: String(f.get("name") || ""),
      organization: String(f.get("organization") || ""),
      email: String(f.get("email") || ""),
      industry: industry || undefined,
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
    const r = contactSchema.safeParse(read(form));
    if (!r.success) {
      const fe = toFieldErrors(r.error);
      setErrors(fe);
      const order = ["interest", "name", "email", "organization", "industry", "message", "consent"] as const;
      const first = order.find((k) => fe[k]) ?? Object.keys(fe)[0];
      const el = form.elements.namedItem(first);
      (el instanceof RadioNodeList ? (el[0] as HTMLElement) : (el as HTMLElement | null))?.focus();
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
        setStatus({ kind: "sent", interest: r.data.interest });
        form.reset();
        setInterest("");
      } else if (body.error === "validation" && body.fields) {
        setErrors(body.fields);
        setStatus({ kind: "error", message: "Please correct the highlighted fields." });
      } else {
        setStatus({ kind: "error", message: body.message || "Something went wrong on our side. Your details are still here — please try again shortly." });
      }
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Check your connection and try again — your details are still here." });
    }
    setTimeout(() => statusRef.current?.focus(), 50);
  }

  if (status.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-hair bg-white p-8 outline-none sm:p-12">
        <CircleCheck aria-hidden className="h-9 w-9 text-brand" strokeWidth={1.5} />
        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight">Thank you. Your enquiry has been sent.</h2>
        <p className="mt-3 max-w-lg leading-relaxed text-ink-2">
          {status.interest && status.interest !== "Not sure yet" ? <>We&apos;ve received your enquiry about {status.interest}. </> : null}
          We&apos;ll reply to the email address you provided.
        </p>
        <ol className="mt-8 grid gap-4 border-t border-hair pt-6 text-sm text-mute sm:grid-cols-3">
          <li>
            <span className="block font-medium text-ink">1 · Review</span>We read your requirements.
          </li>
          <li>
            <span className="block font-medium text-ink">2 · Reply</span>We respond by email.
          </li>
          <li>
            <span className="block font-medium text-ink">3 · Conversation</span>If it helps, we arrange a call.
          </li>
        </ol>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-8 text-sm font-medium text-brand hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const cls = (k: keyof FieldErrors) => `${field} ${errors[k] ? "border-red-500/70" : "border-hair hover:border-mute/50"}`;
  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-red-700">
        <CircleAlert aria-hidden className="h-3.5 w-3.5" /> {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof FieldErrors) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-error` : undefined });
  const label = "text-sm font-medium text-ink";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-2xl border border-hair bg-white p-6 sm:p-10" aria-labelledby="form-title">
      <h2 id="form-title" className="font-display text-2xl font-semibold tracking-tight">
        Request a consultation
      </h2>
      <p className="mt-2 text-sm text-mute">Takes about two minutes. Fields marked optional can be left blank.</p>

      <fieldset className="mt-8" aria-describedby={errors.interest ? "interest-error" : undefined}>
        <legend className={label}>What would you like to discuss?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interestOptions.map((o) => (
            <label
              key={o}
              className={`cursor-pointer rounded-lg border px-3.5 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                interest === o ? "border-ink bg-ink text-white" : "border-hair text-ink-2 hover:border-mute/60 hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name="interest"
                value={o}
                checked={interest === o}
                onChange={() => {
                  setInterest(o);
                  setErrors((e) => ({ ...e, interest: undefined }));
                }}
                className="sr-only"
              />
              {o}
            </label>
          ))}
        </div>
        {err("interest")}
      </fieldset>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full name
          </label>
          <input id="name" name="name" autoComplete="name" className={cls("name")} onBlur={() => validateField("name")} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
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
              setEmailHint(domain && freeMailDomains.includes(domain) ? "A business address helps us respond in the right context." : "");
            }}
            {...aria("email")}
          />
          {err("email")}
          {!errors.email && emailHint && <p className="mt-1.5 text-[0.82rem] text-mute">{emailHint}</p>}
        </div>
        <div>
          <label htmlFor="organization" className={label}>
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
        <div>
          <label htmlFor="industry" className={label}>
            Industry <span className="font-normal text-mute">(optional)</span>
          </label>
          <select id="industry" name="industry" defaultValue="" className={cls("industry")} {...aria("industry")}>
            <option value="">Select industry</option>
            {industryOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {err("industry")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            What are you working on?
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={4000}
            placeholder="The transformation or decision ahead, the questions you face, and any timelines."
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
          <label className="flex items-start gap-3 text-sm text-ink-2">
            <input
              type="checkbox"
              name="consent"
              className="mt-0.5 h-4 w-4 rounded border-hair accent-[#055c9d]"
              onChange={() => validateField("consent")}
              {...aria("consent")}
            />
            <span>
              EA-Folks may use these details to respond to my enquiry, as described in the{" "}
              <a href="/privacy" className="text-brand underline underline-offset-2">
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
          <div role="alert" className="mt-6 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{status.message}</p>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hair pt-6">
        <p className="text-xs text-mute">Sent securely over an encrypted connection.</p>
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3.5 font-medium text-white transition-[background-color,transform] hover:bg-ink/85 active:scale-[0.98] disabled:opacity-60"
        >
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
          {status.kind === "sending" ? (
            <LoaderCircle aria-hidden className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          )}
        </button>
      </div>
    </form>
  );
}
