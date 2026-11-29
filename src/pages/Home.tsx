import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  BookOpen, 
  Users, 
  Award, 
  Building2, 
  FlaskConical,
  GraduationCap,
  Calendar,
  MapPin,
  ChevronRight,
  Star,
  Quote,
  Globe,
  HeartHandshake,
  Mail,
  HelpCircle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import {
  AVAILABLE_FACULTIES_HOME,
  WHY_CHOOSE_RUN,
  NATIONAL_RANKINGS_HIGHLIGHTS,
} from '../data/universityExtensionsData';

// Stagger container variant
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } }
};

// Animated Counter Component
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

// Hero Section
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background Image */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="/images/SIDE-VIEW-OF-SAPETRO-LECTURE-THEATRE-1.jpg"
          alt="Redeemer's University Campus"
          className="w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white pt-28 pb-16 md:pt-24 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 bg-[#c9a227]/20 backdrop-blur-sm rounded-full text-[#c9a227] text-sm font-medium mb-6 border border-[#c9a227]/30">
            Welcome to Excellence
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-hero font-serif font-bold text-white mb-6 max-w-4xl mx-auto"
        >
          Running with the Vision
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10"
        >
          A world-class Christian university dedicated to academic excellence, 
          character development, and producing future leaders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/academics" className="btn-secondary">
            Explore Programs
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/admissions" className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d]">
            Apply Now
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: 9, label: 'Faculties', suffix: '' },
            { value: 50, label: 'Programs', suffix: '+' },
            { value: 5480, label: 'Students', suffix: '+' },
            { value: 20, label: 'Years', suffix: '+' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="text-center"
            >
              <div className="stat-number text-white mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}

// Quick Links Section
function QuickLinksSection() {
  const links = [
    { icon: BookOpen, title: 'Our Programmes', desc: 'Explore courses', href: '/academics', external: false },
    { icon: Calendar, title: 'How to Apply', desc: 'Admission guide', href: '/admissions', external: false },
    { icon: Building2, title: 'Tuition & Fees', desc: 'Fee structure', href: '/admissions#fees', external: false },
    { icon: Award, title: 'Scholarships', desc: 'Financial aid', href: '/admissions#scholarships', external: false },
    { icon: MapPin, title: 'Campus Guide', desc: 'Find your way', href: '/campus-guide', external: false },
    { icon: Users, title: 'Student Portal', desc: 'Login', href: 'https://reg.run.edu.ng', external: true },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {links.map((link, index) => {
            const content = (
              <>
                <div className="w-12 h-12 rounded-full bg-[#1a365d]/10 flex items-center justify-center mb-3 group-hover:bg-[#c9a227] group-hover:scale-110 transition-all duration-300">
                  <link.icon className="w-6 h-6 text-[#1a365d] group-hover:text-white transition-colors" />
                </div>
                <span className="font-medium text-sm text-center text-[#1a365d]">{link.title}</span>
                <span className="text-xs text-gray-500">{link.desc}</span>
              </>
            );
            return (
              <motion.div key={index} variants={fadeUpItem}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 rounded-xl hover:bg-[#f8fafc] hover:shadow-md transition-all duration-300 group"
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className="flex flex-col items-center p-4 rounded-xl hover:bg-[#f8fafc] hover:shadow-md transition-all duration-300 group"
                  >
                    {content}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="section-label">About Us</span>
            <h2 className="text-section font-serif mt-3 mb-6">
              Foothold of Excellence
            </h2>
            <div className="decorative-line-left mb-6" />
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded on a Christian mission mindset, Redeemer's University is a rapidly expanding, 
              vision-driven institution dedicated to leading the way in innovative learning. Our vision 
              is to develop a new generation of African leaders who will transform society.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              With state-of-the-art facilities, world-class faculty, and a commitment to holistic 
              education, we prepare students not just for careers, but for life.
            </p>
            
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              className="grid grid-cols-2 gap-4 mb-8"
            >
              {[
                '3-Person Ensuite Accommodation',
                'E-Learning Facilities',
                'Serene Learning Environment',
                'Scholarship Opportunities',
              ].map((item, index) => (
                <motion.div key={index} variants={fadeUpItem} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#c9a227] flex items-center justify-center flex-shrink-0">
                    <Star className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-sm text-gray-700">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <Link to="/about" className="btn-primary">
              Learn More About Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.05 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="/images/Pastor-Enoch-Adejare-Adeboye.jpg"
                alt="Founder"
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              viewport={{ once: true, amount: 0.05 }}
              className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-white rounded-xl shadow-xl p-6 sm:max-w-xs"
            >
              <Quote className="w-8 h-8 text-[#c9a227] mb-3" />
              <p className="text-gray-700 italic text-sm mb-3">
                "Education is not just about acquiring knowledge; it's about developing character."
              </p>
              <p className="text-[#c9a227] font-medium text-sm">Pastor E.A. Adeboye</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Programs Section
function ProgramsSection() {
  const programs = [
    {
      title: 'Undergraduate',
      description: 'Fully accredited programmes designed to prepare students for the world of work.',
      image: '/images/RUN-Full-Time-Undergraduate-Programmes (1).jpg',
      duration: '4-5 Years',
      href: '/academics#undergraduate',
    },
    {
      title: 'Postgraduate',
      description: 'Advanced degrees through mentoring by seasoned researchers and faculty members.',
      image: '/images/RUN-Post-Graduate-Programmes-1 (1).jpg',
      duration: '1-3 Years',
      href: '/academics#postgraduate',
    },
    {
      title: 'Part-Time',
      description: 'Flexible learning options for working professionals with busy schedules.',
      image: '/images/RN-Part-Time-Undergraduate-Programmes.jpg',
      duration: '5-6 Years',
      href: '/academics#parttime',
    },
    {
      title: 'Foundation / JUPEB',
      description: 'An accelerated pathway into 200-Level via the JUPEB Direct Entry option.',
      image: '/images/jupeb-hero.jpg',
      duration: '1 Year',
      href: '/foundation-jupeb',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="section-label">Academics</span>
          <h2 className="text-section font-serif mt-3 mb-4">Our Programmes</h2>
          <div className="decorative-line" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Discover a wide range of accredited programmes designed to help you achieve your academic and career goals.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((program, index) => (
            <motion.div key={index} variants={fadeUpItem}>
              <Link to={program.href} className="block group">
                <div className="card overflow-hidden">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-[#1a365d]">{program.duration}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-3 group-hover:text-[#c9a227] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                    <div className="flex items-center text-[#c9a227] font-medium text-sm">
                      Learn More
                      <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          className="text-center mt-12"
        >
          <Link to="/academics" className="btn-outline">
            View All Programmes
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Awards Section
function AwardsSection() {
  const awards = [
    {
      title: 'Best Private University',
      year: '2021',
      description: 'Nigeria Media Nite-Out Award',
      icon: Award,
    },
    {
      title: 'African Centre of Excellence',
      year: '2014',
      description: 'World Bank-Funded Research Center',
      icon: FlaskConical,
    },
    {
      title: 'Al-Sumait Prize',
      year: '2021',
      description: 'For African Development in Health',
      icon: Star,
    },
    {
      title: 'NAS Gold Award',
      year: '2022',
      description: 'Best University in Science',
      icon: GraduationCap,
    },
  ];

  return (
    <section className="section-padding cta-gradient text-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="section-label">Recognition</span>
            <h2 className="text-section font-serif mt-3 mb-6 text-white">
              Award-Winning Institution
            </h2>
            <div className="w-16 h-1 bg-[#c9a227] mb-6" />
            <p className="text-white/80 mb-6 leading-relaxed">
              Redeemer's University has been consistently recognized for its commitment to academic 
              excellence, research innovation, and student development.
            </p>
            <p className="text-white/80 mb-8 leading-relaxed">
              Our achievements reflect the dedication of our faculty, staff, and students in maintaining 
              the highest standards of education.
            </p>
            <Link to="/awards-rankings" className="btn-secondary">
              View All Awards & Rankings
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-2 gap-4"
          >
            {awards.map((award, index) => (
              <motion.div
                key={index}
                variants={fadeUpItem}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="award-card bg-white/10 backdrop-blur-sm border-white/20"
              >
                <div className="award-icon w-14 h-14 mb-4">
                  <award.icon className="w-7 h-7" />
                </div>
                <div className="text-[#c9a227] text-sm font-semibold mb-1">{award.year}</div>
                <h3 className="text-lg font-serif font-semibold mb-2 text-white">{award.title}</h3>
                <p className="text-white/70 text-sm">{award.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// News Section
function NewsSection() {
  const articles = [
    {
      title: 'Business School Debuts in Executive Education',
      excerpt: 'Redeemer\'s University Business School has made its debut in executive business education in Nigeria.',
      date: 'March 15, 2025',
      category: 'Featured',
      image: '/images/FSS.jpeg',
    },
    {
      title: 'Sickle Cell Awareness Campaign',
      excerpt: 'RUN partners with Sickle Cell Foundation to host one-day sensitisation program.',
      date: 'March 10, 2025',
      category: 'University News',
      image: '/images/CGHDS2.jpeg',
    },
    {
      title: 'Preparing Finalists for NYSC',
      excerpt: 'RUN hosts pre-mobilisation briefing with NYSC officials for graduating students.',
      date: 'March 5, 2025',
      category: 'Announcement',
      image: '/images/043A4070.jpg',
    },
  ];

  return (
    <section className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="section-label">Latest Updates</span>
            <h2 className="text-section font-serif mt-3">News & Events</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
          >
            <Link to="/news" className="btn-outline mt-4 md:mt-0">
              View All News
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="card group"
            >
              <Link to="/news" className="block h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="badge">{article.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-3 group-hover:text-[#c9a227] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
                  <span className="inline-flex items-center text-[#c9a227] font-medium text-sm">
                    Read Story
                    <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      text: "Having attended public schools all my life, I was sceptical about private universities in Nigeria. That conviction stayed with me until I came in contact with RUN.",
      name: "Dele Olayinka Ayo",
      role: "Alumni, FCA",
      image: "/images/WhatsApp-Image-2024-07-18-at-4.41.08-AM.jpeg",
    },
    {
      text: "I can confidently attest to RUN's unwavering commitment to holistic student development. Redeemer's University truly stands as a beacon of quality education.",
      name: "Dr Olubukola Omobowale",
      role: "Vice Chairman, Family Forum",
      image: "/images/WhatsApp-Image-2024-07-18-at-4.41.09-AM.jpeg",
    },
    {
      text: "Redeemer's University focus on delivering high-quality education, in a campus that is well equipped with modern facilities for training and research.",
      name: "Pastor Johnson Olupona",
      role: "Parent",
      image: "/images/WhatsApp-Image-2024-07-17-at-5.47.54-AM.jpeg",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="section-label">Testimonials</span>
          <h2 className="text-section font-serif mt-3 mb-4">Proofs of Running with the Vision</h2>
          <div className="decorative-line" />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={fadeUpItem}
              className="quote-block"
            >
              <p className="text-gray-700 italic mb-6 relative z-10">{testimonial.text}</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#c9a227]/30"
                />
                <div>
                  <p className="font-semibold text-[#1a365d]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Available Faculties Section (links to /academics#faculties & official faculty sites)
function AvailableFacultiesSection() {
  return (
    <section className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="section-label">Available Faculties</span>
            <h2 className="text-section font-serif mt-3">9 Faculties, Endless Possibilities</h2>
            <p className="text-gray-600 mt-3 max-w-2xl">
              Explore our nine specialized faculties offering accredited degrees in medicine, engineering, computing, law, sciences, humanities, and management.
            </p>
          </div>
          <Link to="/academics#faculties" className="btn-outline shrink-0">
            Explore All Faculties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {AVAILABLE_FACULTIES_HOME.map((fac) => (
            <motion.div
              key={fac.shortCode}
              variants={fadeUpItem}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c9a227]">
                    {fac.shortCode}
                  </span>
                  <span className="text-xs text-gray-500 font-medium tabular-nums">
                    {fac.programmes} {fac.programmes === 1 ? 'Programme' : 'Programmes'}
                  </span>
                </div>
                <h3 className="text-lg font-serif font-bold text-[#1a365d] group-hover:text-[#c9a227] transition-colors mb-2">
                  {fac.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{fac.highlight}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs font-semibold">
                <Link
                  to="/academics#faculties"
                  className="text-[#1a365d] hover:text-[#c9a227] inline-flex items-center gap-1 transition-colors"
                >
                  View Programmes
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={fac.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c9a227] hover:text-[#1a365d] inline-flex items-center gap-1 transition-colors"
                >
                  Visit Site
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Research Without Borders Section
function ResearchWithoutBordersSection() {
  const featuredPartners = [
    'Harvard University',
    'Broad Institute (MIT & Harvard)',
    'Tulane University',
    'World Health Organization',
    'Wellcome Trust',
    'World Bank',
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="section-label">Global Footprint</span>
            <h2 className="text-section font-serif mt-3 mb-5">Research Without Borders</h2>
            <div className="decorative-line-left mb-6" />
            <p className="text-gray-600 leading-relaxed mb-5">
              Through the Institute of Genomics and Global Health (formerly ACEGID), ACEWATER, and
              faculty-led research clusters, Redeemer&apos;s University collaborates with premier universities,
              biomedical laboratories, and multilateral funding bodies across the globe.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-gray-100 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1a365d] tabular-nums">86</div>
                <div className="text-xs text-gray-600 mt-1">Organisations</div>
              </div>
              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-gray-100 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-[#1a365d] tabular-nums">64</div>
                <div className="text-xs text-gray-600 mt-1">Collaborators</div>
              </div>
              <div className="rounded-2xl bg-[#f8fafc] p-4 border border-gray-100 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-[#c9a227] tabular-nums">30</div>
                <div className="text-xs text-gray-600 mt-1">Funding Partners</div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-6">
              Featured global partners include {featuredPartners.join(', ')}, and 80+ institutions worldwide.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/global-research-collaborations" className="btn-primary">
                Explore All 86 Partners
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/international-faculty" className="btn-outline">
                International Faculty
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/research-lab.jpg"
                alt="Redeemer's University Research Laboratory"
                className="w-full h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/90 via-[#1a365d]/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="inline-flex items-center gap-2 text-[#c9a227] text-xs font-bold uppercase tracking-wider mb-1">
                  <Globe className="w-4 h-4" />
                  World Bank African Centre of Excellence
                </div>
                <p className="font-serif text-xl font-bold text-white">
                  Pioneering Pathogen Genomics & Sustainable Development in Africa
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Why Choose Redeemer's University Section
function WhyChooseRunSection() {
  return (
    <section className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="section-label">The RUN Advantage</span>
          <h2 className="text-section font-serif mt-3 mb-4">
            Why Choose Redeemer&apos;s University?
          </h2>
          <div className="decorative-line" />
        </div>

        {/* Top National Rankings Highlight */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {NATIONAL_RANKINGS_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-[#1a365d] text-white rounded-2xl p-6 flex items-start gap-4 shadow-md"
            >
              <div className="text-3xl font-serif font-bold text-[#c9a227] tabular-nums shrink-0">
                {item.rank}
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-white/75 text-xs mt-1 leading-relaxed">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 8 Official Advantages */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {WHY_CHOOSE_RUN.map((reason) => (
            <motion.div
              key={reason.number}
              variants={fadeUpItem}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="text-sm font-mono font-bold text-[#c9a227] mb-3 tabular-nums">
                {reason.number}
              </div>
              <h3 className="text-base font-serif font-bold text-[#1a365d] mb-2 leading-snug">
                {reason.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// The Special Call (Giving & Partnership Spotlight)
function SpecialCallSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="bg-[#f8fafc] rounded-3xl overflow-hidden border border-gray-100 grid lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[280px]">
            <img
              src="/images/why-choose-banner.jpg"
              alt="Friends of Redeemer's University"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#1a365d]/35" />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 md:p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-[#c9a227] text-xs font-bold uppercase tracking-wider mb-3">
              <HeartHandshake className="w-4 h-4" />
              The Special Call
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#1a365d] mb-4">
              Partner with Friends of Redeemer&apos;s University
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Pastor Enoch Adejare Adeboye has sounded a special call for financial and project-based
              partnerships to enlarge the vision of Redeemer&apos;s University. Join alumni, parents, and
              friends supporting student scholarships, research chairs, and enduring campus facilities.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/donation" className="btn-primary">
                Support the Vision
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/alumni" className="btn-outline">
                Explore RUN Alumni
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Email Updates & How Can We Help You Section
function EmailUpdatesAndHelpSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="section-padding bg-[#f8fafc]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Get Updates Via Email */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1a365d] text-[#c9a227] flex items-center justify-center mb-5">
                <Mail className="w-6 h-6" />
              </div>
              <span className="section-label">Stay Informed</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a365d] mt-2 mb-3">
                Get Updates Via Email
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Receive admission announcements, academic calendar notices, research breakthroughs, and campus newsletters directly in your inbox.
              </p>
            </div>

            {subscribed ? (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                You are subscribed to Redeemer&apos;s University updates.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for university updates"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-[#f8fafc] text-sm focus:outline-none focus:border-[#1a365d] focus:bg-white"
                />
                <button type="submit" className="btn-primary py-3 px-6 text-sm shrink-0">
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* How Can We Help You? */}
          <div className="bg-[#1a365d] text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#c9a227] flex items-center justify-center mb-5">
                <HelpCircle className="w-6 h-6" />
              </div>
              <span className="section-label text-[#c9a227]">Quick Navigator</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2 mb-3">
                How Can We Help You?
              </h2>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Jump straight to the official forms, entry criteria, calendar schedules, or support offices you need most.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { label: 'Post-UTME Criteria', href: '/post-utme-criteria' },
                { label: '2026/2027 Calendar', href: '/academic-calendar' },
                { label: 'University Documents', href: '/university-documents' },
                { label: 'Contact & Help Desk', href: '/contact' },
              ].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/10 hover:bg-[#c9a227] text-white text-sm font-medium transition-colors"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-20 cta-gradient">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.05 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Join thousands of students who have chosen Redeemer's University as their path to excellence. 
            Applications are now open for the upcoming academic session.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="btn-secondary">
              Apply Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-[#1a365d]">
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Home Component
export function Home() {
  return (
    <main>
      <HeroSection />
      <QuickLinksSection />
      <AboutSection />
      <ProgramsSection />
      <AvailableFacultiesSection />
      <ResearchWithoutBordersSection />
      <WhyChooseRunSection />
      <AwardsSection />
      <SpecialCallSection />
      <NewsSection />
      <TestimonialsSection />
      <EmailUpdatesAndHelpSection />
      <CTASection />
    </main>
  );
}
