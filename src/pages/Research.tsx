import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  Database,
  ExternalLink,
  FlaskConical,
  Globe,
  Search,
  ArrowRight,
} from 'lucide-react';
import { filterJournals, researchJournals } from '@/data/insideRunData';

const disciplines = ['All', 'Law', 'Interdisciplinary', 'Humanities', 'Peace Studies'];

const repositories = [
  {
    badge: 'Global Academic Network',
    title: 'ResearchGate',
    description:
      "ResearchGate houses recent research papers, articles, and publications written by renowned scholars and professors of Redeemer's University.",
    ctaLabel: 'Visit RUN on ResearchGate',
    url: 'https://www.researchgate.net/institution/Redeemers_University',
    icon: Globe,
  },
  {
    badge: 'Institutional Archive',
    title: 'RUNIR Repository',
    description:
      "The Redeemer's University Institutional Repository (RUNIR) houses collections of research-related papers and past examination questions organized by faculty.",
    ctaLabel: 'Explore Faculty Collections',
    url: 'https://repository.run.edu.ng',
    icon: Database,
  },
];

export function Research() {
  const [selectedDiscipline, setSelectedDiscipline] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const filteredJournals = filterJournals(researchJournals, selectedDiscipline, searchTerm);

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/images/research-lab.jpg"
            alt="Redeemer's University Research & Journals"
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
            <span className="section-label">InsideRUN · Scholarship & Discovery</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              Research & Journals
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed">
              Access peer-reviewed academic journals, faculty research papers, past examination collections, and global publications from Redeemer&apos;s University scholars.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Primary Research Portals: ResearchGate & RUNIR */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Digital Repositories</span>
            <h2 className="text-section font-serif text-[#1a365d] mt-3 mb-4">
              Research Portals & Archives
            </h2>
            <div className="decorative-line" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {repositories.map((repo, idx) => (
              <motion.article
                key={repo.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                
                className="rounded-3xl p-8 md:p-10 bg-[#f8fafc] border border-gray-100 hover:border-[#c9a227]/50 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-white flex items-center justify-center mb-6">
                    <repo.icon className="w-7 h-7 text-[#c9a227]" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a227] mb-2">
                    {repo.badge}
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-[#1a365d] mb-4">{repo.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-8">{repo.description}</p>
                </div>

                <div>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary whitespace-nowrap"
                  >
                    {repo.ctaLabel}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Journals Catalog */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="section-label">Peer-Reviewed Publications</span>
              <h2 className="text-section font-serif text-[#1a365d] mt-3">University Journals</h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter journals by discipline">
                {disciplines.map((discipline) => (
                  <button
                    key={discipline}
                    type="button"
                    role="tab"
                    aria-selected={selectedDiscipline === discipline}
                    onClick={() => setSelectedDiscipline(discipline)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                      selectedDiscipline === discipline
                        ? 'bg-[#1a365d] text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {discipline}
                  </button>
                ))}
              </div>

              <div className="relative sm:w-64">
                <label htmlFor="journal-search" className="sr-only">
                  Search academic journals
                </label>
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="journal-search"
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search journals..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-[#c9a227]"
                />
              </div>
            </div>
          </div>

          {filteredJournals.length > 0 ? (
            <div className="space-y-6">
              {filteredJournals.map((journal) => (
                <motion.article
                  key={journal.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                
                  className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all grid md:grid-cols-12 gap-8 items-center"
                >
                  <div className="md:col-span-4 lg:col-span-3">
                    <div className="rounded-2xl overflow-hidden bg-[#f8fafc] border border-gray-100 aspect-[4/3] flex items-center justify-center p-2">
                      <img
                        src={journal.coverImage}
                        alt={journal.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-8 lg:col-span-9">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-2">
                      <span className="font-semibold text-[#c9a227] uppercase tracking-wider">
                        {journal.discipline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{journal.publisher}</span>
                      <span aria-hidden="true">·</span>
                      <span>{journal.frequency}</span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#1a365d] mb-3 leading-snug">
                      {journal.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">{journal.description}</p>
                    <a
                      href={journal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors"
                    >
                      View Full Journal
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
              <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-serif font-semibold text-[#1a365d] mb-2">
                No journals match your filter
              </h3>
              <button
                type="button"
                onClick={() => {
                  setSelectedDiscipline('All');
                  setSearchTerm('');
                }}
                className="btn-primary mt-4"
              >
                Show All Journals
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Link to Centres & Institutes */}
      <section className="py-16 cta-gradient text-white">
        <div className="container-custom text-center">
          <FlaskConical className="w-10 h-10 text-[#c9a227] mx-auto mb-4" />
          <h2 className="text-3xl font-serif font-bold mb-3">
            Explore Our Research Centres & Institutes
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Discover ACEGID, ACEWATER, AIPGG, CGHDS, and RUNCEDS advancing global genomics, clean water, governance, and entrepreneurship.
          </p>
          <Link to="/directorates-centres" className="btn-secondary whitespace-nowrap">
            View Directorates & Centres
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
