import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay fallback handled silently by poster image
      });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#0d1b2a] flex flex-col items-center justify-end overflow-hidden">
      {/* Background Video, full brightness, no poster placeholder */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/assets/aistudio/RUNINTRO_559e2b7f.mp4" type="video/mp4" />
      </video>

      {/* Bottom-only Navy Gradient Overlay (completely clear on top so video shines through) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] md:h-[58%] bg-[linear-gradient(to_top,#0d1b2a_0%,rgba(13,27,42,0.94)_38%,rgba(13,27,42,0.58)_70%,rgba(13,27,42,0)_100%)]"
      />

      {/* Content positioned cleanly inside the lower gradient band */}
      <div className="relative z-10 flex flex-col items-center justify-end text-center px-5 sm:px-6 pb-14 md:pb-16 lg:pb-20 pt-20 md:pt-24 w-full max-w-4xl">
        {/* Logo */}
        <motion.img
          src="/images/run-logo-intro.png"
          alt="Redeemer's University Logo"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
          className="w-32 sm:w-36 md:w-28 lg:w-32 mb-5 md:mb-4 drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]"
        />

        {/* Welcome Text */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-4xl lg:text-5xl font-serif font-extrabold md:font-bold text-white mb-2 tracking-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.6)]"
        >
          Welcome to
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-[2.65rem] leading-[1.08] sm:text-5xl md:text-5xl lg:text-6xl font-serif font-extrabold md:font-bold text-[#e5be3b] mb-4 md:mb-3 drop-shadow-[0_3px_16px_rgba(0,0,0,0.65)]"
        >
          Redeemer's University
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white md:text-white/90 text-sm sm:text-base md:text-sm tracking-[0.22em] md:tracking-[0.3em] uppercase font-bold md:font-medium mb-9 md:mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
        >
          Running with the Vision
        </motion.p>

        {/* Enter Site Button */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onComplete}
          className="relative w-full max-w-[310px] sm:w-auto px-10 py-5 md:px-12 md:py-4 bg-[#1a365d]/90 md:bg-[#1a365d]/75 backdrop-blur-md border-2 md:border border-[#e5be3b]/80 md:border-[#e5be3b]/65 text-white rounded-full font-bold md:font-semibold tracking-[0.2em] text-base md:text-sm uppercase shadow-[0_10px_32px_rgba(0,0,0,0.5)] transition-all duration-300 hover:bg-[#c9a227] hover:text-[#0d1b2a] hover:border-[#e5be3b] group cursor-pointer"
        >
          {/* Pulsing Ring */}
          <span className="absolute inset-0 rounded-full border-2 border-[#e5be3b]/40 animate-ping opacity-30" />

          <span className="relative z-10 flex items-center justify-center gap-3">
            Enter Site
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="text-[#e5be3b] text-lg md:text-base font-bold group-hover:text-[#0d1b2a] transition-colors"
            >
              →
            </motion.span>
          </span>
        </motion.button>
      </div>
    </div>
  );
}
