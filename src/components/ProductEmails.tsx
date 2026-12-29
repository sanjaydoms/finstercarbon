import { Mail } from "lucide-react";

/** Direct addresses for one product, shown beside its enquiry form. */
export function ProductEmails({ emails }: { emails: string[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-base font-bold">Or email us directly</h3>
      <ul className="mt-3 space-y-2.5">
        {emails.map((email) => (
          <li key={email}>
            <a href={`mailto:${email}`} className="inline-flex items-center gap-3 text-base text-white underline-offset-4 hover:underline [overflow-wrap:anywhere]">
              <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
              {email}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
