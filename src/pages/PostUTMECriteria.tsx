import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, CheckCircle2, BookOpen, ExternalLink, ArrowRight, X, GraduationCap } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { POST_UTME_CRITERIA, filterPostUtmeFaculties } from '../data/universityExtensionsData';

const GENERAL_REQUIREMENTS = [
  'Five (5) O-Level credit passes in SSCE (WAEC or NECO) at not more than two (2) sittings, including English Language, Mathematics, and three subjects relevant to the chosen degree programme.',
  'Candidates applying via UTME must sit for the Joint Admissions and Matriculation Board (JAMB) Unified Tertiary Matriculation Examination and attain the national minimum cut-off score.',
  'Completion of the Redeemer\'s University Online Application Form via the official Admissions Portal is mandatory.',
  'Participation in the University\'s Post-UTME screening exercise and attainment of the required admission standard.',
];

export function PostUTMECriteria() {
  const [query, setQuery] = useState('');

  const filteredFaculties = useMemo(
    () => filterPostUtmeFaculties(POST_UTME_CRITERIA, query),
    [query]
  );

  return (
    <main className="bg-white">
      <PageHero
        label="Admissions Criteria"
        title="Post-UTME & Degree Entry Requirements"
        subtitle="Official O-Level, UTME subject combinations, and Direct Entry requirements across all nine faculties at Redeemer's University."
        image="/images/academics-undergrad.jpg"
      />

      {/* General Undergraduate Entry Requirements */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div>
                <span className="section-label">Statutory Standard</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a365d] mt-2">
                  General Undergraduate Admission Requirements
                </h2>
              </div>
              <a
                href="https://adms.run.edu.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary shrink-0"
              >
                Open Admissions Portal
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {GENERAL_REQUIREMENTS.map((req, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#f8fafc] border border-gray-100"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#c9a227] shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700 leading-relaxed">{req}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Faculty Criteria */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="section-label">Faculty Requirements</span>
              <h2 className="text-section font-serif mt-2">
                Programme-Specific Criteria (9 Faculties)
              </h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search programme (e.g. Nursing, Law, Accounting)..."
                aria-label="Search programme admission criteria"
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

          {filteredFaculties.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <GraduationCap className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No matching programme found
              </h3>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn-outline py-2 px-5 text-sm mt-2"
              >
                Show All Faculties
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredFaculties.map((fac) => (
                <motion.div
                  key={fac.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  className="rounded-3xl border border-gray-100 overflow-hidden shadow-sm"
                >
                  <div className="bg-[#1a365d] px-6 sm:px-8 py-5 flex items-center gap-3 text-white">
                    <BookOpen className="w-5 h-5 text-[#c9a227]" />
                    <h3 className="text-xl font-serif font-bold text-white">{fac.faculty}</h3>
                  </div>
                  <div className="divide-y divide-gray-100 bg-white">
                    {fac.programmes.map((prog) => (
                      <div key={prog.name} className="p-6 sm:p-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                          <h4 className="text-lg font-serif font-bold text-[#1a365d]">
                            {prog.name}
                          </h4>
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#c9a227]">
                            Duration: {prog.duration}
                          </span>
                        </div>
                        <div className="grid md:grid-cols-3 gap-5 text-sm">
                          <div className="bg-[#f8fafc] rounded-xl p-4">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#1a365d] mb-1.5">
                              O-Level Credits
                            </div>
                            <p className="text-gray-600 leading-relaxed">{prog.oLevel}</p>
                          </div>
                          <div className="bg-[#f8fafc] rounded-xl p-4">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#1a365d] mb-1.5">
                              UTME Subjects
                            </div>
                            <p className="text-gray-600 leading-relaxed">{prog.utmeSubjects}</p>
                          </div>
                          <div className="bg-[#f8fafc] rounded-xl p-4">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#1a365d] mb-1.5">
                              Direct Entry (200 Level)
                            </div>
                            <p className="text-gray-600 leading-relaxed">{prog.directEntry}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Related Links */}
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            <Link
              to="/academics#faculties"
              className="p-6 rounded-2xl bg-[#f8fafc] border border-gray-100 hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif font-bold text-[#1a365d] text-lg">
                  Explore All 9 Faculties & Programmes
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Visit official faculty websites and browse full programme catalogues.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#c9a227] shrink-0" />
            </Link>
            <Link
              to="/university-documents"
              className="p-6 rounded-2xl bg-[#f8fafc] border border-gray-100 hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <h3 className="font-serif font-bold text-[#1a365d] text-lg">
                  Download Official Admission Requirements PDF
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Access medical forms, resumption checklists, and scholarship templates.
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#c9a227] shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
