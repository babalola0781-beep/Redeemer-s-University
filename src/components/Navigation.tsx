import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DropdownItem {
  name: string;
  href: string;
  external?: boolean;
}

interface NavLinkItem {
  name: string;
  href?: string;
  alignRight?: boolean;
  twoColumns?: boolean;
  dropdown?: DropdownItem[];
}

const navLinks: NavLinkItem[] = [
  { name: 'Home', href: '/' },
  {
    name: 'About RUN',
    href: '/about',
    twoColumns: true,
    dropdown: [
      { name: 'Vision & Mission', href: '/about#vision' },
      { name: 'Our History', href: '/history' },
      { name: 'Motto, Logo & Anthem', href: '/motto-logo-anthem' },
      { name: 'Governance', href: '/governance' },
      { name: 'Directorates & Centres', href: '/directorates-centres' },
      { name: 'Awards & Rankings', href: '/awards-rankings' },
      { name: '20th Anniversary', href: '/20th-anniversary' },
      { name: 'Global Research Collaborations', href: '/global-research-collaborations' },
      { name: 'International Faculty', href: '/international-faculty' },
      { name: 'Alumni', href: '/alumni' },
      { name: 'Giving / Donation', href: '/donation' },
      { name: 'Convocation Publications', href: '/convocation-publications' },
      { name: 'Job Offers', href: '/job-offers' },
      { name: 'Financial Statements', href: '/financial-statements' },
      { name: 'International Relations (DIRP)', href: '/dirp' },
    ],
  },
  {
    name: 'Academics',
    href: '/academics',
    dropdown: [
      { name: 'Our 9 Faculties', href: '/academics#faculties' },
      { name: 'Undergraduate', href: '/academics#undergraduate' },
      { name: 'Postgraduate', href: '/academics#postgraduate' },
      { name: 'Part-Time', href: '/academics#parttime' },
      { name: 'Foundation / JUPEB', href: '/foundation-jupeb' },
      { name: 'Academic Calendar', href: '/academic-calendar' },
    ],
  },
  {
    name: 'Admissions',
    href: '/admissions',
    dropdown: [
      { name: 'Admissions Overview', href: '/admissions' },
      { name: 'Post-UTME Criteria', href: '/post-utme-criteria' },
      { name: 'International Students', href: '/international-students' },
      { name: 'University Documents', href: '/university-documents' },
      { name: 'Tuition & Fees', href: '/admissions#fees' },
      { name: 'Scholarships', href: '/admissions#scholarships' },
    ],
  },
  {
    name: 'Campus Life',
    href: '/campus-life',
    dropdown: [
      { name: 'Overview', href: '/campus-life' },
      { name: 'Campus Ministry', href: '/campus-ministry' },
      { name: 'Student Leadership', href: '/student-leadership' },
      { name: 'Accommodation', href: '/accommodation' },
      { name: 'Library', href: '/library' },
      { name: 'Sports', href: '/sports' },
      { name: 'Dining', href: '/dining' },
      { name: 'Events at RUN', href: '/events' },
      { name: 'Policy Suites 2025', href: '/policy-suites' },
    ],
  },
  {
    name: 'InsideRUN',
    href: '/news',
    alignRight: true,
    twoColumns: true,
    dropdown: [
      { name: 'Student Welfare Scheme (STUWES)', href: '/stuwes' },
      { name: 'Blog', href: '/blog' },
      { name: 'News', href: '/news' },
      { name: 'Campus Guide', href: '/campus-guide' },
      { name: 'Newsletter', href: '/newsletter' },
      { name: 'Photo Gallery', href: '/photo-gallery' },
      { name: 'Research', href: '/research' },
      { name: 'Transcripts', href: '/transcripts' },
      { name: 'Contact Us', href: '/contact' },
    ],
  },
  {
    name: 'Portals',
    alignRight: true,
    dropdown: [
      { name: 'Admissions Portal', href: 'https://adms.run.edu.ng', external: true },
      { name: 'Student Portal', href: 'https://reg.run.edu.ng/', external: true },
      { name: 'Postgraduate Portal', href: 'https://pgschools.run.edu.ng/', external: true },
      { name: 'Staff Portal', href: 'https://staff.run.edu.ng', external: true },
      { name: 'Result Portal', href: 'https://results.run.edu.ng', external: true },
      { name: 'DEST Portal', href: 'https://destadms.run.edu.ng/', external: true },
      { name: 'Open Educational Resources (OER)', href: 'https://oer.run.edu.ng', external: true },
      { name: 'SDG Activities', href: 'https://sdg.run.edu.ng/', external: true },
    ],
  },
  { name: 'Contact', href: '/contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMobileRoute, setOpenMobileRoute] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null);
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const isMobileMenuOpen = openMobileRoute === routeKey;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const isActive = (href?: string, dropdown?: DropdownItem[]) => {
    if (href === '/') return location.pathname === '/';
    if (href && location.pathname.startsWith(href)) return true;
    if (dropdown) {
      return dropdown.some((item) => {
        if (item.external) return false;
        const cleanHref = item.href.split('#')[0];
        return cleanHref !== '/contact' && cleanHref !== '/' && location.pathname.startsWith(cleanHref);
      });
    }
    return false;
  };

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' as const }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-4 md:py-5'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="h-11 md:h-13 py-1 transition-all duration-300">
                <img
                  src={isScrolled || isMobileMenuOpen ? '/images/cropped-colored-logo.png' : '/images/White-logo-1.png'}
                  alt="Redeemer's University"
                  className="h-full w-auto object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => {
                const active = isActive(link.href, link.dropdown);
                const triggerClasses = `flex items-center gap-1 text-sm font-medium transition-colors py-2 whitespace-nowrap ${
                  isScrolled
                    ? active
                      ? 'text-[#c9a227]'
                      : 'text-gray-700 hover:text-[#1a365d]'
                    : active
                    ? 'text-[#c9a227]'
                    : 'text-white/90 hover:text-white'
                }`;

                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {link.href ? (
                      <Link to={link.href} className={triggerClasses}>
                        {link.name}
                        {link.dropdown && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              activeDropdown === link.name ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown((prev) => (prev === link.name ? null : link.name))
                        }
                        className={triggerClasses}
                      >
                        {link.name}
                        {link.dropdown && (
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              activeDropdown === link.name ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </button>
                    )}

                    {/* Active page gold dot */}
                    {active && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#c9a227]" />
                    )}

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {link.dropdown && activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.18 }}
                          className={`absolute top-full pt-2 z-50 ${
                            link.alignRight ? 'right-0' : 'left-0'
                          }`}
                        >
                          <div
                            className={`bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 ${
                              link.twoColumns
                                ? 'w-[520px] grid grid-cols-2 p-2 gap-0.5'
                                : 'min-w-[270px] py-1'
                            }`}
                          >
                            {link.dropdown.map((item) =>
                              item.external ? (
                                <a
                                  key={item.name}
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-[#1a365d] hover:text-white rounded-lg transition-all duration-200 whitespace-nowrap"
                                >
                                  <span>{item.name}</span>
                                  <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                                </a>
                              ) : (
                                <Link
                                  key={item.name}
                                  to={item.href}
                                  onClick={() => setActiveDropdown(null)}
                                  className={`block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#1a365d] hover:text-white transition-all duration-200 whitespace-nowrap ${
                                    link.twoColumns
                                      ? 'rounded-lg'
                                      : 'border-l-2 border-l-transparent hover:border-l-[#c9a227]'
                                  }`}
                                >
                                  {item.name}
                                </Link>
                              )
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <Link
              to="/admissions"
              className="hidden lg:inline-flex btn-secondary py-2.5 px-5 text-sm shrink-0 whitespace-nowrap"
            >
              Apply Now
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden p-2"
              onClick={() => setOpenMobileRoute(isMobileMenuOpen ? null : routeKey)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#1a365d]" />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-[#1a365d]' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white lg:hidden"
          >
            <div className="pt-24 px-6 pb-10 h-full overflow-y-auto">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isExpanded = expandedMobileGroup === link.name;
                  const active = isActive(link.href, link.dropdown);

                  return (
                    <div key={link.name} className="border-b border-gray-100">
                      <div className="flex items-center justify-between">
                        {link.href ? (
                          <Link
                            to={link.href}
                            onClick={() => setOpenMobileRoute(null)}
                            className={`flex-1 py-3.5 text-base font-semibold ${
                              active ? 'text-[#c9a227]' : 'text-[#1a365d]'
                            }`}
                          >
                            {link.name}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileGroup(isExpanded ? null : link.name)
                            }
                            className="flex-1 text-left py-3.5 text-base font-semibold text-[#1a365d]"
                          >
                            {link.name}
                          </button>
                        )}
                        {link.dropdown && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobileGroup(isExpanded ? null : link.name)
                            }
                            aria-label={`Toggle ${link.name} submenu`}
                            className="p-2 text-gray-500"
                          >
                            <ChevronDown
                              className={`w-5 h-5 transition-transform ${
                                isExpanded ? 'rotate-180 text-[#c9a227]' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {link.dropdown && isExpanded && (
                        <div className="pl-3 pb-3 space-y-1">
                          {link.dropdown.map((item) =>
                            item.external ? (
                              <a
                                key={item.name}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setOpenMobileRoute(null)}
                                className="flex items-center justify-between py-2 px-2 text-sm text-gray-600 hover:text-[#1a365d]"
                              >
                                <span>{item.name}</span>
                                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                              </a>
                            ) : (
                              <Link
                                key={item.name}
                                to={item.href}
                                onClick={() => setOpenMobileRoute(null)}
                                className="block py-2 px-2 text-sm text-gray-600 hover:text-[#1a365d]"
                              >
                                {item.name}
                              </Link>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link
                  to="/admissions"
                  onClick={() => setOpenMobileRoute(null)}
                  className="btn-secondary w-full justify-center"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
