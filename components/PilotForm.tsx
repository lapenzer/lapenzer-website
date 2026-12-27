"use client";

import { useState, type FormEvent } from "react";
import { pilotEmailDraft } from "@/lib/pilot-enquiry";
import { pilotEmail } from "@/lib/site";

export function PilotForm() {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const enquiry = { name: field("name"), email: field("email"), company: field("company"), operation: field("operation") };

    if (!enquiry.name || !enquiry.email || !enquiry.company || !enquiry.operation) {
      setDraft("");
      setError("Complete all four fields to prepare your enquiry.");
      return;
    }

    const message = pilotEmailDraft(enquiry);
    setError("");
    setDraft(message.href);
    window.location.href = message.href;
  }

  return (
    <form className="pilot-form" onSubmit={prepare} aria-describedby="pilot-form-note">
      <div className="form-fields">
        <label htmlFor="pilot-name">Name<input id="pilot-name" name="name" autoComplete="name" maxLength={90} required /></label>
        <label htmlFor="pilot-company">Company<input id="pilot-company" name="company" autoComplete="organization" maxLength={100} required /></label>
        <label htmlFor="pilot-email">Work email<input id="pilot-email" name="email" type="email" autoComplete="email" maxLength={150} required /></label>
        <label htmlFor="pilot-operation">Fleet or dispatch workflow<textarea id="pilot-operation" name="operation" rows={4} maxLength={600} placeholder="Which routes would you like to evaluate?" required /></label>
      </div>
      <div className="site-actions"><button className="site-button button-primary" type="submit">Open email draft</button></div>
      <p className="form-note" id="pilot-form-note">Send the prepared enquiry from your email app, or write to <a href={`mailto:${pilotEmail}`}>{pilotEmail}</a>. Share a brief description of the operation so we can discuss scope and data access.</p>
      {error && <p className="form-result" role="alert">{error}</p>}
      {draft && <p className="form-result" role="status">Your enquiry is prepared. <a href={draft}>Open the prepared draft again</a>.</p>}
      <noscript><p className="form-note">Contact LAPENZER by email to request a pilot.</p></noscript>
    </form>
  );
}
