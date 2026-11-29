import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, Search, X, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  UNIVERSITY_DOCUMENTS,
  filterUniversityDocuments,
  type DocumentCategory,
} from '../data/universityExtensionsData';

const DOC_CATEGORIES: ('All' | DocumentCategory)[] = [
  'All',
  'Fresh Students & Admissions',
  'Medical & Conduct',
  'Scholarships & Transfers',
  'Graduands & Certificates',
];

export function UniversityDocuments() {
  const [category, setCategory] = useState<'All' | DocumentCategory>('All');
  const [query, setQuery] = useState('');

  const filteredDocs = useMemo(
    () => filterUniversityDocuments(UNIVERSITY_DOCUMENTS, category, query),
    [category, query]
  );

  return (
    <main className="bg-white">
      <PageHero
        label="Forms & Handbooks"
        title="Official University Documents"
        subtitle="Download verified forms, resumption checklists, medical clearance packets, scholarship templates, and student regulations directly from the Registry."
        image="/images/Redeemers-university-libary.jpg"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="section-label">Document Repository</span>
              <h2 className="text-section font-serif mt-2">
                Downloadable Forms & Circulars
              </h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search forms (e.g. Medical, Scholarship, Transfer)..."
                aria-label="Search university documents"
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
            {DOC_CATEGORIES.map((cat) => (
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

          {filteredDocs.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <FileText className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No document matched your search
              </h3>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="btn-outline py-2 px-5 text-sm mt-2"
              >
                Show All Documents
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocs.map((doc) => (
                <motion.article
                  key={doc.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-lg transition-all p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#c9a227] text-right">
                        {doc.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#1a365d] mb-2 leading-snug">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">{doc.description}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200/70">
                    <a
                      href={doc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary py-2.5 px-4 text-xs flex-1 justify-center"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                    <a
                      href={doc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${doc.title} in new tab`}
                      className="p-2.5 rounded-xl border border-gray-200 bg-white text-[#1a365d] hover:bg-[#1a365d] hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Policy Suite & Calendar Quick Links */}
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <Link
              to="/policy-suites"
              className="p-6 rounded-2xl bg-[#1a365d] text-white hover:bg-[#152c4e] transition-colors flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c9a227] mb-1">
                  26 Governance Policies
                </div>
                <h3 className="font-serif font-bold text-xl text-white">
                  Redeemer&apos;s University Policy Suite 2025
                </h3>
              </div>
              <ArrowRight className="w-5 h-5 text-[#c9a227] shrink-0" />
            </Link>
            <Link
              to="/academic-calendar"
              className="p-6 rounded-2xl bg-[#f8fafc] border border-gray-200 hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c9a227] mb-1">
                  Official Schedule
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1a365d]">
                  2026/2027 Academic Calendar
                </h3>
              </div>
              <ArrowRight className="w-5 h-5 text-[#c9a227] shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
