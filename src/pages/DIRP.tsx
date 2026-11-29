import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Handshake, Plane, BookOpen, Mail, ArrowRight, Users } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { DIRP_DATA } from '../data/universityExtensionsData';

const PILLAR_ICONS = [Globe, BookOpen, Plane, Handshake];

export function DIRP() {
  return (
    <main className="bg-white">
      <PageHero
        label="Internationalisation"
        title="Directorate of International Relations & Protocol"
        subtitle="Advancing Redeemer's University's global footprint through strategic academic alliances, international networks, and student-staff mobility."
        image="/images/directorates-centres.jpg"
      />

      {/* Mandate Overview */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="section-label">Strategic Mandate</span>
            <h2 className="text-section font-serif mt-3 mb-4">
              Expanding Global Teaching, Research & Innovation
            </h2>
            <div className="decorative-line mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed">{DIRP_DATA.overview}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {DIRP_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Direct Contact */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-[#1a365d] text-white rounded-3xl p-8 md:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="section-label text-[#c9a227]">Directorate Leadership</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2 mb-2">
                {DIRP_DATA.directorName}
              </h2>
              <p className="text-[#c9a227] font-medium mb-5">{DIRP_DATA.directorTitle}</p>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                For Memoranda of Understanding (MoUs), international visiting fellowships, exchange placements,
                and institutional protocol enquiries, reach out directly to the Directorate.
              </p>
              <div className="flex flex-wrap gap-3">
                {DIRP_DATA.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#c9a227] text-white text-sm font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <Link
                to="/global-research-collaborations"
                className="block p-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between text-white font-semibold mb-1">
                  <span>Global Research Collaborations</span>
                  <ArrowRight className="w-4 h-4 text-[#c9a227]" />
                </div>
                <p className="text-xs text-white/75">Explore 86 international partner & funding institutions.</p>
              </Link>
              <Link
                to="/international-faculty"
                className="block p-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between text-white font-semibold mb-1">
                  <span>International Faculty Directory</span>
                  <ArrowRight className="w-4 h-4 text-[#c9a227]" />
                </div>
                <p className="text-xs text-white/75">Meet 19 international scholars & visiting professors.</p>
              </Link>
              <Link
                to="/international-students"
                className="block p-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between text-white font-semibold mb-1">
                  <span className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#c9a227]" />
                    International Students Support
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#c9a227]" />
                </div>
                <p className="text-xs text-white/75">Visa, study permit, and onboarding guidance for global applicants.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
