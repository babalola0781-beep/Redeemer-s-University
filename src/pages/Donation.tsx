import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeartHandshake, Copy, Check, Building2, GraduationCap, FlaskConical, Landmark, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { DONATION_ACCOUNTS } from '../data/universityExtensionsData';

const PARTNERSHIP_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Student Scholarships & Bursaries',
    description: 'Sponsor indigent and high-achieving scholars so financial constraints never derail academic promise.',
  },
  {
    icon: Building2,
    title: 'Campus Infrastructure & Halls',
    description: 'Partner in constructing smart lecture theatres, student residences, laboratories, and clinical facilities.',
  },
  {
    icon: FlaskConical,
    title: 'Research & Innovation Endowments',
    description: 'Fuel translational genomics, clean water engineering, and sustainable agriculture research at RUN.',
  },
];

export function Donation() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    area: 'Student Scholarships & Bursaries',
  });

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim()) return;
    setPledgeSubmitted(true);
  };

  return (
    <main className="bg-white">
      <PageHero
        label="The Special Call"
        title="Giving & Friends of Redeemer's University"
        subtitle="Partner financially or through legacy projects to enlarge the vision of raising globally competitive, God-fearing leaders."
        image="/images/SIDE-VIEW-OF-SAPETRO-LECTURE-THEATRE-1.jpg"
      />

      {/* Vision of Partnership */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              className="lg:col-span-6"
            >
              <span className="section-label">Friends of Redeemer&apos;s University</span>
              <h2 className="text-section font-serif mt-3 mb-5">
                A Kingdom Enterprise for Generational Impact
              </h2>
              <div className="decorative-line-left mb-6" />
              <p className="text-gray-600 leading-relaxed mb-5">
                Pastor Enoch Adejare Adeboye, Visitor to Redeemer&apos;s University, has issued a special call for
                financial and project-based partnerships toward enlarging God&apos;s vision behind Redeemer&apos;s University.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Through the <strong>Friends of Redeemer&apos;s University</strong> forum, alumni, parents, corporate bodies,
                and friends around the world invest directly into scholarships, research laboratories, and enduring
                academic infrastructure in Ede, Osun State.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#official-accounts" className="btn-primary">
                  View Official Bank Accounts
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link to="/financial-statements" className="btn-outline">
                  Audited Financial Reports
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-6 space-y-4">
              {PARTNERSHIP_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center shrink-0">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-bold text-[#1a365d] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Official Bank Accounts */}
      <section id="official-accounts" className="section-padding bg-white scroll-mt-24">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Verified Channels</span>
            <h2 className="text-section font-serif mt-3 mb-4">Official University Accounts</h2>
            <div className="decorative-line" />
            <p className="text-gray-600 max-w-2xl mx-auto mt-5">
              All financial contributions are received exclusively into verified Redeemer&apos;s University Naira and Domiciliary accounts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DONATION_ACCOUNTS.map((acc) => {
              const isCopied = copiedId === acc.id;
              return (
                <motion.div
                  key={acc.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-[#f8fafc] p-6 flex flex-col justify-between hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1a365d]">
                        <Landmark className="w-4 h-4 text-[#c9a227]" />
                        {acc.bankName}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#1a365d] text-white">
                        {acc.currency}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 mb-3 leading-snug">
                      {acc.accountName}
                    </h3>
                    <div className="bg-white rounded-xl p-4 border border-gray-200/80 mb-3">
                      <div className="text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                        Account Number
                      </div>
                      <div className="text-2xl font-serif font-bold text-[#1a365d] tabular-nums tracking-wide">
                        {acc.accountNumber}
                      </div>
                    </div>
                    {acc.swiftCode && (
                      <div className="text-xs text-gray-600">
                        SWIFT Code: <span className="font-mono font-semibold text-[#1a365d]">{acc.swiftCode}</span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(acc.id, acc.accountNumber)}
                    className={`mt-5 w-full py-2.5 px-4 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-gray-200 text-[#1a365d] hover:bg-[#1a365d] hover:text-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Account Number Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Account Number
                      </>
                    )}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Register as a Friend of RUN */}
      <section className="section-padding bg-[#1a365d] text-white">
        <div className="container-custom max-w-4xl">
          <div className="glass-dark rounded-3xl p-8 md:p-12 border border-white/10">
            <div className="text-center mb-8">
              <HeartHandshake className="w-10 h-10 text-[#c9a227] mx-auto mb-3" />
              <span className="section-label text-[#c9a227]">Active Participation</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2">
                Register with Friends of Redeemer&apos;s University
              </h2>
              <p className="text-white/80 text-sm mt-2 max-w-xl mx-auto">
                Share your preferred partnership area and our Development & Advancement Office will follow up with official receipts and project updates.
              </p>
            </div>

            {pledgeSubmitted ? (
              <div className="bg-white/10 rounded-2xl p-6 text-center border border-[#c9a227]/40">
                <Check className="w-10 h-10 text-[#c9a227] mx-auto mb-3" />
                <h3 className="text-xl font-serif font-bold text-white mb-2">
                  Thank You for Partnering with RUN
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  Your interest in <strong>{formState.area}</strong> has been recorded. Our Advancement Office will contact you at {formState.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPledgeSubmitted(false);
                    setFormState({ fullName: '', email: '', phone: '', area: 'Student Scholarships & Bursaries' });
                  }}
                  className="btn-secondary py-2 px-5 text-sm"
                >
                  Submit Another Partnership Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  placeholder="Full Name or Organisation"
                  aria-label="Full Name or Organisation"
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 text-sm focus:outline-none focus:border-[#c9a227]"
                />
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 text-sm focus:outline-none focus:border-[#c9a227]"
                />
                <input
                  type="tel"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  placeholder="Phone Number (Optional)"
                  aria-label="Phone Number"
                  className="px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 text-sm focus:outline-none focus:border-[#c9a227]"
                />
                <select
                  value={formState.area}
                  onChange={(e) => setFormState({ ...formState, area: e.target.value })}
                  aria-label="Partnership Focus Area"
                  className="px-4 py-3 rounded-xl bg-[#1a365d] border border-white/20 text-white text-sm focus:outline-none focus:border-[#c9a227]"
                >
                  <option value="Student Scholarships & Bursaries">Student Scholarships & Bursaries</option>
                  <option value="Campus Infrastructure & Halls">Campus Infrastructure & Halls</option>
                  <option value="Research & Innovation Endowments">Research & Innovation Endowments</option>
                  <option value="General Development Fund">General Development Fund</option>
                </select>
                <div className="sm:col-span-2 text-center mt-2">
                  <button type="submit" className="btn-secondary px-8">
                    Register Partnership Interest
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
