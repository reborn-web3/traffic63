"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted looping clip that downloads only when it nears the viewport and
 * pauses off-screen. Respects reduced motion (shows the poster frame and
 * a play button instead of autoplaying).
 */
export const LazyVideo = ({
  webm,
  mp4,
  poster,
  label,
  className = "",
}: {
  webm: string;
  mp4: string;
  poster?: string;
  label: string;
  className?: string;
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (!still) el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else if (!el.paused) {
          el.pause();
          setPlaying(false);
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    setLoad(true);
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => {});
    else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className={className}
        aria-label={label}
        poster={poster}
        loop
        muted
        playsInline
        preload="none"
      >
        {load && <source src={webm} type="video/webm" />}
        {load && <source src={mp4} type="video/mp4" />}
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm cursor-pointer"
      >
        {playing ? "Пауза" : "Смотреть"}
      </button>
    </>
  );
};
