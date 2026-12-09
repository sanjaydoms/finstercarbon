/// <reference types="vite/client" />
import { useState } from "react";

// Google Apps Script web app URL (see lead-capture/SETUP.md).
const ENDPOINT = import.meta.env.VITE_LEADS_ENDPOINT as string | undefined;

export const FALLBACK_EMAIL = "bp@finstercarbon.com";

export type LeadFields = {
  name?: string;
  email: string;
  company?: string;
  phone?: string;
  product?: string;
  enquiryType?: string;
  grade?: string;
  volume?: string;
  message?: string;
  consent: string;
  website?: string; // spam trap
};

export async function submitLead(form: string, fields: LeadFields): Promise<void> {
  if (!ENDPOINT) {
    throw new Error(`Our enquiry form isn't connected yet. Please email ${FALLBACK_EMAIL}.`);
  }
  let ok = false;
  let message = "";
  try {
    // Sent as text/plain so the browser doesn't need a CORS preflight, which Apps Script can't answer.
    const res = await fetch(ENDPOINT, {
      method: "POST",
      body: JSON.stringify({ form, page: window.location.href, ...fields }),
    });
    const data = await res.json();
    ok = res.ok && data?.ok === true;
    message = data?.error ?? "";
  } catch {
    message = "";
  }
  if (!ok) {
    throw new Error(
      message || `Your details couldn't be sent. Check your connection and try again, or email ${FALLBACK_EMAIL}.`
    );
  }
  // For Google Analytics / Tag Manager conversion tracking, once added.
  (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", lead_form: form });
}

export type LeadStatus = "idle" | "sending" | "sent";

/** Form state for one lead form: status, error message, and a send function. */
export function useLeadForm(form: string) {
  const [status, setStatus] = useState<LeadStatus>("idle");
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");

  const send = async (fields: Omit<LeadFields, "consent" | "website">) => {
    setError("");
    setStatus("sending");
    try {
      await submitLead(form, { ...fields, consent: consent ? "Yes" : "No", website: trap });
      setStatus("sent");
    } catch (e) {
      setError((e as Error).message);
      setStatus("idle");
    }
  };

  const reset = () => {
    setStatus("idle");
    setError("");
    setConsent(false);
  };

  return { status, error, send, reset, consent, setConsent, trap, setTrap };
}
