import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, Award, GraduationCap, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { CONVOCATION_PUBLICATIONS } from '../data/universityExtensionsData';

export function ConvocationPublications() {
  return (
    <main className="bg-white">
      <PageHero
        label="Official Publications"
        title="Convocation Brochures, Speeches & Award Programmes"
        subtitle="Access official convocation publications, order of proceedings, award rolls, and ceremonial addresses celebrating Redeemer's University graduating sets."
        image="/images/043A4070.jpg"
      />

      {/* Publications Grid */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Ceremonial Archive</span>
            <h2 className="text-section font-serif mt-3 mb-4">Official Convocation Downloads</h2>
            <div className="decorative-line" />
            <p className="text-gray-600 max-w-2xl mx-auto mt-5">
              Download verified PDF editions published by the Office of the Registrar and the Directorate of Corporate Affairs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {CONVOCATION_PUBLICATIONS.map((pub, idx) => (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center">
                      {pub.category === 'Award Programme' ? (
                        <Award className="w-7 h-7" />
                      ) : (
                        <FileText className="w-7 h-7" />
                      )}
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#c9a227]">
                      {pub.edition}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    {pub.category}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-3 leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{pub.description}</p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-4 text-sm flex-1 justify-center"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </a>
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${pub.title} in new tab`}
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

      {/* Graduands Guidance Banner */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-[#1a365d] text-white rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5 max-w-2xl">
              <div className="w-14 h-14 rounded-2xl bg-white/10 text-[#c9a227] flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="section-label text-[#c9a227]">For Graduating Students</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2 mb-3">
                  Need Certificate Collection Forms or Transcripts?
                </h2>
                <p className="text-white/80 text-sm leading-relaxed">
                  Visit University Documents for the Special Information for Graduands circular and Authority Letter to Collect Degree Certificate, or apply directly for your official academic transcript.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/university-documents" className="btn-secondary">
                University Documents
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/transcripts" className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d]">
                Transcripts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
