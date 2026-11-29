import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, MapPin, ShieldCheck, Home, Phone, Mail, ExternalLink, ArrowRight, FileCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';

const INTERNATIONAL_BENEFITS = [
  {
    icon: MapPin,
    title: 'Peaceful Heritage Location',
    description:
      'Located in Ede, Osun State, one of the most serene states in South-West Nigeria and home to the UNESCO-recognised Osun-Osogbo Sacred Grove.',
  },
  {
    icon: Globe,
    title: 'Culturally Diverse Community',
    description:
      'Study alongside staff, visiting scholars, and students drawn from West Africa, Europe, North America, and Asia in a welcoming environment.',
  },
  {
    icon: Home,
    title: 'Guaranteed Campus Residence',
    description:
      'Secure 3-person ensuite student accommodation, diverse campus dining options, 24/7 health services, and steady electricity and internet.',
  },
  {
    icon: ShieldCheck,
    title: 'Dedicated Visa & Study Permit Support',
    description:
      'Our Internationalization Office guides admitted students through Nigerian student visa documentation, CERPAC residence permits, and arrival onboarding.',
  },
];

const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Verify Academic Credentials',
    detail: 'Prepare secondary transcripts (IGCSE, WASSCE, IB, SAT, or national equivalents) covering five credits including English Language and Mathematics.',
  },
  {
    step: '02',
    title: 'Complete Online Application',
    detail: 'Apply via the official Redeemer\'s University Admissions Portal (adms.run.edu.ng) or Postgraduate Portal (pgschools.run.edu.ng).',
  },
  {
    step: '03',
    title: 'Receive Provisional Admission & Visa Pack',
    detail: 'Once admitted, the Internationalization Office issues official admission documentation to support your student visa and travel clearance.',
  },
  {
    step: '04',
    title: 'Arrival, Orientation & Campus Onboarding',
    detail: 'Enjoy airport-to-campus guidance, hall check-in, health screening, and dedicated orientation for international freshers.',
  },
];

export function InternationalStudents() {
  return (
    <main className="bg-white">
      <PageHero
        label="Study in Nigeria"
        title="International Students"
        subtitle="Experience globally recognised academic excellence, warm Nigerian hospitality, and holistic mentorship in the peaceful university town of Ede, Osun State."
        image="/images/043A0884-scaled.jpg"
      />

      {/* Why Study at RUN */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">A Global Campus</span>
            <h2 className="text-section font-serif mt-3 mb-4">Your Home Away From Home</h2>
            <div className="decorative-line" />
            <p className="text-gray-600 max-w-2xl mx-auto mt-5">
              We are located in Osun State, one of the most peaceful states in South-West Nigeria,
              hosting a culturally diverse international community of scholars and learners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INTERNATIONAL_BENEFITS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-serif font-bold text-[#1a365d] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-step Admission Roadmap */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="section-label">Admissions Roadmap</span>
              <h2 className="text-section font-serif mt-3 mb-4">
                How International Applicants Apply
              </h2>
              <div className="decorative-line-left mb-8" />

              <div className="space-y-5">
                {APPLICATION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-5 p-6 rounded-2xl bg-[#f8fafc] border border-gray-100"
                  >
                    <div className="text-2xl font-serif font-bold text-[#c9a227] tabular-nums shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-[#1a365d] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Internationalization Office Contact Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#1a365d] text-white rounded-3xl p-8 md:p-10 shadow-xl sticky top-28">
                <span className="section-label text-[#c9a227]">Direct Desk</span>
                <h3 className="text-2xl font-serif font-bold text-white mt-2 mb-3">
                  Internationalization Office
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  For enquiries regarding international admissions, student visas, study permits,
                  airport guidance, feeding, or accommodation, please contact our dedicated desk:
                </p>

                <div className="bg-white/10 rounded-2xl p-6 border border-white/10 space-y-4 mb-6">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#c9a227] font-semibold">
                      Contact Officer
                    </div>
                    <div className="text-lg font-serif font-bold text-white mt-0.5">
                      Mr. Olufemi Bellos
                    </div>
                    <div className="text-xs text-white/70">Internationalization Office, Redeemer&apos;s University</div>
                  </div>
                  <a
                    href="tel:+2348062420519"
                    className="flex items-center gap-3 text-sm text-white/90 hover:text-[#c9a227] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#c9a227]" />
                    +234 806 242 0519
                  </a>
                  <a
                    href="mailto:bellosj@run.edu.ng"
                    className="flex items-center gap-3 text-sm text-white/90 hover:text-[#c9a227] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#c9a227]" />
                    bellosj@run.edu.ng
                  </a>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://adms.run.edu.ng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full justify-center"
                  >
                    Apply via Admissions Portal
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      to="/admissions#scholarships"
                      className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-center text-xs font-semibold text-white transition-colors"
                    >
                      Scholarships
                    </Link>
                    <Link
                      to="/university-documents"
                      className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-center text-xs font-semibold text-white transition-colors flex items-center justify-center gap-1"
                    >
                      <FileCheck className="w-3.5 h-3.5" />
                      Documents
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-[#f8fafc] border border-gray-100">
            <p className="text-sm text-gray-600">
              Want to explore our international partnerships or meet visiting faculty from around the world?
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/dirp" className="btn-primary py-2.5 px-5 text-sm">
                Explore DIRP
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/international-faculty" className="btn-outline py-2.5 px-5 text-sm">
                International Faculty
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
