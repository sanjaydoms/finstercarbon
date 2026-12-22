import { AlertCircle } from "lucide-react";

type Props = {
  tone: "light" | "dark";
  consent: boolean;
  onConsent: (v: boolean) => void;
  trap: string;
  onTrap: (v: string) => void;
  error: string;
};

/** Consent checkbox, hidden spam trap and error message shared by every lead form. */
export function LeadFormExtras({ tone, consent, onConsent, trap, onTrap, error }: Props) {
  const dark = tone === "dark";
  return (
    <>
      {/* Spam trap: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => onTrap(e.target.value)} />
        </label>
      </div>

      <label className={`flex items-start gap-3 text-xs leading-relaxed text-left ${dark ? "text-purple-200/80" : "text-[#4b3e5e]"}`}>
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => onConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[#7c3aed]"
        />
        <span>
          I agree to Finster Carbon storing my details and contacting me about this request, as described in the{" "}
          {/* New tab, so a half-filled form isn't lost */}
          <a href="#/privacy-policy" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:no-underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm text-left ${
            dark ? "bg-red-500/15 border border-red-400/30 text-red-200" : "bg-red-50 border border-red-200 text-red-800"
          }`}
        >
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </>
  );
}
