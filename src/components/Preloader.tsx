import { useEffect, useRef, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);
    window.setTimeout(() => {
      setIsDone(true);
      onComplete();
    }, 450);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      completedRef.current = true;
      setIsDone(true);
      onComplete();
      return;
    }

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playbackRate = 1.2;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser blocks autoplay, reveal the site smoothly instead of stalling
          triggerExit();
        });
      }
    }

    // Disappear cleanly within ~4.5 seconds (4.1s play + 0.45s fade)
    const exitTimer = window.setTimeout(() => {
      triggerExit();
    }, 4100);

    return () => {
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      role="status"
      aria-label="Loading Finster Carbon"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#06010d] overflow-hidden select-none transition-opacity duration-500 ease-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src="/videos/finster-intro.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onEnded={triggerExit}
        onError={triggerExit}
        className="w-full h-full object-contain md:object-cover pointer-events-none"
      />
    </div>
  );
}
