import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Search, CheckCircle2, MapPin, Calendar, Building2, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  JOB_VACANCIES,
  filterJobVacancies,
  type JobCategory,
} from '../data/universityExtensionsData';

const CV_ORDER_CHECKLIST = [
  'Full Name (underline Surname), Place & Date of Birth, Nationality / State of Origin',
  'Marital Status, Postal / Contact Address (Phone & Email), Spouse & Next of Kin Details',
  'Post Desired, Educational Institutions Attended with Dates, Academic & Professional Qualifications',
  'Membership of Professional Bodies, Distinctions & Awards, and Full Work Experience',
  'Current Position, Date of Last Promotion, Current Salary / Grade Level, Research & Grants',
  'Major National Academic Services, Learned Conferences, Publications, and 3 Referees',
];

export function JobOffers() {
  const [category, setCategory] = useState<'All' | JobCategory>('All');
  const [query, setQuery] = useState('');

  const filteredVacancies = useMemo(
    () => filterJobVacancies(JOB_VACANCIES, category, query),
    [category, query]
  );

  return (
    <main className="bg-white">
      <PageHero
        label="Careers at RUN"
        title="Teaching & Non-Teaching Job Offers"
        subtitle="Join a faith-based, research-driven university offering competitive remuneration and an inspiring academic environment in Ede, Osun State."
        image="/images/DJI_0702-scaled.jpg"
      />

      {/* Institutional Highlights */}
      <section className="py-10 bg-[#f8fafc] border-b border-gray-100">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-1">
                Institutional Standing
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Ranked 2nd among Nigerian tertiary institutions in the 2025 THE Impact Ranking and 1st in 7 Sustainable Development Goals.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-1">
                Academic Breadth
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                9 Faculties spanning 54 undergraduate and 31 postgraduate programmes, plus ACEGID / IGH and ACEWATER research centres.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-1">
                Submission Deadline
              </div>
              <p className="text-sm text-gray-700 leading-relaxed flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#1a365d] shrink-0" />
                Applications close Friday, 25th September, 2026 (Office of the Registrar).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="section-label">Open Vacancies</span>
              <h2 className="text-section font-serif mt-2">Available Positions by Unit</h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search faculty, department, or rank..."
                aria-label="Search open positions"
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
            {(
              ['All', 'Academic / Teaching', 'Non-Teaching & Administrative', 'Technical & Clinical'] as const
            ).map((cat) => (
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

          {filteredVacancies.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <Briefcase className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No vacancy matched your filter
              </h3>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="btn-outline py-2 px-5 text-sm mt-2"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredVacancies.map((group) => (
                <motion.article
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-[#f8fafc] p-7 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                        {group.category}
                      </span>
                      <Building2 className="w-4 h-4 text-[#1a365d]/60" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-3">
                      {group.unit}
                    </h3>
                    <div className="mb-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                        Departments / Units
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {group.departments.join(', ')}
                      </p>
                    </div>
                    <div className="mb-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                        Available Ranks
                      </div>
                      <p className="text-sm font-medium text-[#1a365d]">
                        {group.ranks.join(' | ')}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-200/70 text-xs text-gray-600 leading-relaxed">
                    {group.qualificationNote}
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Method of Application */}
      <section className="section-padding bg-[#1a365d] text-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <span className="section-label text-[#c9a227]">How to Apply</span>
              <h2 className="text-section font-serif text-white mt-3 mb-5">
                Method of Application & CV Format
              </h2>
              <p className="text-white/80 leading-relaxed mb-6">
                Candidates should submit twelve (12) sets of type-written applications accompanied by a detailed
                Curriculum Vitae, photocopies of credentials, and supporting documents formatted in the order below:
              </p>
              <ul className="space-y-3">
                {CV_ORDER_CHECKLIST.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-[#c9a227] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-dark rounded-3xl p-8 border border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                  Submission Address
                </span>
                <h3 className="text-2xl font-serif font-bold text-white mt-2 mb-4">
                  Office of the Registrar
                </h3>
                <div className="flex items-start gap-3 text-white/85 text-sm leading-relaxed mb-6">
                  <MapPin className="w-5 h-5 text-[#c9a227] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">The Registrar</p>
                    <p>Redeemer&apos;s University</p>
                    <p>P. M. B. 230, Ede, Osun State, Nigeria</p>
                  </div>
                </div>
                <div className="pt-5 border-t border-white/10 text-sm text-white/80 space-y-2">
                  <p>
                    <strong className="text-white">Signed:</strong> D. K. T. Akintola, Registrar, Redeemer&apos;s University
                  </p>
                  <p>
                    <strong className="text-white">Closing Date:</strong> Friday, 25th September, 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
