import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { LineRise, Reveal } from "./Reveal";

interface VideoTile {
  src?: string;
  poster: string;
  alt: string;
  className: string;
  isVideo?: boolean;
}

const VIDEO_TILES: VideoTile[] = [
  // Tile 1: Hero Large Landscape (Cols 1-5, Rows 1-4 on Desktop) - STILL until plant footage is supplied
  {
    poster: "/images/infrastructure/infra-tyre-sorting.jpg",
    alt: "Stacks of used tyres",
    className: "col-span-12 md:col-span-6 lg:col-span-5 row-span-4",
    isVideo: false,
  },
  // Tile 2: Vertical Portrait (Cols 6-8, Rows 1-4 on Desktop) - STILL (plant photo)
  {
    poster: "/images/plant/processing-hall.webp",
    alt: "Inside the Finster Carbon processing hall",
    className: "col-span-6 md:col-span-6 lg:col-span-3 row-span-4",
    isVideo: false,
  },
  // Tile 3: Top-Right Landscape (Cols 9-12, Rows 1-2 on Desktop) - HIGH RES POSTER (Zero GPU decode penalty)
  {
    poster: "/images/plant/plant-exterior.webp",
    alt: "Finster Carbon plant exterior",
    className: "col-span-6 md:col-span-4 lg:col-span-4 row-span-2",
    isVideo: false,
  },
  // Tile 4: Mid-Right Technical Detail (Cols 9-12, Rows 3-4 on Desktop) - STILL until plant footage is supplied
  {
    poster: "/images/plant/finished-bags.webp",
    alt: "Pallets of packed Finster Carbon bags in the warehouse",
    className: "col-span-6 md:col-span-4 lg:col-span-4 row-span-2",
    isVideo: false,
  },
  // Tile 5: Bottom-Left Heavy Industrial (Cols 1-4, Rows 5-6 on Desktop) - VIDEO
  {
    src: "/videos/grid-2.mp4",
    poster: "/images/hero/grid-2.webp",
    alt: "Engineers inspecting industrial facility infrastructure",
    className: "col-span-6 md:col-span-4 lg:col-span-4 row-span-2",
    isVideo: true,
  },
  // Tile 6: Bottom-Center Material Transformation (Cols 5-9, Rows 5-6 on Desktop) - VIDEO
  {
    src: "/videos/grid-3-opt.mp4",
    poster: "/images/hero/grid-3-opt.webp",
    alt: "Advanced secondary material recovery and processing plant",
    className: "col-span-6 md:col-span-6 lg:col-span-5 row-span-2",
    isVideo: true,
  },
  // Tile 7: Bottom-Right Precision Systems (Cols 10-12, Rows 5-6 on Desktop) - VIDEO
  {
    src: "/videos/grid-5.mp4",
    poster: "/images/hero/grid-5.webp",
    alt: "Precision automated robotic machinery and operations",
    className: "col-span-12 md:col-span-6 lg:col-span-3 row-span-2",
    isVideo: true,
  },
];

export function HeroVideoGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // Performance: Pause all videos when hero scrolls out of view or tab is hidden
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        setInView(false);
      } else if (el) {
        const rect = el.getBoundingClientRect();
        setInView(rect.bottom > 0 && rect.top < window.innerHeight);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Finster Carbon Hero"
      className="relative w-full h-[100svh] min-h-[680px] max-h-[1200px] overflow-hidden bg-black select-none flex flex-col justify-between"
    >
      {/* ========================================================================= */}
      {/* 1. BACKGROUND: ARCHITECTURAL MOSAIC GRID (OPTIMIZED ZERO-LAG PLAYBACK)    */}
      {/* ========================================================================= */}
      <div
        className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black"
        aria-hidden="true"
      >
        {/* Responsive Grid Container */}
        <div className="w-full h-full grid grid-cols-12 grid-rows-6 gap-[2px] sm:gap-[3px] lg:gap-[4px] bg-black">
          {VIDEO_TILES.map((tile, idx) => (
            <VideoTileItem key={`tile-${idx}`} tile={tile} inView={inView} index={idx} />
          ))}
        </div>

        {/* Consolidated Single-Pass Cinematic Dark Overlay (Eliminates GPU Overdraw Lag) */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.85) 100%), linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 45%, rgba(0,0,0,0.85) 100%)",
          }}
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP SPACER                                                            */}
      {/* ========================================================================= */}
      <div className="h-20 sm:h-24 w-full pointer-events-none z-30" />

      {/* ========================================================================= */}
      {/* 3. FOREGROUND CONTENT (Centered Alignment)                               */}
      {/* ========================================================================= */}
      <div className="relative z-20 flex-1 flex flex-col justify-center items-center text-center px-6 sm:px-10 lg:px-16 xl:px-20 mx-auto max-w-[1440px] w-full pb-14 sm:pb-16 lg:pb-20">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          {/* H1 Headline */}
          <h1 className="font-extrabold tracking-tight text-white leading-[1.06] text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] xl:text-[5.5rem] text-center">
            <LineRise delay={0.1}>Engineering a More</LineRise>{" "}
            <LineRise delay={0.22}>
              <span className="text-white/95">Circular Future.</span>
            </LineRise>
          </h1>

          {/* Subheading */}
          <Reveal delay={0.4}>
          <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-zinc-200/90 font-normal leading-relaxed max-w-2xl mx-auto text-center">
            Building a future where industrial expertise and responsible resource management come together to create lasting value.
          </p>
          </Reveal>

          {/* CTA Buttons in one horizontal row */}
          <Reveal delay={0.5}>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            {/* Primary CTA */}
            <a
              href="#circular-process"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#120224] text-[15px] font-medium tracking-wide transition-all duration-300 hover:bg-[#a855f7] hover:text-white shadow-lg hover:shadow-xl active:scale-[0.98] group"
            >
              <span>Discover Our Process</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#/about"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/20 hover:border-white/40 text-white text-[15px] font-medium tracking-wide transition-all duration-300 backdrop-blur-sm group active:scale-[0.98]"
            >
              <span>Explore Our Story</span>
              <ArrowDown className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover:translate-y-0.5 text-zinc-300 group-hover:text-white" />
            </a>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// Sub-component for individual tile with auto-pause/play management and staggered decoder startup
function VideoTileItem({
  tile,
  inView,
  index,
}: {
  tile: VideoTile;
  inView: boolean;
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !tile.isVideo) return;

    video.muted = true;
    video.defaultMuted = true;

    let timer: number | undefined;

    if (inView) {
      // Stagger play calls slightly so GPU decoders don't contend simultaneously on the same frame
      timer = window.setTimeout(() => {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      }, index * 50);
    } else {
      video.pause();
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [inView, tile.isVideo, index]);

  return (
    <div className={`${tile.className} relative bg-[#09090c] overflow-hidden select-none`}>
      {tile.isVideo && tile.src ? (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload={index === 0 ? "auto" : "metadata"}
          poster={tile.poster}
          aria-label={tile.alt}
          disablePictureInPicture
          tabIndex={-1}
          className="w-full h-full object-cover object-center pointer-events-none select-none"
        >
          <source src={tile.src} type="video/mp4" />
        </video>
      ) : (
        <img
          src={tile.poster}
          alt={tile.alt}
          loading="eager"
          className="w-full h-full object-cover object-center pointer-events-none select-none transition-transform duration-700 hover:scale-105"
        />
      )}
      {/* Individual tile contrast shading */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none" />
    </div>
  );
}
