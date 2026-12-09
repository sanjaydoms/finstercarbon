import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Quote, ArrowRight, CheckCircle2 } from "lucide-react";
import { testimonials } from "../data/siteContent";
import { Reveal } from "./Reveal";

export function Testimonials() {
  const [selectedLeaderIndex, setSelectedLeaderIndex] = useState<number | null>(null);

  // Selected leader for modal view
  const activeLeader =
    selectedLeaderIndex !== null ? testimonials[selectedLeaderIndex] : null;

  const handlePrev = () => {
    if (selectedLeaderIndex === null) return;
    setSelectedLeaderIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : (prev as number) - 1
    );
  };

  const handleNext = () => {
    if (selectedLeaderIndex === null) return;
    setSelectedLeaderIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : (prev as number) + 1
    );
  };

  return (
    <section
      id="testimonials"
      className="relative w-full scroll-mt-28 bg-[#ffffff] text-[#160226] overflow-hidden py-16 sm:py-20 lg:py-28 select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* ========================================================================= */}
        {/* 2. DESKTOP 9-COLUMN AMPHITHEATER CANOPY (>= 1024px)                       */}
        {/* ========================================================================= */}
        <div className="hidden lg:grid grid-cols-9 gap-3 xl:gap-5 items-start relative min-h-[640px]">
          {/* COLUMN 1 (Far Left Flank) */}
          <div className="flex flex-col gap-4 xl:gap-5">
            <div className="h-16" aria-hidden="true" />
            {/* Leader 0: Dr. Rajesh Malhotra */}
            <LeaderCard
              leader={testimonials[0]}
              aspect="aspect-[3/4]"
              delay={0}
              onSelect={() => setSelectedLeaderIndex(0)}
            />
            {/* Leader 1: Sunita Rao */}
            <LeaderCard
              leader={testimonials[1]}
              aspect="aspect-[4/5]"
              delay={0.08}
              onSelect={() => setSelectedLeaderIndex(1)}
            />
          </div>

          {/* COLUMN 2 (Left Mid Flank) */}
          <div className="flex flex-col gap-4 xl:gap-5 pt-8 xl:pt-10">
            {/* Leader 2: Ajay Piramal */}
            <LeaderCard
              leader={testimonials[2]}
              aspect="aspect-[3/4]"
              delay={0.12}
              onSelect={() => setSelectedLeaderIndex(2)}
            />
            {/* Leader 9: S. D. Shibulal */}
            <LeaderCard
              leader={testimonials[9]}
              aspect="aspect-square"
              delay={0.2}
              onSelect={() => setSelectedLeaderIndex(9)}
            />
          </div>

          {/* COLUMN 3 (Left Arch Shoulder) */}
          <div className="flex flex-col gap-4">
            <div className="h-20" aria-hidden="true" />
            {/* Leader 6: CP Gurnani */}
            <LeaderCard
              leader={testimonials[6]}
              aspect="aspect-square"
              delay={0.15}
              onSelect={() => setSelectedLeaderIndex(6)}
            />
          </div>

          {/* COLUMN 4 (Center-Left High) */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="h-14" aria-hidden="true" />
            {/* Leader 10: Rajan Bharti Mittal */}
            <LeaderCard
              leader={testimonials[10]}
              aspect="aspect-[3/4]"
              delay={0.1}
              onSelect={() => setSelectedLeaderIndex(10)}
            />
          </div>

          {/* COLUMN 5 (Center Apex - Sunil Kant Munjal in suit & tie) */}
          <div className="flex flex-col gap-4">
            <LeaderCard
              leader={testimonials[4]}
              aspect="aspect-[3/4]"
              delay={0.05}
              onSelect={() => setSelectedLeaderIndex(4)}
            />
          </div>

          {/* COLUMN 6 (Center-Right High) */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="h-14" aria-hidden="true" />
            {/* Leader 5: Indra Nooyi */}
            <LeaderCard
              leader={testimonials[5]}
              aspect="aspect-[3/4]"
              delay={0.14}
              onSelect={() => setSelectedLeaderIndex(5)}
            />
          </div>

          {/* COLUMN 7 (Right Arch Shoulder) */}
          <div className="flex flex-col gap-4">
            <div className="h-20" aria-hidden="true" />
            {/* Leader 3: Naina Lal Kidwai */}
            <LeaderCard
              leader={testimonials[3]}
              aspect="aspect-[4/5]"
              delay={0.18}
              onSelect={() => setSelectedLeaderIndex(3)}
            />
          </div>

          {/* COLUMN 8 (Right Mid Flank) */}
          <div className="flex flex-col gap-4 xl:gap-5 pt-8 xl:pt-10">
            {/* Leader 7: Mallika Srinivasan */}
            <LeaderCard
              leader={testimonials[7]}
              aspect="aspect-[3/4]"
              delay={0.16}
              onSelect={() => setSelectedLeaderIndex(7)}
            />
            {/* Leader 8: Arundhati Bhattacharya */}
            <LeaderCard
              leader={testimonials[8]}
              aspect="aspect-[4/5]"
              delay={0.24}
              onSelect={() => setSelectedLeaderIndex(8)}
            />
          </div>

          {/* COLUMN 9 (Far Right Flank) */}
          <div className="flex flex-col gap-4 xl:gap-5">
            <div className="h-16" aria-hidden="true" />
            {/* Leader 11: Kiran Mazumdar-Shaw */}
            <LeaderCard
              leader={testimonials[11]}
              aspect="aspect-[3/4]"
              delay={0.22}
              onSelect={() => setSelectedLeaderIndex(11)}
            />
          </div>

          {/* ========================================================================= */}
          {/* CENTER HERO BLOCK (Cradled between Columns 1-2 on left and 8-9 on right)  */}
          {/* ========================================================================= */}
          <div className="col-start-3 col-span-5 flex flex-col items-center text-center pt-8 pb-4 z-20">
            {/* Eyebrow Pill Badge */}
            <Reveal delay={0.05}>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-zinc-100/95 border border-zinc-200/80 text-xs font-semibold tracking-wide text-zinc-700 shadow-sm">
                <span>Testimonials</span>
              </div>
            </Reveal>

            {/* Main 2-Line Headline */}
            <Reveal delay={0.1}>
              <h2 className="mt-5 text-4xl sm:text-5xl xl:text-[3.85rem] font-extrabold tracking-tight text-[#160226] leading-[1.08]">
                Trusted by leaders
                <br />
                <span className="text-[#968fa3] font-bold">from various industries</span>
              </h2>
            </Reveal>

            {/* Supporting Subtitle tailored to Finster Carbon */}
            <Reveal delay={0.15}>
              <p className="mt-5 text-base sm:text-lg text-[#524467] max-w-xl mx-auto leading-relaxed font-normal">
                Learn why global industrial leaders and manufacturers trust
                Finster Carbon to power their circular material transition.
              </p>
            </Reveal>

            {/* CTA Pill Button (Vibrant Purple Pill matching the reference) */}
            <Reveal delay={0.2}>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSelectedLeaderIndex(0)}
                  className="inline-flex items-center gap-3 pl-7 pr-3 py-2 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-medium tracking-wide transition-all duration-300 shadow-lg shadow-purple-600/25 active:scale-95 group"
                >
                  <span>Read Success Stories</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2B. MOBILE & TABLET RESPONSIVE VIEW (< 1024px)                            */}
        {/* ========================================================================= */}
        <div className="lg:hidden flex flex-col items-center">
          {/* Top Swipeable Clean Photo Cloud */}
          <div className="w-full overflow-x-auto pb-6 pt-2 scrollbar-none no-scrollbar">
            <div className="flex items-center gap-3.5 sm:gap-4 px-2 w-max">
              {testimonials.map((item, idx) => (
                <button
                  key={`mobile-leader-${item.id}`}
                  onClick={() => setSelectedLeaderIndex(idx)}
                  className="group relative flex-shrink-0 w-28 sm:w-36 text-left focus:outline-none"
                  aria-label={`View story from ${item.author}`}
                >
                  <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-md border border-black/5 bg-zinc-100 transition-transform duration-300 group-hover:scale-105 active:scale-95">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-2.5 opacity-90 group-hover:opacity-100">
                      <span className="text-[11px] font-bold text-white leading-tight line-clamp-1">
                        {item.author}
                      </span>
                      <span className="text-[9px] font-mono text-purple-200 leading-tight mt-0.5 line-clamp-1">
                        {item.company}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Central Content on Mobile */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto mt-6 px-2">
            <Reveal delay={0.05}>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-zinc-100/90 border border-zinc-200/80 text-xs font-semibold tracking-wide text-zinc-700 shadow-sm">
                <span>Testimonials</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#160226] leading-[1.1]">
                Trusted by leaders
                <br />
                <span className="text-[#968fa3] font-bold">from various industries</span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-4 text-sm sm:text-base text-[#524467] leading-relaxed">
                Learn why global industrial leaders and manufacturers trust
                Finster Carbon to power their circular material transition.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <button
                type="button"
                onClick={() => setSelectedLeaderIndex(0)}
                className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-semibold tracking-wide transition-all duration-300 shadow-md shadow-purple-600/30 active:scale-95 group"
              >
                <span>Read Success Stories</span>
                <span className="text-base transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE SUCCESS STORIES MODAL                                      */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeLeader && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Customer Success Story"
          >
            {/* Click backdrop to close */}
            <div
              className="absolute inset-0"
              onClick={() => setSelectedLeaderIndex(null)}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-zinc-100 z-10 overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#160226] via-[#7c3aed] to-[#c084fc]" />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedLeaderIndex(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                {/* Leader Photo & Metric Pill */}
                <div className="shrink-0 flex flex-col items-center">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shadow-lg border border-zinc-100">
                    <img
                      src={activeLeader.avatar}
                      alt={activeLeader.author}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Impact Metric */}
                  <div className="mt-3 text-center px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-100 w-full">
                    <span className="text-sm font-bold text-[#7c3aed] block leading-none">
                      {activeLeader.metric}
                    </span>
                    <span className="text-[10px] font-mono text-[#584a70] uppercase tracking-wider block mt-0.5">
                      {activeLeader.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-purple-100/70 text-[#7c3aed]">
                      {activeLeader.industry}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> Verified Partner
                    </span>
                  </div>

                  <Quote className="w-7 h-7 text-[#7c3aed]/30 -mb-1" />

                  <p className="text-base sm:text-lg text-[#1e0538] font-medium leading-relaxed mt-1">
                    "{activeLeader.quote}"
                  </p>

                  <div className="mt-5 pt-4 border-t border-zinc-100">
                    <h4 className="text-base font-bold text-[#160226]">
                      {activeLeader.author}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#675a7c]">
                      {activeLeader.role} &middot;{" "}
                      <span className="font-semibold text-[#160226]">
                        {activeLeader.company}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Navigation Footer */}
              <div className="mt-8 pt-5 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-400">
                  Story {(selectedLeaderIndex ?? 0) + 1} of {testimonials.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-2 rounded-full border border-zinc-200 hover:bg-zinc-100 text-zinc-700 transition-colors"
                    aria-label="Previous story"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-2 rounded-full border border-zinc-200 hover:bg-zinc-100 text-zinc-700 transition-colors"
                    aria-label="Next story"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedLeaderIndex(null)}
                    className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#160226] hover:bg-[#7c3aed] text-white text-xs font-semibold tracking-wide transition-colors"
                  >
                    <span>Connect with Team</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/**
 * Individual Leader Card Component
 * Clean photographic card matching the reference image.
 * No dark text overlays baked on.
 * Smooth 3D hover elevation and gentle organic bobbing.
 */
interface LeaderCardProps {
  leader?: (typeof testimonials)[0];
  aspect: string;
  delay: number;
  onSelect: () => void;
}

function LeaderCard({
  leader,
  aspect,
  delay,
  onSelect,
}: LeaderCardProps) {
  if (!leader) return null;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative w-full ${aspect} rounded-2xl xl:rounded-3xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition-all duration-300 cursor-pointer shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.12)] hover:-translate-y-1 hover:scale-[1.02]`}
      aria-label={`View story from ${leader.author}`}
    >
      {/* Crisp Photographic Portrait */}
      <img
        src={leader.avatar}
        alt={leader.author}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {/* Subtle border ring */}
      <div className="absolute inset-0 rounded-2xl xl:rounded-3xl border border-black/[0.06] pointer-events-none" />
    </motion.button>
  );
}
