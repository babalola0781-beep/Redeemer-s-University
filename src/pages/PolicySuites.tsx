import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Search, Download, ExternalLink, BookOpen, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  POLICY_PARTS,
  POLICY_SUITE_CHAPTERS,
  POLICY_SUITE_FULL_PDF,
  filterPolicies,
  type PolicyPartId,
} from '../data/universityExtensionsData';

export function PolicySuites() {
  const [selectedPart, setSelectedPart] = useState<'All' | PolicyPartId>('All');
  const [query, setQuery] = useState('');

  const filteredChapters = useMemo(
    () => filterPolicies(POLICY_SUITE_CHAPTERS, selectedPart, query),
    [selectedPart, query]
  );

  return (
    <main className="bg-white">
      <PageHero
        label="Institutional Standards"
        title="Redeemer's University Policy Suite 2025"
        subtitle="Browse all 26 university policies across five thematic pillars covering governance, finance, safeguarding, academic quality, and ethical AI innovation."
        image="/images/History-scaled.jpg"
      />

      {/* Full Policy Suite Banner */}
      <section className="py-10 bg-[#f8fafc] border-b border-gray-100">
        <div className="container-custom">
          <div className="bg-[#1a365d] text-white rounded-3xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 text-[#c9a227] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                  26 Policies | 5 Thematic Parts | Official 2025 Edition
                </div>
                <h2 className="text-2xl font-serif font-bold text-white mt-1">
                  Complete Policy Suite Compendium (PDF)
                </h2>
                <p className="text-white/80 text-sm mt-1">
                  View any individual chapter below or download the complete consolidated 2025 Policy Suite in a single PDF.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={POLICY_SUITE_FULL_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-2.5 px-5 text-sm"
              >
                <Download className="w-4 h-4" />
                Download Full Suite PDF
              </a>
              <a
                href={POLICY_SUITE_FULL_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d] py-2.5 px-5 text-sm"
              >
                View Online
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Thematic Filter & Chapters */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="section-label">Table of Contents</span>
              <h2 className="text-section font-serif mt-2">Browse Policies by Chapter</h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search policy (e.g. Safeguarding, AI, Conduct)..."
                aria-label="Search policies"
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

          {/* Part Filter Tabs */}
          <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-gray-100">
            <button
              type="button"
              onClick={() => setSelectedPart('All')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedPart === 'All'
                  ? 'bg-[#1a365d] text-white shadow-sm'
                  : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Policies (26)
            </button>
            {POLICY_PARTS.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedPart(part.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedPart === part.id
                    ? 'bg-[#1a365d] text-white shadow-sm'
                    : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-100'
                }`}
              >
                {part.id} ({part.count})
              </button>
            ))}
          </div>

          {selectedPart !== 'All' && (
            <div className="mb-8 p-5 rounded-2xl bg-[#f8fafc] border border-gray-100 flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-[#c9a227] shrink-0" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                  {selectedPart}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#1a365d]">
                  {POLICY_PARTS.find((p) => p.id === selectedPart)?.title}
                </h3>
              </div>
            </div>
          )}

          {filteredChapters.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <ShieldCheck className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No policy matched your search
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Try another keyword such as Governance, Safeguarding, Finance, or Data Protection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedPart('All');
                }}
                className="btn-outline py-2 px-5 text-sm"
              >
                Show All 26 Policies
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredChapters.map((chapter) => (
                <motion.article
                  key={chapter.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-lg transition-all p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                        {chapter.part}
                      </span>
                      <span className="text-sm font-mono font-bold text-[#1a365d]/50 tabular-nums">
                        CH. {chapter.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#1a365d] leading-snug mb-2">
                      {chapter.title}
                    </h3>
                    <p className="text-xs text-gray-500 mb-5">{chapter.partTitle}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200/70">
                    <a
                      href={chapter.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary py-2 px-4 text-xs flex-1 justify-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View Chapter
                    </a>
                    <a
                      href={chapter.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Download ${chapter.title} PDF`}
                      className="p-2 rounded-xl border border-gray-200 bg-white text-[#1a365d] hover:bg-[#1a365d] hover:text-white transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
