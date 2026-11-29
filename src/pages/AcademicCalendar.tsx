import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Download, ExternalLink, Clock, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ACADEMIC_CALENDAR_2026_2027,
  ACADEMIC_CALENDAR_PDF_URL,
} from '../data/universityExtensionsData';

export function AcademicCalendar() {
  const [activeSemester, setActiveSemester] = useState<'first' | 'second'>('first');

  const rows =
    activeSemester === 'first'
      ? ACADEMIC_CALENDAR_2026_2027.firstSemester
      : ACADEMIC_CALENDAR_2026_2027.secondSemester;

  const summary =
    activeSemester === 'first'
      ? ACADEMIC_CALENDAR_2026_2027.firstSemesterSummary
      : ACADEMIC_CALENDAR_2026_2027.secondSemesterSummary;

  return (
    <main className="bg-white">
      <PageHero
        label="Uninterrupted Schedule"
        title="2026/2027 Academic Calendar"
        subtitle="Official Senate-approved semester dates for arrivals, course registration, lectures, mid-semester tests, matriculation, examinations, and breaks."
        image="/images/Library-scaled.jpg"
      />

      {/* Action & Summary Strip */}
      <section className="py-10 bg-[#f8fafc] border-b border-gray-100">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveSemester('first')}
                className={`px-6 py-3 rounded-xl font-medium text-sm transition-all ${
                  activeSemester === 'first'
                    ? 'bg-[#1a365d] text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                First Semester (Sep - Dec 2026)
              </button>
              <button
                type="button"
                onClick={() => setActiveSemester('second')}
                className={`px-6 py-3 rounded-xl font-medium text-sm transition-all ${
                  activeSemester === 'second'
                    ? 'bg-[#1a365d] text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                Second Semester (Jan - Jul 2027)
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={ACADEMIC_CALENDAR_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-2.5 px-5 text-sm"
              >
                <Download className="w-4 h-4" />
                Download Official PDF
              </a>
              <a
                href={ACADEMIC_CALENDAR_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline py-2.5 px-5 text-sm"
              >
                View in Browser
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
              <div className="text-xs uppercase tracking-wider text-gray-500">Lectures</div>
              <div className="text-2xl font-serif font-bold text-[#1a365d] mt-1 tabular-nums">
                {summary.lectures}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
              <div className="text-xs uppercase tracking-wider text-gray-500">Revision</div>
              <div className="text-2xl font-serif font-bold text-[#1a365d] mt-1 tabular-nums">
                {summary.revision}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
              <div className="text-xs uppercase tracking-wider text-gray-500">Examinations</div>
              <div className="text-2xl font-serif font-bold text-[#c9a227] mt-1 tabular-nums">
                {summary.examinations}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Table */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
            <div>
              <span className="section-label">
                {activeSemester === 'first' ? 'First Semester' : 'Second Semester'}
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a365d] mt-1">
                {ACADEMIC_CALENDAR_2026_2027.sessionTitle} Schedule
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4 text-[#c9a227]" />
              2027/2028 Session Begins:{' '}
              <strong className="text-[#1a365d]">
                {ACADEMIC_CALENDAR_2026_2027.nextSessionCommencement}
              </strong>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1a365d] text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 w-16">S/N</th>
                    <th className="py-4 px-5">Academic Activity</th>
                    <th className="py-4 px-5">Schedule / Date</th>
                    <th className="py-4 px-5 hidden md:table-cell">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {rows.map((item) => (
                    <motion.tr
                      key={`${activeSemester}-${item.sn}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-[#f8fafc] transition-colors"
                    >
                      <td className="py-4 px-5 font-mono font-semibold text-gray-400 tabular-nums">
                        {String(item.sn).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#1a365d]">
                        {item.activity}
                      </td>
                      <td className="py-4 px-5 text-gray-700 tabular-nums">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#c9a227] shrink-0 hidden sm:inline" />
                          {item.date}
                        </span>
                      </td>
                      <td className="py-4 px-5 hidden md:table-cell text-xs font-medium text-gray-500">
                        {item.category}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-[#f8fafc] border border-gray-100">
            <p className="text-sm text-gray-600">
              Looking for campus events, matriculation highlights, or fresh students resumption checklists?
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/events" className="btn-primary py-2.5 px-5 text-sm">
                Events at RUN
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/university-documents" className="btn-outline py-2.5 px-5 text-sm">
                Resumption Documents
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
