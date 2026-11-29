import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Search,
  MapPin,
  FileText,
  ExternalLink,
  Compass,
  Navigation as NavIcon,
  Info,
} from 'lucide-react';
import {
  CAMPUS_GUIDE_PDF_URL,
  campusDestinations,
  filterCampusDestinations,
  getCampusGuidePdfUrl,
} from '@/data/insideRunData';

const categories = ['All', ...Array.from(new Set(campusDestinations.map((item) => item.category)))];

const quickSteps = [
  { step: '01', title: 'Search for a place', desc: 'Type any hostel, faculty, cafeteria, or bank.' },
  { step: '02', title: 'Choose the destination', desc: 'Filter by zone or browse all 87 campus spots.' },
  { step: '03', title: 'Open its visual guide page', desc: 'Jump straight to the exact PDF map page.' },
];

export function CampusGuide() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const filtered = filterCampusDestinations(campusDestinations, activeCategory, searchTerm);

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/images/DJI_0702-scaled.jpg"
            alt="Redeemer's University Aerial Campus View"
            referrerPolicy="no-referrer"
            className="w-full h-[130%] object-cover"
          />
          <div className="absolute inset-0 bg-[#1a365d]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#1a365d]" />
        </motion.div>

        <div className="relative z-10 container-custom text-center text-white pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-dark inline-block p-8 md:p-12 rounded-3xl backdrop-blur-md border border-white/10"
          >
            <span className="section-label">InsideRUN · Campus Navigation</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              Campus Guide
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed mb-8">
              Find any building, faculty, hostel, cafeteria, or facility on campus and jump straight to its exact visual guide page.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={CAMPUS_GUIDE_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary whitespace-nowrap"
              >
                <Compass className="w-4 h-4" />
                Open Full Campus Guide
              </a>
              <a
                href={CAMPUS_GUIDE_PDF_URL}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d] whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                Download / View PDF
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3-Step Guide Strip */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6">
            {quickSteps.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#f8fafc] border border-gray-100"
              >
                <span className="text-2xl font-serif font-bold text-[#c9a227] tabular-nums shrink-0">
                  {item.step}
                </span>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#1a365d] mb-1">{item.title}</h2>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Campus Directory */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          {/* Search + Category Controls */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 mb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-xl">
                <label htmlFor="campus-guide-search" className="sr-only">
                  Search campus buildings and locations
                </label>
                <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="campus-guide-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search hostels, faculties, cafeterias, labs, banks..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-[#f8fafc] text-gray-800 focus:outline-none focus:bg-white focus:border-[#c9a227] transition-colors"
                />
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600 tabular-nums">
                <NavIcon className="w-4 h-4 text-[#c9a227]" />
                <span>
                  <strong className="text-[#1a365d]">{filtered.length}</strong>{' '}
                  {filtered.length === 1 ? 'destination' : 'destinations'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter campus destinations by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-[#1a365d] text-white shadow-sm'
                      : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Destination Cards */}
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <motion.article
                  key={`${item.name}-${item.page}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4, transition: { duration: 0.18 } }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#c9a227]/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-2">
                      {item.category}
                    </p>
                    <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-5 leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-gray-500 tabular-nums">
                      Guide page {String(item.page).padStart(2, '0')}
                    </span>
                    <a
                      href={getCampusGuidePdfUrl(item.page)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.name} in the campus guide`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors whitespace-nowrap"
                    >
                      View guide
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
              <MapPin className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-serif font-semibold text-[#1a365d] mb-2">
                No matching destination found
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Try a shorter name or select &quot;All&quot; to browse every building on campus.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchTerm('');
                }}
                className="btn-primary"
              >
                Show All Destinations
              </button>
            </div>
          )}

          {/* Helpful Note */}
          <div className="mt-10 p-5 rounded-2xl bg-white border border-gray-100 flex items-start gap-3 text-sm text-gray-600">
            <Info className="w-5 h-5 text-[#c9a227] shrink-0 mt-0.5" />
            <p>
              Tip: The page number shown on each card opens the corresponding page in the official 2026 visual campus navigation guide. Browser PDF behaviour can vary slightly on mobile devices.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
