import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  faqs,
  hours,
  packageBySlug,
} from "../data";
import { IconCheck, IconChevron, IconPhone, IconWarning } from "./Icons";

export function DocumentTitle({ title, full = false }: { title: string; full?: boolean }) {
  useEffect(() => {
    document.title = full ? title : `${title} — American ATV Adventures`;
  }, [title, full]);
  return null;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
}) {
  return (
    <header className={`section-heading ${light ? "is-light" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "light" : ""}`}>{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}

export function PolicySection() {
  return (
    <section className="section policy" id="policy">
      <div className="container">
        <div className="policy-intro">
          <p className="policy-badge">
            <IconWarning /> Zero-tolerance policy
          </p>
          <SectionHeading
            title={
              <>
                Safety & conduct is our <span className="accent-red">#1 priority</span>
              </>
            }
            text="We want a safe, enjoyable ride for every guest and every guide. Alcohol, drugs, harassment, refused safety gear, and reckless riding end the tour with no refund."
          />
        </div>
        <div className="policy-layout">
          <article className="policy-feature">
            <p className="chip chip-light">Strictly enforced</p>
            <h3>No alcohol or drugs</h3>
            <p>
              Absolutely no alcohol or drug use before or during any ATV tour. Anyone suspected of being
              under the influence is removed immediately <strong>without a refund</strong>.
            </p>
            <ul className="chips">
              <li>No alcohol</li>
              <li>No drugs</li>
              <li>No exceptions</li>
            </ul>
          </article>
          <div className="policy-side">
            <article className="policy-card">
              <h3>Respectful conduct</h3>
              <p>
                Harassment, aggressive behavior, or disrespect toward staff, other guests, or the land ends
                the tour immediately. No refund.
              </p>
            </article>
            <article className="policy-card">
              <h3>Safety gear required</h3>
              <p>
                Wear the helmet and goggles we provide for the whole ride. Refusing the gear means you do
                not ride, and you do not get a refund.
              </p>
            </article>
            <article className="policy-card">
              <h3>Reckless operation</h3>
              <p>
                No stunts, racing, or intentional collisions. Violators are banned from future tours.
              </p>
            </article>
          </div>
        </div>
        <aside className="violation">
          <h3>Violation = immediate termination</h3>
          <p>
            A violation ends the tour without a refund. Depending on how serious it is, law enforcement may
            be contacted. Booking means you agree to these rules.
          </p>
        </aside>
      </div>
    </section>
  );
}

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.q}</span>
                <IconChevron />
              </button>
            </h3>
            <div className="faq-answer">
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function HoursList({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ul className={`hours-list ${tone}`}>
      {hours.map((row) => (
        <li key={row.day}>
          <span>{row.day}</span>
          <span className={row.time === "Closed" ? "closed" : ""}>{row.time}</span>
        </li>
      ))}
    </ul>
  );
}

export function GroupCallout() {
  return (
    <aside className="group-callout">
      <div>
        <h2>Parties of 4 or more</h2>
        <p>Call or send a message. We’ll find a time that fits the whole group.</p>
      </div>
      <div className="hero-actions">
        <a className="btn btn-white" href={PHONE_HREF}>
          <IconPhone /> Call {PHONE_DISPLAY}
        </a>
        <Link className="btn btn-outline" to="/contact">
          Contact Us
        </Link>
      </div>
    </aside>
  );
}

export function CtaBand() {
  return (
    <section className="section tight">
      <div className="container">
        <div className="cta-band">
          <h2>Ready for your adventure?</h2>
          <p>Call, email, or send a request. We’ll confirm the date, the ATVs, and the deposit.</p>
          <div className="hero-actions center">
            <Link className="btn btn-orange" to="/contact">
              Book Your Tour
            </Link>
            <Link className="btn btn-outline" to="/tours">
              View All Tours
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

type Fields = {
  name: string;
  date: string;
  email: string;
  phone: string;
  groupSize: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Enter your name.";
  if (!fields.date) errors.date = "Choose the date you want to ride.";
  else if (fields.date < todayIso()) errors.date = "That date has already passed.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email so we can reply.";
  }
  const digits = fields.phone.replace(/\D/g, "");
  if (fields.phone.trim() && digits.length < 10) {
    errors.phone = "Enter a 10-digit phone number, or leave this blank.";
  }
  const size = Number(fields.groupSize);
  if (!fields.groupSize || size < 1 || size > 8) errors.groupSize = "Choose a group size from 1 to 8.";
  if (fields.message.length > 800) errors.message = "Keep the message under 800 characters.";
  return errors;
}

function requestText(fields: Fields, tourLabel: string | null) {
  return [
    tourLabel ? `Tour: ${tourLabel}` : null,
    `Name: ${fields.name.trim()}`,
    `Date: ${formatDate(fields.date)}`,
    `Email: ${fields.email.trim()}`,
    `Phone: ${fields.phone.trim() || "(not provided)"}`,
    `Group size: ${fields.groupSize}`,
    fields.message.trim() ? `Message: ${fields.message.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

export function BookingForm() {
  const [params] = useSearchParams();
  const selected = packageBySlug(params.get("tour"));
  const [fields, setFields] = useState<Fields>({
    name: "",
    date: "",
    email: "",
    phone: "",
    groupSize: selected ? String(selected.slug === "one" ? 1 : selected.slug === "two" ? 2 : 3) : "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<Fields | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    document.querySelector(".confirm")?.scrollIntoView({ block: "start" });
  }, [submitted]);

  const tourLabel = selected ? `${selected.title} · $${selected.price}` : null;

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(first)?.focus();
      return;
    }
    setCopied(false);
    setSubmitted(fields);
  }

  if (submitted) {
    const body = requestText(submitted, tourLabel);
    const mailto = `${EMAIL_HREF}?subject=${encodeURIComponent(
      `ATV ride request — ${submitted.name.trim()} — ${submitted.date}`,
    )}&body=${encodeURIComponent(`${body}\n\nSent from the American ATV Adventures website.`)}`;
    return (
      <div className="confirm" role="status">
        <p className="eyebrow">Request ready</p>
        <h2>Thanks, {submitted.name.trim().split(" ")[0]}.</h2>
        <p>
          This is not a confirmed reservation yet. Call or email the shop with these details and we’ll
          confirm the date, the ATVs, and the $250 deposit.
        </p>
        <dl className="summary">
          {tourLabel && (
            <div>
              <dt>Tour</dt>
              <dd>{tourLabel}</dd>
            </div>
          )}
          <div>
            <dt>Date</dt>
            <dd>{formatDate(submitted.date)}</dd>
          </div>
          <div>
            <dt>Group</dt>
            <dd>
              {submitted.groupSize} {submitted.groupSize === "1" ? "rider" : "riders"}
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{submitted.email.trim()}</dd>
          </div>
          {submitted.phone.trim() && (
            <div>
              <dt>Phone</dt>
              <dd>{submitted.phone.trim()}</dd>
            </div>
          )}
          {submitted.message.trim() && (
            <div>
              <dt>Message</dt>
              <dd>{submitted.message.trim()}</dd>
            </div>
          )}
        </dl>
        <div className="hero-actions">
          <a className="btn btn-orange" href={PHONE_HREF}>
            Call {PHONE_DISPLAY}
          </a>
          <a className="btn btn-navy" href={mailto}>
            Email this request
          </a>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => {
              const clipboard = navigator.clipboard;
              if (!clipboard) {
                setCopied(false);
                return;
              }
              void clipboard.writeText(body).then(
                () => setCopied(true),
                () => setCopied(false),
              );
            }}
          >
            {copied ? "Copied" : "Copy details"}
          </button>
        </div>
        <button type="button" className="text-button" onClick={() => setSubmitted(null)}>
          Edit request
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={onSubmit} noValidate data-testid="booking-form">
      {tourLabel && (
        <p className="tour-chip">
          You’re asking about the <strong>{tourLabel}</strong>
        </p>
      )}
      {Object.keys(errors).length > 0 && (
        <p className="form-alert" role="alert">
          Check the highlighted fields and try again.
        </p>
      )}
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={fields.name}
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name && (
            <p id="name-error" className="err">
              {errors.name}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="date">What date do you want to ride?</label>
          <input
            id="date"
            name="date"
            type="date"
            min={todayIso()}
            value={fields.date}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            onChange={(event) => update("date", event.target.value)}
          />
          {errors.date && (
            <p id="date-error" className="err">
              {errors.date}
            </p>
          )}
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={fields.email}
            maxLength={120}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email && (
            <p id="email-error" className="err">
              {errors.email}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(404) 555-0100"
            value={fields.phone}
            maxLength={30}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
            onChange={(event) => update("phone", event.target.value)}
          />
          <p id="phone-hint" className="hint">
            Optional. Calling is the fastest way to check a date.
          </p>
          {errors.phone && (
            <p id="phone-error" className="err">
              {errors.phone}
            </p>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="groupSize">Group size</label>
        <select
          id="groupSize"
          name="groupSize"
          value={fields.groupSize}
          aria-invalid={Boolean(errors.groupSize)}
          aria-describedby={errors.groupSize ? "group-error" : "group-hint"}
          onChange={(event) => update("groupSize", event.target.value)}
        >
          <option value="">Select</option>
          {Array.from({ length: 8 }, (_, i) => (
            <option key={i + 1} value={String(i + 1)}>
              {i + 1}
            </option>
          ))}
        </select>
        <p id="group-hint" className="hint">
          {Number(fields.groupSize) >= 4
            ? `Parties of 4 or more — call ${PHONE_DISPLAY} so we can line up enough ATVs.`
            : "1, 2, and 3 riders have set prices. 4 or more, call us."}
        </p>
        {errors.groupSize && (
          <p id="group-error" className="err">
            {errors.groupSize}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={800}
          value={fields.message}
          placeholder="Occasion, experience level, questions about the deposit…"
          aria-invalid={Boolean(errors.message)}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message && <p className="err">{errors.message}</p>}
      </div>
      <button type="submit" className="btn btn-navy">
        Send message
      </button>
      <p className="hint form-footnote">
        The shop confirms by phone or email. This page does not take payment. You can also call{" "}
        <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> or email <a href={EMAIL_HREF}>{EMAIL}</a>.
      </p>
    </form>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <IconCheck />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
