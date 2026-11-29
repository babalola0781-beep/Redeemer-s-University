import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  HeartHandshake,
  ShieldCheck,
  Building2,
  Copy,
  Check,
  Users,
  BookOpen,
  Utensils,
  Home,
  Dumbbell,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const bankDetails = [
  { label: 'Account Name', value: "RUN Students' Welfare Scheme" },
  { label: 'Account Number', value: '1014147484', copyable: true },
  { label: 'Bank Name', value: 'Zenith Bank' },
  { label: 'Branch', value: 'Ede' },
];

const eligibilityPillars = [
  {
    icon: Users,
    title: 'Bonafide RUNSA Members',
    description:
      "Aid is strictly reserved for bonafide members of the Redeemer's University Student Association (RUNSA).",
  },
  {
    icon: Sparkles,
    title: 'Provident & Productive Use',
    description:
      'Support is granted specifically for provident and productive purposes that help students stay focused on their studies.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Governance',
    description:
      'Every disbursement follows approved conditionality and clear terms reviewed by the STUWES leadership team.',
  },
];

const relatedCampusLinks = [
  { title: 'Student Leadership (RUNSA)', desc: 'Meet the student executives', href: '/student-leadership', icon: Users },
  { title: 'Accommodation', desc: 'Campus hostels & living', href: '/accommodation', icon: Home },
  { title: 'Feeding Options', desc: 'Cafeterias across campus', href: '/dining', icon: Utensils },
  { title: 'Library', desc: 'Tekena Tamuno Library', href: '/library', icon: BookOpen },
  { title: 'Sports', desc: 'Campus athletics & courts', href: '/sports', icon: Dumbbell },
];

export function STUWES() {
  const [copiedAccount, setCopiedAccount] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText('1014147484');
    } catch {
      // Clipboard fallback ignored gracefully in restricted contexts
    }
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/images/RUNSA-scaled.jpg"
            alt="Redeemer's University Student Welfare Scheme"
            referrerPolicy="no-referrer"
            className="w-full h-[130%] object-cover"
          />
          <div className="absolute inset-0 bg-[#1a365d]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#1a365d]" />
        </motion.div>

        <div className="relative z-10 container-custom text-center text-white pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-dark inline-block p-8 md:p-12 rounded-3xl backdrop-blur-md border border-white/10"
          >
            <span className="section-label">InsideRUN · Student Support</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              Student Welfare Scheme (STUWES)
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed">
              Supporting bonafide students with welfare and financial assistance so everyone can keep running with the vision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview & Contribution Card */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.05 }}
              className="lg:col-span-7"
            >
              <span className="section-label">About STUWES</span>
              <h2 className="text-section font-serif text-[#1a365d] mt-3 mb-6">
                Standing Together for Every Student
              </h2>
              <div className="decorative-line-left mb-8" />

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                The Students&apos; Welfare Scheme (STUWES) was established as a hallmark of the second RUNSA administration.
                The scheme exists to aid students with welfare or financial support so that we all can keep running with the vision.
              </p>
              <p className="text-gray-600 leading-relaxed mb-10">
                Aid is restricted to bonafide members of RUNSA only and is made for provident and productive purposes,
                guided by the conditionality and terms approved by the scheme&apos;s managing team.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                className="grid sm:grid-cols-3 gap-6"
              >
                {eligibilityPillars.map((pillar) => (
                  <motion.div
                    key={pillar.title}
                    variants={fadeUpItem}
                    className="p-6 rounded-2xl bg-[#f8fafc] border border-gray-100 hover:border-[#c9a227]/40 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#1a365d] text-white flex items-center justify-center mb-4">
                      <pillar.icon className="w-5 h-5 text-[#c9a227]" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#1a365d] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Contribution Account Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.05 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-[#1a365d] text-white p-8 md:p-10 shadow-xl relative overflow-hidden">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#c9a227] flex items-center justify-center shrink-0">
                    <HeartHandshake className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#c9a227] font-semibold">
                      Official Contribution Account
                    </p>
                    <h3 className="text-2xl font-serif font-bold text-white">Support STUWES</h3>
                  </div>
                </div>

                <p className="text-white/80 text-sm leading-relaxed mb-8">
                  Contributions to the Students&apos; Welfare Scheme can be made directly to the official bank account below.
                </p>

                <dl className="divide-y divide-white/10 border-y border-white/10 mb-8">
                  {bankDetails.map((item) => (
                    <div key={item.label} className="py-4 flex items-center justify-between gap-4">
                      <dt className="text-xs uppercase tracking-wider text-white/60">{item.label}</dt>
                      <dd className="text-right font-semibold text-white tabular-nums flex items-center gap-2">
                        <span className={item.copyable ? 'text-xl tracking-wider text-[#e8d589]' : 'text-base'}>
                          {item.value}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="btn-secondary flex-1 whitespace-nowrap"
                    aria-label="Copy STUWES Zenith Bank account number"
                  >
                    {copiedAccount ? (
                      <>
                        <Check className="w-4 h-4" />
                        Account Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Account Number
                      </>
                    )}
                  </button>
                  <Link
                    to="/contact"
                    className="btn-outline border-white/30 text-white hover:bg-white hover:text-[#1a365d] whitespace-nowrap"
                  >
                    Make Inquiry
                  </Link>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-white/65">
                  <Building2 className="w-4 h-4 text-[#c9a227] shrink-0" />
                  <span>Zenith Bank, Ede Branch · Verified RUNSA Welfare Account</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Campus Life & Support Links */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Explore Campus Support</span>
            <h2 className="text-section font-serif text-[#1a365d] mt-3 mb-4">
              Connected Student Services
            </h2>
            <div className="decorative-line" />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5"
          >
            {relatedCampusLinks.map((item) => (
              <motion.div key={item.href} variants={fadeUpItem}>
                <Link
                  to={item.href}
                  className="block h-full p-6 rounded-2xl bg-white border border-gray-100 hover:border-[#c9a227]/50 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1a365d]/5 group-hover:bg-[#1a365d] flex items-center justify-center mb-4 transition-colors">
                    <item.icon className="w-5 h-5 text-[#1a365d] group-hover:text-[#c9a227] transition-colors" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-[#1a365d] group-hover:text-[#c9a227] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-3">{item.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a365d]">
                    Explore
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
