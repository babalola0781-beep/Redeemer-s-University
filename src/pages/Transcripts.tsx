import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  AlertTriangle,
  Ban,
  Building2,
  Check,
  Copy,
  ExternalLink,
  FileCheck2,
  Globe,
  Mail,
  Calculator,
} from 'lucide-react';
import {
  calculateTranscriptTotal,
  formatNaira,
  transcriptFees,
  type TranscriptFeeItem,
} from '@/data/insideRunData';

const deliveryRestrictions = [
  'Official transcripts cannot be issued directly to applicants, personal postal addresses, or non-customised email addresses (e.g. simeon@yahoo.com, paule@run.edu.ng, ukeas@gmail.com).',
  'Official transcripts cannot be collected by hand.',
  "Official transcripts cannot be sent to any section or organ within Redeemer's University (soft or hard copy).",
];

const transcriptContacts = [
  {
    title: 'Undergraduate Transcripts',
    email: 'transcripts@run.edu.ng',
    note: 'Processing status & transcript inquiries',
  },
  {
    title: 'Degree Verification',
    email: 'academicaffairs@run.edu.ng',
    note: 'Verification of undergraduate degrees & shipping quotes',
  },
  {
    title: 'Technical Issues',
    email: 'ict@run.edu.ng',
    note: 'Portal access & online application support',
  },
  {
    title: 'Alumni Relations & Certificates',
    email: 'alumnirelations@run.edu.ng',
    note: 'Further inquiries including certificate collection',
  },
];

export function Transcripts() {
  const [selectedFees, setSelectedFees] = useState<TranscriptFeeItem['id'][]>(['official']);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const toggleFee = (id: TranscriptFeeItem['id']) => {
    setSelectedFees((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalAmount = calculateTranscriptTotal(selectedFees);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText('1016250461');
    } catch {
      // Clipboard fallback ignored gracefully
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
            src="/images/SIDE-VIEW-OF-SAPETRO-LECTURE-THEATRE-1.jpg"
            alt="Redeemer's University Official Transcripts"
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
            <span className="section-label">InsideRUN · Academic Records</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              Official Transcripts
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed">
              Clear steps, verified fees, payment channels, and direct application links for your Redeemer&apos;s University transcripts and English proficiency letters.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Important Notice & Restrictions */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="rounded-3xl bg-amber-50/70 border border-amber-200 p-8 md:p-10 mb-14">
            <div className="flex flex-col md:flex-row md:items-start gap-5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-800 mb-2">
                  Important Information · Read Before Applying
                </p>
                <h2 className="text-2xl font-serif font-bold text-[#1a365d] mb-3">
                  No Refunds Once Payment Is Made
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Please read this notice carefully before commencing your application. There will be no refund for any application once payment is made. Applications are processed strictly on a first-come, first-served basis.
                </p>

                <h3 className="text-sm font-bold uppercase tracking-wider text-[#1a365d] mb-3">
                  Where an Official Transcript Cannot Be Sent
                </h3>
                <ul className="space-y-3">
                  {deliveryRestrictions.map((rule) => (
                    <li key={rule} className="flex items-start gap-3 text-sm text-gray-700">
                      <Ban className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive Fee Table + Estimator */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <span className="section-label">Non-Refundable Schedule</span>
              <h2 className="text-section font-serif text-[#1a365d] mt-3 mb-4">
                Official Transcripts Fees
              </h2>
              <div className="decorative-line-left mb-6" />
              <p className="text-gray-600 mb-8">
                Select one or more documents below to calculate your non-refundable processing total. Hard-copy shipping fees are separate and provided by the Academic Affairs Division.
              </p>

              <div className="space-y-4">
                {transcriptFees.map((item) => {
                  const isSelected = selectedFees.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleFee(item.id)}
                      aria-pressed={isSelected}
                      className={`w-full text-left p-6 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                        isSelected
                          ? 'bg-[#1a365d] text-white border-[#1a365d] shadow-lg'
                          : 'bg-[#f8fafc] text-[#1a365d] border-gray-200 hover:border-[#c9a227]'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-[#c9a227] border-[#c9a227] text-white'
                              : 'bg-white border-gray-300'
                          }`}
                        >
                          {isSelected && <Check className="w-4 h-4" />}
                        </span>
                        <div>
                          <h3 className="font-serif text-lg font-semibold mb-1">{item.label}</h3>
                          <p
                            className={`text-sm leading-relaxed ${
                              isSelected ? 'text-white/80' : 'text-gray-600'
                            }`}
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-lg font-bold tabular-nums shrink-0 ${
                          isSelected ? 'text-[#e8d589]' : 'text-[#1a365d]'
                        }`}
                      >
                        {formatNaira(item.amount)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary & Payment Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#1a365d] text-white p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#c9a227] flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#c9a227] font-semibold">
                      Fee Estimator
                    </p>
                    <h3 className="text-xl font-serif font-bold">Estimated Processing Fee</h3>
                  </div>
                </div>

                <div className="py-5 border-y border-white/10 mb-6 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-white/75">
                    Selected items ({selectedFees.length})
                  </span>
                  <span className="text-3xl font-serif font-bold text-[#e8d589] tabular-nums">
                    {formatNaira(totalAmount)}
                  </span>
                </div>

                <p className="text-xs text-white/70 leading-relaxed mb-6">
                  Note: Charges above do not include shipping fees for hard copies. Contact the Academic Affairs Division for courier quotes.
                </p>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/10 border border-white/10">
                    <p className="text-xs uppercase tracking-wider text-[#e8d589] font-semibold mb-2">
                      Option 1: Via RUN Portal
                    </p>
                    <p className="text-sm text-white/85 mb-3">
                      Log in to the RUN Student Portal and select &quot;Make Special Payment&quot;.
                    </p>
                    <a
                      href="https://reg.run.edu.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e8d589] hover:text-white transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      Open reg.run.edu.ng
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/10 border border-white/10">
                    <p className="text-xs uppercase tracking-wider text-[#e8d589] font-semibold mb-2">
                      Option 2: Bank Deposit / Transfer
                    </p>
                    <dl className="text-sm space-y-1.5 mb-4">
                      <div className="flex justify-between">
                        <dt className="text-white/65">Account Name</dt>
                        <dd className="font-semibold">RUN IGR</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-white/65">Account Number</dt>
                        <dd className="font-semibold tabular-nums text-[#e8d589]">1016250461</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-white/65">Bank Name</dt>
                        <dd className="font-semibold">UBA</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      aria-label="Copy UBA account number 1016250461"
                      className="btn-secondary w-full py-2.5 text-sm whitespace-nowrap"
                    >
                      {copiedAccount ? (
                        <>
                          <Check className="w-4 h-4" />
                          UBA Account Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Account Number
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: Post-Payment Application Forms */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">After Payment</span>
            <h2 className="text-section font-serif text-[#1a365d] mt-3 mb-4">
              Submit Your Application Form
            </h2>
            <div className="decorative-line" />
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Once your payment is completed, fill out the corresponding official online form below. All things being equal, your request will be prepared as soon as possible.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {transcriptFees.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#1a365d]/5 flex items-center justify-center mb-5">
                    <FileCheck2 className="w-6 h-6 text-[#c9a227]" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#c9a227] mb-1 tabular-nums">
                    {formatNaira(item.amount)}
                  </p>
                  <h3 className="text-xl font-serif font-bold text-[#1a365d] mb-3">{item.label}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{item.description}</p>
                </div>
                <a
                  href={item.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full whitespace-nowrap"
                >
                  {item.formLabel}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Transcript Support Contacts */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Need Help?</span>
            <h2 className="text-section font-serif text-[#1a365d] mt-3 mb-4">
              Transcript & Verification Desks
            </h2>
            <div className="decorative-line" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {transcriptContacts.map((desk) => (
              <div
                key={desk.email}
                className="p-6 rounded-2xl bg-[#f8fafc] border border-gray-100 hover:border-[#c9a227]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#1a365d] text-white flex items-center justify-center mb-4">
                    <Mail className="w-5 h-5 text-[#c9a227]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1a365d] mb-2">
                    {desk.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">{desk.note}</p>
                </div>
                <a
                  href={`mailto:${desk.email}`}
                  className="text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] break-all transition-colors"
                >
                  {desk.email}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-2xl bg-[#f8fafc] border border-gray-100 flex items-center justify-center gap-3 text-sm text-gray-600 text-center">
            <Building2 className="w-5 h-5 text-[#c9a227] shrink-0" />
            <span>Academic Affairs Division & Alumni Relations Office · Redeemer&apos;s University, Ede, Osun State</span>
          </div>
        </div>
      </section>
    </main>
  );
}
