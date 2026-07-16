"use client";

import { useState } from "react";

/**
 * Crumbs Club signup. Simulated locally for launch — swap the submit handler
 * for the email-platform integration (Mailchimp/Klaviyo) when ready.
 */
export default function NewsletterForm({ withName = false }: { withName?: boolean }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn't look quite right.");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <div role="status" className="rounded-2xl border border-chocolate/15 bg-cream/60 px-6 py-5">
        <p className="display text-xl">You&apos;re in{name ? `, ${name}` : ""}. 🍪</p>
        <p className="mt-1 text-sm text-cocoa">
          Show this at the counter for your free cookie — and watch your inbox
          for first taste of the seasonal menu.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        {withName && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First name"
            aria-label="First name"
            className="min-h-12 flex-1 rounded-full border border-chocolate/25 bg-white/70 px-5 text-sm placeholder:text-cocoa/60 focus:border-caramel focus:outline-none"
          />
        )}
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          aria-invalid={!!error}
          className="min-h-12 flex-[1.4] rounded-full border border-chocolate/25 bg-white/70 px-5 text-sm placeholder:text-cocoa/60 focus:border-caramel focus:outline-none"
        />
        <button type="submit" className="btn btn-primary">
          <span>Join free</span>
        </button>
      </div>
      {error && (
        <p className="text-xs text-berry" role="alert">
          {error}
        </p>
      )}
      <p className="text-xs text-cocoa/80">
        A free cookie on signup. One email a month, never more. Unsubscribe anytime.
      </p>
    </form>
  );
}
