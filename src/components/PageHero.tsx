import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface PageHeroProps {
  label: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt?: string;
}

export function PageHero({ label, title, subtitle, image, imageAlt }: PageHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[58vh] flex items-center bg-[#1a365d] overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={image}
          alt={imageAlt || title}
          className="w-full h-[125%] object-cover"
        />
        <div className="absolute inset-0 bg-[#1a365d]/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-[#1a365d]/45 to-[#1a365d]" />
      </motion.div>

      <div className="relative z-10 container-custom text-center text-white pt-32 pb-16 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-dark inline-block p-7 sm:p-10 md:p-12 rounded-3xl backdrop-blur-md border border-white/10 max-w-4xl"
        >
          <span className="section-label text-[#c9a227]">{label}</span>
          <h1 className="text-page-hero font-serif font-bold mt-4 mb-5 leading-tight text-white">
            {title}
          </h1>
          <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-5" />
          <p className="text-white/90 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-light">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
