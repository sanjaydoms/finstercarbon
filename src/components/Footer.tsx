import type { ReactNode } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { contactDetails, footerLinks, products, socialLinks } from "../data/siteContent";

const linkClass =
  "text-white/75 transition-colors duration-200 ease-out hover:text-white focus-visible:outline-none focus-visible:text-white focus-visible:underline";

function Column({ title, green, className, children }: { title: string; green: boolean; className: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3 className={`text-[12.5px] font-bold tracking-[0.22em] uppercase ${green ? "text-emerald-300" : "text-[#c084fc]"}`}>{title}</h3>
      {children}
    </div>
  );
}

/** `green` matches the Sustainability page. */
export function Footer({ green = false }: { green?: boolean }) {
  const year = Math.max(2027, new Date().getFullYear());
  const icon = `mt-1 h-4 w-4 flex-shrink-0 ${green ? "text-emerald-300" : "text-[#c084fc]"}`;

  return (
    <footer className={`relative w-full overflow-hidden text-white ${green ? "bg-[#04170f]" : "bg-[#120224]"}`}>
      {/* Same brand texture as the section above, tinted for a dark background */}
      <div
        className={`absolute inset-0 pointer-events-none opacity-[0.07] ${green ? "bg-emerald-400" : "bg-[#a855f7]"}`}
        style={{
          maskImage: "url('/cta-texture.png')",
          maskSize: "150px auto",
          WebkitMaskImage: "url('/cta-texture.png')",
          WebkitMaskSize: "150px auto",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 pt-16 sm:pt-20">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Logo />
            <p className="mt-7 max-w-2xl text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-balance">
              Industrial innovation and resource recovery for a more circular future.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2.5" aria-label="Social media">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-white/15"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:gap-8">
          <Column title="Products" green={green} className="col-span-2 sm:col-span-1 lg:col-span-4">
            <ul className="mt-5 space-y-3 text-[15px]">
              {products.map((p) => (
                <li key={p.title}>
                  <a href={p.href} className={linkClass}>
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Company" green={green} className="col-span-2 sm:col-span-1 lg:col-span-3">
            <ul className="mt-5 space-y-3 text-[15px]">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title="Contact" green={green} className="col-span-2 lg:col-span-5">
            <address className="mt-5 space-y-4 text-[15px] not-italic">
              {["bp@finstercarbon.com", contactDetails.email].map((email) => (
                <a key={email} href={`mailto:${email}`} className={`flex w-fit gap-3 ${linkClass}`}>
                  <Mail className={icon} aria-hidden="true" />
                  {email}
                </a>
              ))}
              <a href={`tel:${contactDetails.phone.replace(/\s/g, "")}`} className={`flex w-fit gap-3 ${linkClass}`}>
                <Phone className={icon} aria-hidden="true" />
                {contactDetails.phone}
              </a>
              <a href={contactDetails.telephone.href} className={`flex w-fit gap-3 ${linkClass}`}>
                <Phone className={icon} aria-hidden="true" />
                {contactDetails.telephone.label}
              </a>
              {contactDetails.addresses.map((address) => (
                <div key={address.title} className="flex gap-3 leading-relaxed text-white/75">
                  <MapPin className={icon} aria-hidden="true" />
                  <p>
                    <span className="block font-semibold text-white">{address.title}</span>
                    {address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </address>
          </Column>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-sm text-white/65 lg:flex-row lg:items-center lg:justify-between">
          <p>© {year} Finster Carbon. All rights reserved.</p>
          <p className="text-white/50">
            Designed &amp; Developed by{" "}
            <a href="https://www.domsglobal.co/" target="_blank" rel="noopener" className={linkClass}>
              DOMS Global
            </a>
          </p>
          <div className="flex gap-6">
            <a href="#/privacy-policy" className={linkClass}>
              Privacy Policy
            </a>
            <a href="#/terms" className={linkClass}>
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
