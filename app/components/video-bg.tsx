"use client";

import { useRef, useState, useEffect } from "react";

const VIDEOS = [
  "/video/hero-flooring-2.mp4",  // primeiro plano
  "/video/hero-flooring.mp4",    // banheiro — segundo vídeo
];

export function VideoBg() {
  const [active, setActive] = useState(0);
  const [next,   setNext]   = useState<number | null>(null);
  const [fading, setFading] = useState(false);

  const refs = [
    useRef<HTMLVideoElement>(null),
    useRef<HTMLVideoElement>(null),
  ];

  // Pre-load next video as current one ends
  useEffect(() => {
    const current = refs[active].current;
    if (!current) return;

    const handleEnded = () => {
      const nextIdx = (active + 1) % VIDEOS.length;
      setNext(nextIdx);
      setFading(true);

      // Start playing next video immediately (hidden)
      const nextVid = refs[nextIdx].current;
      if (nextVid) {
        nextVid.currentTime = 0;
        nextVid.play().catch(() => {});
      }

      // Crossfade: after 800ms swap active
      setTimeout(() => {
        setActive(nextIdx);
        setNext(null);
        setFading(false);
      }, 800);
    };

    current.addEventListener("ended", handleEnded);
    return () => current.removeEventListener("ended", handleEnded);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="absolute inset-0">
      {VIDEOS.map((src, i) => {
        const isActive = i === active;
        const isNext   = i === next;

        return (
          <video
            key={src}
            ref={refs[i]}
            src={src}
            autoPlay={i === 0}
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[800ms]"
            style={{
              opacity: isActive ? (fading ? 0 : 1) : isNext ? (fading ? 1 : 0) : 0,
              zIndex:  isActive ? 2 : isNext ? 3 : 1,
            }}
          />
        );
      })}
    </div>
  );
}
