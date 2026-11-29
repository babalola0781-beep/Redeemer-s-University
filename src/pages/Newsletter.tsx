import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Download,
  Eye,
  FileText,
  Search,
  X,
  ExternalLink,
  Mail,
  CheckCircle,
} from 'lucide-react';
import {
  filterNewsletters,
  newsletterIssues,
  type NewsletterIssue,
} from '@/data/insideRunData';

const years = ['All', '2026', '2025', '2024', '2023', '2022'];

export function Newsletter() {
  const [selectedYear, setSelectedYear] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewIssue, setPreviewIssue] = useState<NewsletterIssue | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const filteredIssues = filterNewsletters(newsletterIssues, selectedYear, searchQuery);
  const latestIssue = newsletterIssues[0];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/images/043A3555.jpg"
            alt="Redeemer's University Official Newsletter Archive"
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
            <span className="section-label">InsideRUN · Official Publications</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              RUN Newsletter Archive
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed">
              Browse and download monthly editions of the official Redeemer&apos;s University Newsletter from 2022 to 2026.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Latest Edition Highlight */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            
            className="grid lg:grid-cols-12 gap-8 items-center bg-[#f8fafc] rounded-3xl p-6 sm:p-10 border border-gray-100"
          >
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 bg-white max-w-sm mx-auto aspect-[3/4]">
                <img
                  src={latestIssue.coverImage}
                  alt={latestIssue.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#c9a227] mb-3">
                Latest Edition · {latestIssue.period}
              </p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1a365d] mb-4">
                {latestIssue.title}
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Catch up on institutional milestones, faculty achievements, student breakthroughs, and upcoming campus events in our newest monthly bulletin.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={latestIssue.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Download {latestIssue.period} PDF
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewIssue(latestIssue)}
                  className="btn-outline whitespace-nowrap"
                >
                  <Eye className="w-4 h-4" />
                  Preview Front Cover
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Year Filters & Search */}
      <section className="py-8 bg-white border-y border-gray-100">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter newsletters by year">
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={selectedYear === year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap tabular-nums ${
                    selectedYear === year
                      ? 'bg-[#1a365d] text-white shadow-sm'
                      : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {year === 'All' ? 'All Years' : year}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="newsletter-search" className="sr-only">
                Search newsletters by month or year
              </label>
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="newsletter-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search month or year..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-[#f8fafc] text-sm text-gray-800 focus:outline-none focus:bg-white focus:border-[#c9a227]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editions Grid */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-gray-600 tabular-nums">
              Showing <strong className="text-[#1a365d]">{filteredIssues.length}</strong>{' '}
              {filteredIssues.length === 1 ? 'edition' : 'editions'}
            </p>
          </div>

          {filteredIssues.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredIssues.map((issue) => (
                <motion.article
                  key={issue.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col group"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewIssue(issue)}
                    aria-label={`Preview ${issue.title} cover`}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100 text-left"
                  >
                    <img
                      src={issue.coverImage}
                      alt={issue.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#1a365d]/0 group-hover:bg-[#1a365d]/30 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-2 rounded-lg bg-white text-[#1a365d] text-xs font-semibold inline-flex items-center gap-1.5 shadow">
                        <Eye className="w-3.5 h-3.5" />
                        Preview Cover
                      </span>
                    </div>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#c9a227] uppercase tracking-wider mb-1 tabular-nums">
                        {issue.year} Edition
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#1a365d] mb-4 leading-snug">
                        {issue.period}
                      </h3>
                    </div>

                    <a
                      href={issue.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#1a365d] text-white text-sm font-medium hover:bg-[#2c5282] transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
              <FileText className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-serif font-semibold text-[#1a365d] mb-2">
                No newsletters match your filter
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Try clearing your search or selecting All Years.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedYear('All');
                  setSearchQuery('');
                }}
                className="btn-primary"
              >
                Show All Editions
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Subscribe Strip */}
      <section className="py-20 cta-gradient text-white">
        <div className="container-custom max-w-2xl text-center">
          <Mail className="w-10 h-10 text-[#c9a227] mx-auto mb-4" />
          <h2 className="text-3xl font-serif font-bold mb-3">Never Miss a Monthly Edition</h2>
          <p className="text-white/80 mb-8">
            Get notified when new issues of the Redeemer&apos;s University Newsletter are published.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white">
              <CheckCircle className="w-5 h-5 text-[#c9a227]" />
              <span>You are subscribed to RUN Newsletter alerts.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#c9a227]"
              />
              <button type="submit" className="btn-secondary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Cover Preview Modal */}
      <AnimatePresence>
        {previewIssue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPreviewIssue(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#c9a227] font-semibold">
                    Front Cover Preview
                  </p>
                  <h3 id="newsletter-preview-title" className="font-serif text-xl font-bold text-[#1a365d]">
                    {previewIssue.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewIssue(null)}
                  aria-label="Close cover preview"
                  className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 bg-[#f8fafc] flex justify-center max-h-[65vh] overflow-y-auto">
                <img
                  src={previewIssue.coverImage}
                  alt={previewIssue.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto rounded-xl shadow-md object-contain"
                />
              </div>
              <div className="px-6 py-4 bg-white border-t border-gray-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewIssue(null)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100"
                >
                  Close
                </button>
                <a
                  href={previewIssue.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary whitespace-nowrap"
                >
                  Open Full PDF
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
