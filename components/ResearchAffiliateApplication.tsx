"use client";
import { useState, type FormEvent } from "react";
// Public intake URL and publishable key; database reads are blocked by RLS.
const endpoint = process.env.NEXT_PUBLIC_LRAP_APPLICATION_ENDPOINT || "https://qxujqwxxeuuwwpkskdjh.supabase.co/functions/v1/lrap-apply";
const key = process.env.NEXT_PUBLIC_LRAP_PUBLISHABLE_KEY || "sb_publishable_SxPVv4v73sOgfgjsV8LMDg_PrjWmHbL";
const fields = [
  ["name", "Full name", "text", 120, "name"],
  ["email", "Email address", "email", 254, "email"],
  ["country", "Country of residence", "text", 100, "country-name"],
  ["region", "State / province / region", "text", 100, "address-level1"],
  ["education", "University / academic background", "text", 300, "organization"],
  ["availability", "Availability (hours and preferred schedule)", "text", 300, "off"],
] as const;
export function ResearchAffiliateApplication() {
  const [errorMessage, setErrorMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const enabled = !!endpoint && !!key;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || status === "sending" || status === "success") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries([...data.entries()].map(([k,v]) => [k, typeof v === "string" ? v.trim() : v]));
    setErrorMessage("");
    setStatus("sending");
    try {
      const response = await fetch(endpoint!, { method: "POST", headers: { "Content-Type": "application/json", apikey: key! }, body: JSON.stringify(payload), credentials: "omit", signal: AbortSignal.timeout(15000) });
      if (response.status === 429) { setErrorMessage("The submission limit has been reached. Please try again tomorrow."); setStatus("error"); return; }
      if (!response.ok) throw new Error("Submission failed");
      const result: unknown = await response.json();
      if (!result || typeof result !== "object" || !("accepted" in result) || result.accepted !== true) throw new Error("Submission not confirmed");
      form.reset();
      setStatus("success");
    } catch { setStatus("error"); }
  }
  return <form className="sales-form" onSubmit={submit}>
    {!enabled && <p className="field full" role="status">Online applications are not yet open. The secure application database is being configured. Please do not send personal application details until submissions open.</p>}
    {fields.map(([id,label,type,max,auto]) => <div className="field" key={id}><label htmlFor={"lrap-"+id}>{label}</label><input id={"lrap-"+id} name={id} type={type} maxLength={max} autoComplete={auto} required disabled={!enabled || status==="sending" || status==="success"} /></div>)}
    <div className="field full"><label htmlFor="lrap-stream">Research stream</label><select id="lrap-stream" name="stream" required disabled={!enabled || status==="sending"}><option value="">Select a stream</option><option value="mathematics">Applied mathematics</option><option value="computer-science">Computer science</option><option value="intelligence">Applied intelligence</option></select></div>
    <div className="field full"><label htmlFor="lrap-motivation">Research interests and motivation</label><textarea id="lrap-motivation" name="motivation" maxLength={3000} required disabled={!enabled || status==="sending"} /></div>
    <div className="field full"><label htmlFor="lrap-question">Proposed research question</label><textarea id="lrap-question" name="question" maxLength={2000} required disabled={!enabled || status==="sending"} /></div>
    <div hidden aria-hidden="true"><label htmlFor="lrap-website">Leave blank</label><input id="lrap-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <div className="field full"><label><input type="checkbox" name="unpaid_ack" value="yes" required disabled={!enabled || status==="sending"} /> I understand this is an unpaid educational affiliation where lawful, subject to eligibility, and not a job offer.</label></div>
    <div className="field full"><label><input type="checkbox" name="privacy_ack" value="yes" required disabled={!enabled || status==="sending"} /> I agree to the use of my application information for the selection process as described above.</label></div>
    <div className="field full"><button className="btn btn-dark" type="submit" disabled={!enabled || status==="sending" || status==="success"}>{status==="sending"?"Submitting…":status==="success"?"Submitted":"Submit application ↗"}</button>
    {status==="success" && <p role="status" className="form-note">Your application was received. Thank you for your interest.</p>}
    {status==="error" && <p role="alert" className="form-note">{errorMessage || "Submission could not be confirmed. Your answers remain on this page. Please try again later."}</p>}</div>
  </form>;
}
