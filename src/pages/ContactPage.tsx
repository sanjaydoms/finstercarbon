import { useState } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, CheckCircle2, Send, Building } from "lucide-react";
import { Reveal, SectionRise } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { images } from "../data/siteContent";
import { useLeadForm } from "../lib/leads";
import { LeadFormExtras } from "../components/LeadFormExtras";

export function ContactPage() {
  const lead = useLeadForm("Contact page");
  const submitted = lead.status === "sent";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "Recovered Carbon Black (rCB)",
    enquiryType: "Technical Specification & Certificate of Analysis",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lead.send({
      name: formData.name,
      email: formData.email,
      company: formData.company,
      product: formData.product,
      enquiryType: formData.enquiryType,
      message: formData.message,
    });
  };

  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION                                               */}
      {/* ============================================================== */}
      <section className="relative min-h-[70vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
        <img
          src={images.cta}
          alt="Finster Carbon Contact"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-[#120224]/85 to-[#120224]/50" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">CONNECT WITH FINSTER</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
                Let&apos;s Create Something That{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                  Moves Industry Forward.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-purple-200/80 max-w-2xl font-light">
                Looking for recovered carbon black, tyre pyrolysis oil or sustainable material solutions? Our technical engineering team is ready to review your requirements.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8">
                <a
                  href="#form"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#7c3aed] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#6d28d9] transition-all duration-300 shadow-lg shadow-purple-600/30"
                >
                  <span>Send an Enquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. CONTACT INFO & 03. ENQUIRY FORM                            */}
      {/* ============================================================== */}
      <SectionRise className="relative py-24 sm:py-32 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Direct Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <Reveal>
                  <SectionLabel tone="dark">DIRECT INQUIRIES</SectionLabel>
                </Reveal>
                <Reveal delay={0.06}>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#240643]">
                    Let&apos;s Talk Business.
                  </h2>
                </Reveal>
                <p className="mt-4 text-base text-[#4b3e5e] leading-relaxed">
                  For product technical discussions, batch testing samples, off-take agreements, and circular supply chain partnerships:
                </p>

                <div className="mt-10 space-y-6">
                  {/* Business Email */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-[#7c3aed]/10 text-[#7c3aed] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Business Enquiries</span>
                      <a href="mailto:bp@finstercarbon.com" className="block text-base font-bold text-[#240643] hover:text-[#7c3aed] transition-colors mt-0.5">
                        bp@finstercarbon.com
                      </a>
                      <a href="mailto:info@finstercarbon.com" className="block text-sm text-[#4b3e5e] hover:text-[#7c3aed] transition-colors">
                        info@finstercarbon.com
                      </a>
                    </div>
                  </div>

                  {/* Telephone */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-[#7c3aed]/10 text-[#7c3aed] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Telephone &amp; Desk</span>
                      <a href="tel:+919967517738" className="block text-base font-bold text-[#240643] hover:text-[#7c3aed] transition-colors mt-0.5">
                        +91 99675 17738
                      </a>
                      <p className="text-xs text-[#4b3e5e]">Mon – Fri, 09:00 – 18:00 IST</p>
                    </div>
                  </div>

                  {/* Registered Corporate Office */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-[#7c3aed]/10 text-[#7c3aed] shrink-0">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Registered Office</span>
                      <p className="text-sm font-semibold text-[#240643] mt-0.5">Finster Black Private Limited</p>
                      <p className="text-xs text-[#4b3e5e]">Mumbai, Maharashtra, India</p>
                    </div>
                  </div>

                  {/* Manufacturing Plant Address */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-[#7c3aed]/10 text-[#7c3aed] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Manufacturing Complex</span>
                      <p className="text-sm font-semibold text-[#240643] mt-0.5">M/s. Finster Black Pvt. Ltd.</p>
                      <p className="text-xs text-[#4b3e5e]">New Era Warehousing and Industrial Complex, Village Vanivali/Lohop, Tal-Khalapur, Dist-Raigad</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 rounded-2xl bg-[#faf9fc] border border-[#240643]/8">
                <span className="text-xs font-mono uppercase font-bold text-[#7c3aed]">Laboratory Testing Samples</span>
                <p className="mt-1.5 text-xs text-[#4b3e5e] leading-relaxed">
                  We supply 5kg to 25kg certified laboratory trial batches of rCB and TPO upon formal commercial evaluation request.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive B2B Form */}
            <div className="lg:col-span-7">
              <div id="form" className="scroll-mt-24 rounded-[32px] bg-[#faf9fc] p-8 sm:p-12 border border-[#240643]/10 shadow-xl">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#7c3aed]">
                  COMMERCIAL &amp; TECHNICAL ENQUIRY
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#240643]">
                  Tell Us What You Need.
                </h3>
                <p className="mt-2 text-sm text-[#4b3e5e]">
                  Share your manufacturing requirements and our chemical engineers will review your specs.
                </p>

                {submitted ? (
                  <div className="mt-8 p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h4 className="mt-4 text-xl font-bold text-emerald-900">Enquiry Received Successfully</h4>
                    <p className="mt-2 text-sm text-emerald-800">
                      Thank you for contacting Finster Carbon. A technical representative will review your request and get in touch within 24 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        lead.reset();
                        setFormData({ ...formData, message: "" });
                      }}
                      className="mt-6 px-6 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative mt-8 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono uppercase font-semibold text-[#240643] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Dr. / Mr. / Ms. Full Name"
                          className="w-full rounded-xl bg-white border border-[#240643]/15 px-4 py-3 text-sm text-[#240643] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase font-semibold text-[#240643] mb-1.5">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full rounded-xl bg-white border border-[#240643]/15 px-4 py-3 text-sm text-[#240643] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono uppercase font-semibold text-[#240643] mb-1.5">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Organization or Manufacturing Group"
                          className="w-full rounded-xl bg-white border border-[#240643]/15 px-4 py-3 text-sm text-[#240643] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase font-semibold text-[#240643] mb-1.5">
                          Interested Material *
                        </label>
                        <select
                          value={formData.product}
                          onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                          className="w-full rounded-xl bg-white border border-[#240643]/15 px-4 py-3 text-sm text-[#240643] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                        >
                          <option>Recovered Carbon Black (rCB)</option>
                          <option>Tyre Pyrolysis Oil (TPO)</option>
                          <option>Crumb Rubber</option>
                          <option>Black Masterbatch</option>
                          <option>Steel Shots</option>
                          <option>Multiple / Other Secondary Feeds</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase font-semibold text-[#240643] mb-1.5">
                        Enquiry Type
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full rounded-xl bg-white border border-[#240643]/15 px-4 py-3 text-sm text-[#240643] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                      >
                        <option>Technical Specification &amp; Certificate of Analysis</option>
                        <option>Laboratory Sample Testing Request</option>
                        <option>Commercial Quote &amp; Annual Off-Take Volumes</option>
                        <option>Long-Term Circular Supply Chain Partnership</option>
                        <option>General Corporate Discussion</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase font-semibold text-[#240643] mb-1.5">
                        Message / Application Details
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Provide details about your current material specifications, volume requirements, or testing requirements..."
                        className="w-full rounded-xl bg-white border border-[#240643]/15 px-4 py-3 text-sm text-[#240643] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                      />
                    </div>

                    <LeadFormExtras
                      tone="light"
                      consent={lead.consent}
                      onConsent={lead.setConsent}
                      trap={lead.trap}
                      onTrap={lead.setTrap}
                      error={lead.error}
                    />

                    <button
                      type="submit"
                      disabled={lead.status === "sending"}
                      className="w-full py-4 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] disabled:opacity-60 disabled:cursor-wait text-white text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2"
                    >
                      <span>{lead.status === "sending" ? "Sending…" : "Send Enquiry"}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </SectionRise>

      {/* ============================================================== */}
      {/* 04. LOCATION & FACILITY                                        */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#0e011a] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#c084fc]">
                OUR OPERATIONS &bull; REACH
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Strategically Positioned to Serve Global Heavy Industry.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-purple-200/80 leading-relaxed font-light">
                Our Khalapur manufacturing complex is located adjacent to Mumbai&apos;s primary industrial corridor and deep-water container ports (JNPT), providing direct logistical access to domestic compounders and global export markets.
              </p>

              <div className="mt-8 space-y-3 text-sm text-purple-200/90 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c084fc]" />
                  <span>Direct highway link to Mumbai &amp; Pune industrial manufacturing hubs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c084fc]" />
                  <span>Proximity to JNPA / Nhava Sheva port for international container exports</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c084fc]" />
                  <span>Dedicated industrial power, weighbridges, and bulk liquid handling berths</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-zinc-900">
                <img
                  src="/images/plant/admin-building.webp"
                  alt="Finster Carbon administrative building, Khalapur plant"
                  className="w-full h-full object-cover object-[center_62%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent sm:via-black/30 flex flex-col justify-end p-6">
                  <span className="text-xs font-mono text-purple-100 font-bold">KHALAPUR PLANT</span>
                  <p className="text-sm text-white font-semibold mt-1">New Era Warehousing and Industrial Complex, Village Vanivali/Lohop, Tal-Khalapur, Dist-Raigad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 05. FINAL CTA                                                  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-28 bg-[#7c3aed] text-white text-center">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Every Great Material Partnership Starts With a Conversation.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-purple-100 max-w-xl mx-auto">
            Talk to Finster Carbon today to accelerate your circular transition.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="mailto:bp@finstercarbon.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-[#160226] hover:bg-purple-50 transition-all duration-300 shadow-xl"
            >
              <span>Email Technical Team Directly</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
