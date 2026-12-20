"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { brand, budgets, mailto, plans, services } from "@/lib/site";
import { ArrowRight } from "./Icons";

type Status = "idle" | "sending" | "sent" | "emailed";

const PLAN_OPTIONS = [...plans.map((plan) => plan.name), "Not sure yet"] as const;

const auditIncludes = [
  "Website speed, mobile and conversion review",
  "Google Business Profile & local search check",
  "Ad account and tracking review (if you run ads)",
  "How you compare to your top 3 competitors",
  "A short list of fixes, in priority order",
] as const;

const readLead = (form: HTMLFormElement) => {
  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? "").trim();
  return {
    name: text("name"),
    business: text("business"),
    website: text("website"),
    email: text("email"),
    phone: text("phone"),
    plan: text("plan"),
    budget: text("budget"),
    services: data.getAll("services").map(String),
    message: text("message"),
  };
};

type Lead = ReturnType<typeof readLead>;

const leadEmailBody = (lead: Lead) =>
  [
    `Name: ${lead.name}`,
    `Business: ${lead.business || "—"}`,
    `Website: ${lead.website || "—"}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone || "—"}`,
    `Interested in: ${lead.plan || "—"}`,
    `Budget: ${lead.budget || "—"}`,
    `Services: ${lead.services.join(", ") || "—"}`,
    "",
    lead.message,
  ].join("\n");

const validate = (form: HTMLFormElement) => {
  const required = ["name", "email"].map((name) => form.elements.namedItem(name)).filter((el): el is HTMLInputElement => el instanceof HTMLInputElement);
  const invalid = required.filter((input) => input.value.trim() === "" || !input.checkValidity());
  required.forEach((input) => input.setAttribute("aria-invalid", String(invalid.includes(input))));
  invalid[0]?.focus();
  return invalid.length === 0;
};

export const Audit = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [plan, setPlan] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>("[data-plan]");
      if (trigger?.dataset.plan) setPlan(trigger.dataset.plan);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(form)) return;
    const lead = readLead(form);
    setStatus("sending");
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    }).catch(() => null);
    if (response?.ok) {
      setStatus("sent");
      return;
    }
    window.location.href = mailto(`Free audit request — ${lead.business || lead.name}`, leadEmailBody(lead));
    setStatus("emailed");
  };

  const finished = status === "sent" || status === "emailed";

  return (
    <section className="dark audit" id="audit" aria-labelledby="audit-title">
      <div className="wrap audit-grid">
        <div className="r">
          <p className="kicker">Free marketing audit</p>
          <h2 id="audit-title">
            Find out what&apos;s <span className="it">costing</span> you customers.
          </h2>
          <p className="lead">
            Tell us about your business. Within three business days you&apos;ll get a recorded walkthrough of your
            marketing — and what we&apos;d fix first. No obligation.
          </p>
          <ul className="audit-list">
            {auditIncludes.map((item, index) => (
              <li key={item}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form ref={formRef} className="form r" noValidate onSubmit={handleSubmit} aria-labelledby="form-title">
          {finished ? (
            <div className="done" aria-live="polite">
              <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="30" cy="30" r="28" />
                <path d="m19 31 7 7 15-16" />
              </svg>
              <h3>You&apos;re on the list.</h3>
              <p style={{ color: "var(--muted)", marginTop: 8 }}>
                {status === "sent"
                  ? "We'll be in touch within one business day to confirm the details."
                  : "Your email app should open with everything filled in — just hit send."}
              </p>
            </div>
          ) : (
            <>
              <h3 id="form-title">Request your audit</h3>
              <p>Takes about a minute. Fields marked * are required.</p>
              <div className="row">
                <div className="field">
                  <label htmlFor="name">Your name *</label>
                  <input id="name" name="name" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="business">Business</label>
                  <input id="business" name="business" autoComplete="organization" />
                </div>
              </div>
              <div className="row">
                <div className="field">
                  <label htmlFor="email">Email *</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="website">Current website</label>
                <input id="website" name="website" inputMode="url" placeholder="yourbusiness.com" />
              </div>
              <fieldset>
                <legend className="legend">What do you need help with?</legend>
                <div className="picks">
                  {services.map((service) => (
                    <span key={service.key}>
                      <input type="checkbox" name="services" id={`need-${service.key}`} value={service.title} />
                      <label htmlFor={`need-${service.key}`}>{service.title}</label>
                    </span>
                  ))}
                </div>
              </fieldset>
              <div className="row">
                <div className="field">
                  <label htmlFor="plan">Interested in</label>
                  <select id="plan" name="plan" value={plan} onChange={(event) => setPlan(event.target.value)}>
                    <option value="">Choose…</option>
                    {PLAN_OPTIONS.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="budget">Monthly budget</label>
                  <select id="budget" name="budget" defaultValue="">
                    <option value="">Choose…</option>
                    {budgets.map((budget) => (
                      <option key={budget}>{budget}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="message">Anything else?</label>
                <textarea id="message" name="message" placeholder="Goals, deadlines, what hasn't worked…" />
              </div>
              <button type="submit" className="btn btn-signal" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Get my free audit"} <ArrowRight />
              </button>
              <p className="form-note">
                Or email <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
};
