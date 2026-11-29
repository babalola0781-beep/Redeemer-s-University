import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Users, HeartHandshake, ArrowRight, CheckCircle2, X, ChevronRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ALUMNI_LIFE_VALUES,
  ALUMNI_LEADERS,
  ALUMNI_OF_THE_MONTH,
  type AlumniSpotlight,
} from '../data/universityExtensionsData';

const RUAA_OBJECTIVES = [
  'Foster lasting relationships between Redeemer\'s University graduates and their alma mater locally and internationally.',
  'Encourage active alumni participation in the academic, developmental, and governance life of the university.',
  'Support the future growth of Redeemer\'s University in both advisory and philanthropic capacities.',
  'Serve as an official bridge of communication, mentorship, and professional networking for graduates worldwide.',
];

export function Alumni() {
  const [selectedProfile, setSelectedProfile] = useState<AlumniSpotlight | null>(null);

  return (
    <main className="bg-white">
      <PageHero
        label="RUAA Network"
        title="Redeemer's University Alumni"
        subtitle="Over 2,000+ trailblazing graduates worldwide living out the L.I.F.E. values of Loyalty, Integrity, Faithfulness, and Excellence."
        image="/images/20th-anniversary.jpg"
      />

      {/* RUAA Overview & L.I.F.E. Values */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              className="lg:col-span-6"
            >
              <span className="section-label">About RUAA</span>
              <h2 className="text-section font-serif mt-3 mb-5">
                Running with the Vision Beyond Campus
              </h2>
              <div className="decorative-line-left mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                The Redeemer&apos;s University Alumni Association (RUAA) was established in 2009 following the graduation
                of the university&apos;s pioneering cohort. Guided by an Administrative Board comprising alumni executives
                and representatives from every graduating set, the association keeps graduates connected to the mission
                of Redeemer&apos;s University across Nigeria, Europe, North America, and beyond.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Pioneered under the presidency of Mr. Gbolabo Olaniwun, followed by Mr. ThankGod Ocheho and
                Mr. Idowu Oloruntoba, RUAA champions mentorship, career advocacy, and institutional advancement.
              </p>

              <ul className="space-y-3">
                {RUAA_OBJECTIVES.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#c9a227] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-6 grid sm:grid-cols-2 gap-5"
            >
              {ALUMNI_LIFE_VALUES.map((val) => (
                <div
                  key={val.letter}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1a365d] text-[#c9a227] font-serif text-2xl font-bold flex items-center justify-center mb-4">
                    {val.letter}
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#1a365d] mb-2">{val.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Alumnus & Alumna of the Month */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Global Impact</span>
            <h2 className="text-section font-serif mt-3 mb-4">Alumnus & Alumna of the Month</h2>
            <div className="decorative-line" />
            <p className="text-gray-600 max-w-2xl mx-auto mt-5">
              Celebrating Redeemer&apos;s University graduates driving transformation in global fintech, humanitarian psychology, and public leadership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {ALUMNI_OF_THE_MONTH.map((person, idx) => (
              <motion.article
                key={person.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#f8fafc] rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-20 h-20 rounded-2xl object-cover ring-2 ring-[#c9a227]/40 shrink-0"
                    />
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#c9a227]">
                        {person.badge}
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-[#1a365d] mt-1">
                        {person.name}
                      </h3>
                      <p className="text-sm text-gray-600">{person.role}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{person.classInfo}</p>
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm leading-relaxed mb-5">{person.summary}</p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {person.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                        <Award className="w-4 h-4 text-[#c9a227] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelectedProfile(person)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors"
                  >
                    Read Full Profile
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* RUN Alumni Emerge as Leaders */}
      <section className="section-padding bg-[#1a365d] text-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label text-[#c9a227]">Institutional Stewardship</span>
            <h2 className="text-section font-serif mt-3 mb-4 text-white">
              RUN Alumni Emerge as Leaders
            </h2>
            <div className="w-16 h-1 bg-[#c9a227] mx-auto mb-5" />
            <p className="text-white/80 max-w-2xl mx-auto">
              Graduates of Redeemer&apos;s University are stepping into top academic and executive directorates, shaping the next era of innovation at their alma mater.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {ALUMNI_LEADERS.map((leader, idx) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-dark rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#c9a227]"
                    />
                    <div>
                      <h3 className="text-xl font-serif font-bold text-white">{leader.name}</h3>
                      <p className="text-[#c9a227] text-sm font-medium">{leader.role}</p>
                      <p className="text-white/65 text-xs mt-0.5">{leader.classInfo}</p>
                    </div>
                  </div>
                  <p className="text-white/85 text-sm leading-relaxed mb-5">{leader.summary}</p>
                  <ul className="space-y-2 mb-6">
                    {leader.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-white/75 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c9a227] mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProfile(leader)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c9a227] hover:text-white transition-colors"
                >
                  Read Leadership Citation
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Give Back / Connect CTA */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[#c9a227] font-semibold text-sm uppercase tracking-wider mb-3">
                <Users className="w-5 h-5" />
                Stay Connected With RUAA
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a365d] mb-3">
                Support the Next Generation of Redeemers
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Whether through mentoring final-year students, requesting official transcripts, or partnering with Friends of Redeemer&apos;s University, your voice strengthens the RUN legacy.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <Link to="/donation" className="btn-secondary">
                <HeartHandshake className="w-4 h-4" />
                Give to RUN
              </Link>
              <Link to="/transcripts" className="btn-outline">
                Request Transcript
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Reader Modal */}
      <AnimatePresence>
        {selectedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProfile(null)}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-7 sm:p-9 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedProfile.image}
                    alt={selectedProfile.name}
                    className="w-16 h-16 rounded-2xl object-cover"
                  />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#c9a227]">
                      {selectedProfile.badge}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#1a365d]">
                      {selectedProfile.name}
                    </h3>
                    <p className="text-sm text-gray-600">{selectedProfile.role}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProfile(null)}
                  aria-label="Close profile dialog"
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
                {selectedProfile.story.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProfile(null)}
                  className="btn-primary py-2.5 px-6 text-sm"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
