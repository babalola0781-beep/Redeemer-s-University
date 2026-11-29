import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Search, X, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  CAMPUS_EVENTS,
  filterCampusEvents,
  type EventCategory,
} from '../data/universityExtensionsData';

const EVENT_CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Academic',
  'Research & Innovation',
  'Spiritual & Community',
  'Student Life & Sports',
];

export function Events() {
  const [category, setCategory] = useState<'All' | EventCategory>('All');
  const [query, setQuery] = useState('');

  const filteredEvents = useMemo(
    () => filterCampusEvents(CAMPUS_EVENTS, category, query),
    [category, query]
  );

  return (
    <main className="bg-white">
      <PageHero
        label="Campus Calendar"
        title="Events at Redeemer's University"
        subtitle="Stay connected with convocation ceremonies, matriculation, global genomics symposia, Chapel celebrations, and RUNSA festivals across our Ede campus."
        image="/images/exh1-scaled.jpg"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="section-label">2026 / 2027 Highlights</span>
              <h2 className="text-section font-serif mt-2">Key University Events</h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events, venues, or themes..."
                aria-label="Search campus events"
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-[#f8fafc] text-sm focus:outline-none focus:border-[#1a365d] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-gray-100">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  category === cat
                    ? 'bg-[#1a365d] text-white shadow-sm'
                    : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredEvents.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <Calendar className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No event matched your search
              </h3>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="btn-outline py-2 px-5 text-sm mt-2"
              >
                Show All Events
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredEvents.map((evt, idx) => (
                <motion.article
                  key={evt.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ delay: (idx % 3) * 0.07 }}
                  className="card group flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-[#1a365d]/90 backdrop-blur-sm text-[#c9a227] text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                      {evt.monthTag}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-2">
                        {evt.category}
                      </div>
                      <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-3 leading-snug">
                        {evt.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        {evt.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#c9a227] shrink-0" />
                        <span className="font-medium text-[#1a365d]">{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#c9a227] shrink-0" />
                        <span>{evt.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Calendar & News Cross-links */}
          <div className="mt-14 bg-[#1a365d] text-white rounded-3xl p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <span className="section-label text-[#c9a227]">Plan Your Session</span>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">
                Need Exact Semester Lecture & Exam Dates?
              </h3>
              <p className="text-white/80 text-sm mt-1">
                View the complete Senate-approved 2026/2027 Academic Calendar or browse recent campus news and photo galleries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/academic-calendar" className="btn-secondary">
                Academic Calendar
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/photo-gallery" className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d]">
                Photo Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
