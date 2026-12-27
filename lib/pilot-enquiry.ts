import { pilotEmail } from "./site";

export type PilotEnquiry = {
  name: string;
  email: string;
  company: string;
  operation: string;
};

export function pilotEmailDraft(enquiry: PilotEnquiry) {
  const subject = `Fleet routing pilot enquiry: ${enquiry.company.trim().replace(/[\r\n]+/g, " ")}`;
  const body = [
    `Name: ${enquiry.name.trim()}`,
    `Work email: ${enquiry.email.trim()}`,
    `Company: ${enquiry.company.trim()}`,
    "",
    "Fleet or dispatch workflow:",
    enquiry.operation.trim(),
  ].join("\n");

  return { recipient: pilotEmail, subject, body, href: `mailto:${pilotEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}
