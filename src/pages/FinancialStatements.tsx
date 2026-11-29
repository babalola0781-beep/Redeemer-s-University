import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Download, ExternalLink, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FINANCIAL_STATEMENTS } from '../data/universityExtensionsData';

export function FinancialStatements() {
  return (
    <main className="bg-white">
      <PageHero
        label="Annual Publications"
        title="Yearly Audited Financial Statements"
        subtitle="Transparent institutional stewardship. Explore Redeemer's University's independent audited financial reports and annual statements from 2021 to 2025."
        image="/images/History-scaled.jpg"
      />

      {/* Audited Reports Grid */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Transparency & Accountability</span>
            <h2 className="text-section font-serif mt-3 mb-4">Audited Financial Reports (2021 - 2025)</h2>
            <div className="decorative-line" />
            <p className="text-gray-600 max-w-2xl mx-auto mt-5">
              Select any financial year below to preview or download the complete independent audited publication in PDF format.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FINANCIAL_STATEMENTS.map((report, idx) => (
              <motion.article
                key={report.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center">
                      <FileSpreadsheet className="w-7 h-7" />
                    </div>
                    <span className="text-3xl font-serif font-bold text-[#1a365d] tabular-nums">
                      {report.year}
                    </span>
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-2">
                    {report.period}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-3">
                    {report.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{report.summary}</p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <a
                    href={report.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-4 text-sm flex-1 justify-center"
                  >
                    <Download className="w-4 h-4" />
                    Read / Download PDF
                  </a>
                  <a
                    href={report.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${report.title}`}
                    className="p-2.5 rounded-xl border border-gray-200 text-[#1a365d] hover:bg-[#f8fafc] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Policies Link */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-[#f8fafc] rounded-3xl p-8 md:p-12 border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5 max-w-2xl">
              <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <span className="section-label">Institutional Governance</span>
                <h2 className="text-2xl font-serif font-bold text-[#1a365d] mt-1 mb-2">
                  Explore Our Finance, Procurement & Governance Policies
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Review Redeemer&apos;s University&apos;s Internal Audit framework and the comprehensive 2025 Policy Suite covering Finance, Procurement, and Anti-Corruption standards.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/policy-suites" className="btn-primary">
                2025 Policy Suite
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/internal-audit" className="btn-outline">
                Internal Audit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
