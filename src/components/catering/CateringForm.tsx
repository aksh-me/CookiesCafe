"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { TextField, SelectField, TextAreaField } from "@/components/ui/Field";

/**
 * Catering inquiry — validated locally, ready to wire to the booking
 * inbox/CRM integration at launch.
 */
export default function CateringForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    date: "",
    headcount: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!values.name.trim()) errs.name = "We'd love a name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      errs.email = "That email doesn't look quite right.";
    if (!values.type) errs.type = "What kind of gathering is it?";
    if (!values.date) errs.date = "A date helps us check the ovens.";
    if (!values.headcount) errs.headcount = "Rough is fine — we round up.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setDone(true);
  };

  if (done) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-chocolate/15 bg-parchment p-10 text-center"
      >
        <p className="display text-4xl" aria-hidden>
          🍪
        </p>
        <h3 className="display mt-4 text-3xl">Got it, {values.name.split(" ")[0]}.</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cocoa">
          Your inquiry is in the queue — we reply within one business day,
          usually faster. If it&apos;s urgent, call us and ask for June.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField
        id="cat-name"
        label="Your name"
        value={values.name}
        onChange={set("name")}
        autoComplete="name"
        error={errors.name}
      />
      <TextField
        id="cat-email"
        label="Email"
        type="email"
        value={values.email}
        onChange={set("email")}
        autoComplete="email"
        error={errors.email}
      />
      <TextField
        id="cat-phone"
        label="Phone (optional)"
        type="tel"
        value={values.phone}
        onChange={set("phone")}
        autoComplete="tel"
      />
      <SelectField
        id="cat-type"
        label="Event type"
        value={values.type}
        onChange={set("type")}
        error={errors.type}
      >
        <option value="">Choose…</option>
        <option>Office / meeting</option>
        <option>Birthday / celebration</option>
        <option>Wedding / big day</option>
        <option>School / community</option>
        <option>Something else entirely</option>
      </SelectField>
      <TextField
        id="cat-date"
        label="Event date"
        type="date"
        value={values.date}
        onChange={set("date")}
        error={errors.date}
      />
      <TextField
        id="cat-headcount"
        label="Headcount (roughly)"
        type="number"
        min={1}
        value={values.headcount}
        onChange={set("headcount")}
        error={errors.headcount}
      />
      <SelectField
        id="cat-budget"
        label="Budget band (optional)"
        value={values.budget}
        onChange={set("budget")}
      >
        <option value="">Prefer not to say</option>
        <option>Under $150</option>
        <option>$150 – $400</option>
        <option>$400 – $1,000</option>
        <option>$1,000+</option>
      </SelectField>
      <div className="sm:col-span-2">
        <TextAreaField
          id="cat-message"
          label="Tell us about it"
          value={values.message}
          onChange={set("message")}
          placeholder="The occasion, the vibe, any dietary needs, wild cookie ideas…"
        />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" arrow className="w-full sm:w-auto">
          Request a quote
        </Button>
        <p className="mt-3 text-xs text-cocoa">
          We reply within one business day. No deposits until the menu is agreed.
        </p>
      </div>
    </form>
  );
}
