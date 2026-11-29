import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Academics & 9 Faculties', href: '/academics#faculties' },
  { name: 'Admissions & Post-UTME', href: '/post-utme-criteria' },
  { name: 'Academic Calendar', href: '/academic-calendar' },
  { name: 'Alumni (RUAA)', href: '/alumni' },
  { name: 'Giving / Donation', href: '/donation' },
  { name: 'Job Offers', href: '/job-offers' },
  { name: 'Contact Us', href: '/contact' },
];

const resources = [
  { name: 'Student Portal', href: 'https://reg.run.edu.ng', external: true },
  { name: 'Admissions Portal', href: 'https://adms.run.edu.ng', external: true },
  { name: 'Global Research', href: '/global-research-collaborations', external: false },
  { name: 'Policy Suites 2025', href: '/policy-suites', external: false },
  { name: 'University Documents', href: '/university-documents', external: false },
  { name: 'Financial Statements', href: '/financial-statements', external: false },
  { name: 'Events at RUN', href: '/events', external: false },
  { name: 'Photo Gallery', href: '/photo-gallery', external: false },
];

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/redeemersuniversity', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com/run_edu_ng', label: 'Twitter' },
  { icon: Instagram, href: 'https://www.instagram.com/redeemersuniversity', label: 'Instagram' },
  { icon: Youtube, href: 'https://www.youtube.com/@redeemersuniversity', label: 'YouTube' },
];

type PolicyKey = 'privacy' | 'terms' | 'cookies';

const policyContent: Record<PolicyKey, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      "Redeemer's University respects the privacy of prospective students, current students, alumni, staff, and visitors using our official web portals.",
      'Information submitted through contact forms, newsletter subscriptions, or admission enquiries is used strictly for university communication and academic administration.',
      'For data privacy enquiries, please contact the Office of the Registrar or reach us at info@run.edu.ng.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    paragraphs: [
      "All academic calendars, programme listings, fee schedules, and publications on Redeemer's University's website are provided for institutional guidance and are subject to Senate and Governing Council updates.",
      'Official university logos, emblems, and photography remain the intellectual property of Redeemer\'s University, Ede, Osun State, Nigeria.',
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    paragraphs: [
      'This website uses minimal browser storage solely to improve navigation performance, remember session preferences, and ensure smooth page transitions.',
      'No third-party advertising trackers are used on this platform.',
    ],
  },
};

export function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  return (
    <footer className="relative bg-[#1a365d] text-white">
      {/* Decorative Gold Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#c9a227]/50 to-transparent" />

      {/* Main Footer */}
      <div className="container-custom py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="h-14 py-1">
                <img
                  src="/images/White-logo-1.png"
                  alt="Redeemer's University"
                  className="h-full w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-white/75 text-sm mb-6 leading-relaxed">
              A Christian mission university dedicated to academic excellence and character development,
              preparing leaders for a changing world.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#c9a227] hover:scale-110 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <h3 className="text-lg font-serif font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/75 hover:text-[#c9a227] hover:pl-1 transition-all duration-200 text-sm inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <h3 className="text-lg font-serif font-semibold mb-5">Resources & InsideRUN</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-2.5">
              {resources.map((link) => (
                <li key={link.name}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/75 hover:text-[#c9a227] hover:pl-1 transition-all duration-200 text-sm inline-block"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-white/75 hover:text-[#c9a227] hover:pl-1 transition-all duration-200 text-sm inline-block"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <h3 className="text-lg font-serif font-semibold mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-[#c9a227] flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <Link to="/campus-guide" className="text-white/75 hover:text-white text-sm transition-colors">
                  Redeemer&apos;s University, Ede, Osun State, Nigeria
                </Link>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="w-5 h-5 text-[#c9a227] flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a href="tel:+2347044482305" className="text-white/75 hover:text-white text-sm transition-colors">
                  +234 704 448 2305
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="w-5 h-5 text-[#c9a227] flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:info@run.edu.ng" className="text-white/75 hover:text-white text-sm transition-colors">
                  info@run.edu.ng
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/65 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Redeemer&apos;s University. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="text-white/65 hover:text-[#c9a227] text-sm transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="text-white/65 hover:text-[#c9a227] text-sm transition-colors"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('cookies')}
                className="text-white/65 hover:text-[#c9a227] text-sm transition-colors"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      <AnimatePresence>
        {activePolicy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePolicy(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-policy-title"
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-gray-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 id="footer-policy-title" className="text-2xl font-serif font-bold text-[#1a365d]">
                  {policyContent[activePolicy].title}
                </h2>
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  aria-label="Close policy modal"
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                {policyContent[activePolicy].paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  className="btn-primary py-2.5 px-6 text-sm"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
