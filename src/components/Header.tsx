import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRightIcon, ChevronDownIcon, MenuIcon, XIcon } from "lucide-react";
import { Logo } from "./Logo";
import { EASE_OUT } from "./Reveal";
import { navLinks, products } from "../data/siteContent";

const productDropdownItems = products.map((p) => ({
  label: p.title,
  href: p.href || "#/products",
}));

/** `green` matches the Sustainability page. */
export function Header({ green = false }: { green?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-all duration-300 ease-out ${
        scrolled
          ? `${green ? "bg-[#063d29]/90" : "bg-[#250742]/90"} py-3 shadow-lg shadow-purple-950/20 backdrop-blur-sm border-b border-white/10`
          : "bg-transparent py-5 lg:py-7"
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-12 text-white">
        <a
          href="#/"
          aria-label="Finster Carbon home"
          className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          <Logo />
        </a>

        {/* Center Pill Navbar */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7 rounded-full border border-white/30 bg-white/[0.04] px-7 py-2.5 backdrop-blur-sm shadow-sm">
            {navLinks.map((link) => {
              if (link.label === "Products") {
                return (
                  <li
                    key={link.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                    onFocus={(e) => e.target.matches(":focus-visible") && setProductsOpen(true)}
                    onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setProductsOpen(false)}
                  >
                    <a
                      href={link.href}
                      onClick={() => setProductsOpen(false)}
                      aria-expanded={productsOpen}
                      aria-haspopup="true"
                      className="inline-flex items-center gap-1.5 text-[14.5px] font-normal text-white/90 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white"
                    >
                      <span>{link.label}</span>
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          productsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </a>

                    <AnimatePresence>
                      {productsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: EASE_OUT }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50"
                        >
                          <div className="rounded-2xl border border-white/15 bg-[#1a0433]/95 backdrop-blur-md p-2 shadow-2xl shadow-purple-950/60">
                            {productDropdownItems.map((item) => (
                              <a
                                key={item.label}
                                href={item.href}
                                onClick={() => setProductsOpen(false)}
                                className="block rounded-xl px-3.5 py-2.5 text-sm text-white/90 hover:text-white transition-colors hover:bg-white/10"
                              >
                                {item.label}
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              }

              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14.5px] font-normal text-white/90 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#/contact"
            className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-white text-[#120224] pl-5 pr-2 py-1.5 text-[14px] font-medium shadow-md transition-all duration-200 hover:bg-[#a855f7] hover:text-white group"
          >
            <span>Contact us</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#120224] text-white transition-all duration-200 group-hover:bg-white group-hover:text-[#a855f7]">
              <ArrowUpRightIcon className="h-3.5 w-3.5 stroke-[2.25]" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white lg:hidden hover:bg-white/10 transition-colors"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            /* The header is transformed, so inset-0 would only fill the header bar */
            className="fixed inset-x-0 top-0 h-dvh z-50 flex flex-col bg-[#1e0538] px-6 py-6 text-white md:px-10 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10"
                aria-label="Close menu"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-14 flex-1">
              <ul className="space-y-3">
                {[...navLinks, { label: "Contact us", href: "#/contact" }].map(
                  (link, i) => {
                    if (link.label === "Products") {
                      return (
                        <motion.li
                          key={link.label}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: EASE_OUT,
                            delay: 0.05 + i * 0.04,
                          }}
                          className="border-b border-white/10"
                        >
                          <div className="flex items-center justify-between text-2xl font-medium tracking-tight text-white/90">
                            <a href={link.href} onClick={() => setOpen(false)} className="flex-1 py-3.5 hover:text-white">
                              {link.label}
                            </a>
                            <button
                              type="button"
                              onClick={() => setMobileProductsOpen((prev) => !prev)}
                              aria-expanded={mobileProductsOpen}
                              aria-label="Show all products"
                              className="grid h-11 w-11 place-items-center -mr-3 hover:text-white"
                            >
                              <ChevronDownIcon
                                className={`h-5 w-5 transition-transform duration-200 ${
                                  mobileProductsOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>

                          <AnimatePresence>
                            {mobileProductsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: EASE_OUT }}
                                className="overflow-hidden pl-4 pb-3 space-y-1.5"
                              >
                                {productDropdownItems.map((item) => (
                                  <a
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="block py-2 text-base text-purple-200/85 hover:text-white"
                                  >
                                    {item.label}
                                  </a>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.li>
                      );
                    }

                    return (
                      <motion.li
                        key={link.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: EASE_OUT,
                          delay: 0.05 + i * 0.04,
                        }}
                      >
                        <a
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block border-b border-white/10 py-3.5 text-2xl font-medium tracking-tight text-white/90 hover:text-white"
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    );
                  }
                )}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
