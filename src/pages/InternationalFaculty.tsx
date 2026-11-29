import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Globe2, GraduationCap, ArrowRight, X } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  INTERNATIONAL_FACULTY_DEPARTMENTS,
  INTERNATIONAL_FACULTY_PROFILES,
  filterInternationalFaculty,
  type FacultyDeptCode,
} from '../data/universityExtensionsData';

export function InternationalFaculty() {
  const [selectedDept, setSelectedDept] = useState<'All' | FacultyDeptCode>('All');
  const [query, setQuery] = useState('');

  const filteredProfiles = useMemo(
    () => filterInternationalFaculty(INTERNATIONAL_FACULTY_PROFILES, selectedDept, query),
    [selectedDept, query]
  );

  return (
    <main className="bg-white">
      <PageHero
        label="Global Scholarship"
        title="International Faculty & Visiting Scholars"
        subtitle="Distinguished international researchers, bioinformaticians, and visiting professors enriching teaching, mentoring, and discovery across seven departments at Redeemer's University."
        image="/images/043A3555.jpg"
      />

      {/* Summary Bar */}
      <section className="py-10 bg-[#f8fafc] border-b border-gray-100">
        <div className="container-custom">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <div className="text-3xl font-serif font-bold text-[#1a365d] tabular-nums">19</div>
              <div className="text-sm text-gray-600 mt-1">International Faculty Profiles</div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <div className="text-3xl font-serif font-bold text-[#1a365d] tabular-nums">7</div>
              <div className="text-sm text-gray-600 mt-1">Academic Units & Institutes</div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <div className="text-3xl font-serif font-bold text-[#c9a227] tabular-nums">IGH & 6 Depts</div>
              <div className="text-sm text-gray-600 mt-1">Research & Visiting Chairs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Directory */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="section-label">Faculty Directory</span>
              <h2 className="text-section font-serif mt-2">Meet Our International Scholars</h2>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, discipline, or role..."
                aria-label="Search international faculty"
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

          {/* Department Filter Bar */}
          <div className="flex flex-wrap gap-2 pb-6 mb-8 border-b border-gray-100">
            {INTERNATIONAL_FACULTY_DEPARTMENTS.map((dept) => (
              <button
                key={dept.code}
                type="button"
                onClick={() => setSelectedDept(dept.code)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedDept === dept.code
                    ? 'bg-[#1a365d] text-white shadow-sm'
                    : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-100'
                }`}
              >
                {dept.code === 'All' ? 'All (19)' : dept.code}
              </button>
            ))}
          </div>

          {filteredProfiles.length === 0 ? (
            <div className="text-center py-16 bg-[#f8fafc] rounded-2xl border border-gray-100">
              <GraduationCap className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-2">
                No matching faculty member found
              </h3>
              <p className="text-sm text-gray-600 mb-5">
                Try another name, department code, or academic designation.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedDept('All');
                }}
                className="btn-outline py-2 px-5 text-sm"
              >
                Show All Profiles
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfiles.map((prof, idx) => (
                <motion.article
                  key={prof.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                  className="rounded-2xl border border-gray-100 bg-[#f8fafc] hover:bg-white hover:shadow-lg transition-all p-6 flex items-start gap-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-[#c9a227] font-serif text-lg font-bold flex items-center justify-center shrink-0">
                    {prof.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#c9a227] mb-1">
                      {prof.department}
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[#1a365d] leading-snug mb-1">
                      {prof.name}
                    </h3>
                    <p className="text-sm text-gray-700 leading-snug mb-2">{prof.designation}</p>
                    <p className="text-xs text-gray-500">{prof.departmentFull}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Visiting Scholar CTA */}
      <section className="py-16 bg-[#f8fafc] border-t border-gray-100">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center shrink-0">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-[#1a365d]">
                Interested in a Visiting Fellowship or Sabbatical?
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Collaborate with our faculties through the Directorate of International Relations and Protocol or explore open academic positions.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/dirp" className="btn-primary">
              International Relations (DIRP)
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/job-offers" className="btn-outline">
              Academic Vacancies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
