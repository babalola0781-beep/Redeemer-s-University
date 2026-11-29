import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Calendar, ArrowRight, User, Tag, X, CheckCircle2 } from 'lucide-react';

interface NewsArticle {
  title: string;
  excerpt: string;
  body: string[];
  date: string;
  author: string;
  category: string;
  image: string;
}

const featuredArticle: NewsArticle = {
  title: "Redeemer's University Business School Debuts in Executive Education",
  excerpt: "Redeemer's University Business School has made its debut in executive business education in Nigeria, offering world-class MBA programs designed for professionals seeking to advance their careers.",
  body: [
    "Redeemer's University Business School (RUNBS) has officially launched its Executive Education and MBA offerings, bringing ethical leadership training and modern management research to senior professionals across Nigeria and West Africa.",
    "Designed in partnership with industry leaders and seasoned academics, the programmes combine flexible hybrid modules, real-world case studies, and mentorship from accomplished executives to prepare graduates for boardroom and entrepreneurial impact.",
    "Speaking at the launch in Ede, university leadership emphasized that RUNBS reflects the institution's mission to raise transformational leaders who unite global competence with sound character."
  ],
  date: 'March 15, 2025',
  author: 'Corporate Affairs',
  category: 'Featured',
  image: '/images/FSS.jpeg',
};

const allArticles: NewsArticle[] = [
  {
    title: 'RUN Partners with Sickle Cell Foundation for Awareness Campaign',
    excerpt: 'The university hosted a one-day sensitisation program on sickle cell disorder, bringing together medical professionals and students.',
    body: [
      "Redeemer's University partnered with the Sickle Cell Foundation Nigeria to host a campus-wide sensitisation and genotype awareness campaign for students, staff, and neighbouring communities.",
      "Medical specialists from the Faculty of Basic Medical Sciences and guest clinicians led interactive sessions on early screening, genetic counselling, and evidence-based care for individuals living with sickle cell disorder.",
      "Participants also benefited from complimentary health guidance and educational resources distributed across the university auditorium."
    ],
    date: 'March 10, 2025',
    author: 'Communications',
    category: 'University News',
    image: '/images/CGHDS2.jpeg',
  },
  {
    title: 'Preparing Finalists for NYSC: RUN Hosts Briefing Session',
    excerpt: 'NYSC officials joined RUN staff to prepare graduating students for their national service year.',
    body: [
      "The Division of Student Affairs hosted a comprehensive pre-mobilisation briefing with officials of the National Youth Service Corps (NYSC) to guide final-year students through registration, camp orientation, and primary assignment expectations.",
      "Officials walked prospective corps members through Senate list verification, online portal guidelines, and skills acquisition opportunities available during the service year.",
      "University advisers commended the graduating cohort for their discipline and encouraged them to serve as proud ambassadors of Redeemer's University across the nation."
    ],
    date: 'March 5, 2025',
    author: 'Student Affairs',
    category: 'Announcement',
    image: '/images/043A4070.jpg',
  },
  {
    title: 'New Research Grant Awarded to Faculty of Natural Sciences',
    excerpt: 'The Department of Biochemistry has secured a major research grant for infectious disease studies.',
    body: [
      "Researchers in the Faculty of Natural Sciences have secured a competitive multi-year research grant supporting molecular surveillance and therapeutic discovery for emerging infectious diseases in West Africa.",
      "Working alongside the Institute of Genomics and Global Health (IGH), the team will expand laboratory training for postgraduate fellows and accelerate translational diagnostics.",
      "The grant reinforces Redeemer's University's standing as a leading hub for high-impact biomedical and scientific research on the continent."
    ],
    date: 'February 28, 2025',
    author: 'Research Office',
    category: 'Research',
    image: '/images/tau-visit-400x250.jpg',
  },
  {
    title: 'RUNSA Elections: New Student Leaders Elected',
    excerpt: "Students have elected new representatives to lead the Redeemer's University Student Association.",
    body: [
      "Students across all nine faculties turned out in an orderly, transparent electronic ballot to elect the new executive council of the Redeemer's University Student Association (RUNSA).",
      "The newly inaugurated executives pledged to champion student welfare, strengthen academic support groups, and expand cultural and sporting initiatives throughout the academic session.",
      "University management congratulated the winners and reaffirmed its commitment to collaborative student governance."
    ],
    date: 'February 20, 2025',
    author: 'Student Affairs',
    category: 'Student Life',
    image: '/images/greenhouse3-scaled.jpg',
  },
  {
    title: 'International Conference on Sustainable Development',
    excerpt: 'The Faculty of Social Sciences hosted experts from across Africa to discuss sustainable development goals.',
    body: [
      "Scholars, policy analysts, and development practitioners gathered at the Ede campus for the annual International Conference on Sustainable Development hosted by the Faculty of Social Sciences.",
      "Keynote presentations examined climate resilience, inclusive governance, youth entrepreneurship, and social innovation aligned with the United Nations Sustainable Development Goals.",
      "Selected peer-reviewed papers from the conference are scheduled for publication in the university's interdisciplinary research journal."
    ],
    date: 'February 15, 2025',
    author: 'Academic Affairs',
    category: 'Events',
    image: '/images/Award-rankings-banner-1.jpg',
  },
  {
    title: 'New E-Learning Platform Launched',
    excerpt: 'The university has launched an enhanced e-learning platform to support hybrid learning.',
    body: [
      "The Directorate of Information and Communication Technology has rolled out an upgraded Learning Management System designed to streamline lecture materials, interactive quizzes, and faculty feedback.",
      "Built for fast mobile and desktop access across campus residences, the platform integrates directly with digital library databases to support independent research.",
      "Orientation workshops for lecturers and students are ongoing across all faculties to ensure smooth adoption this semester."
    ],
    date: 'February 10, 2025',
    author: 'ICT Department',
    category: 'Technology',
    image: '/images/11prof-400x250.jpg',
  },
];

const categories = ['All', 'University News', 'Research', 'Student Life', 'Events', 'Announcement', 'Technology'];

export function News() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const filteredArticles = activeCategory === 'All'
    ? allArticles
    : allArticles.filter(a => a.category === activeCategory);

  useEffect(() => {
    if (!selectedArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <main>
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/images/043A4070.jpg"
            alt="News and Events"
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
            className="glass-dark inline-block p-8 md:p-12 rounded-3xl backdrop-blur-md"
          >
            <span className="section-label">Updates</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              News & Events
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
              Stay updated with the latest happenings at Redeemer's University.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-8 items-center bg-[#f8fafc] rounded-2xl overflow-hidden group border border-gray-100"
          >
            <div className="h-80 lg:h-full overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8 lg:p-12">
              <span className="badge mb-4">{featuredArticle.category}</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
                {featuredArticle.title}
              </h2>
              <p className="text-gray-600 mb-6">{featuredArticle.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {featuredArticle.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {featuredArticle.author}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(featuredArticle)}
                className="btn-primary"
              >
                Read Full Story
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Categories functional filter */}
      <section className="py-8 bg-white border-y border-gray-100">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#1a365d] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={`${activeCategory}-${article.title}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25), ease: 'easeOut' }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onClick={() => setSelectedArticle(article)}
                className="card group cursor-pointer flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium">
                      <Tag className="w-3 h-3" />
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {article.date}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-3 group-hover:text-[#c9a227] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">{article.excerpt}</p>
                  <span className="inline-flex items-center text-sm font-medium text-[#1a365d] group-hover:text-[#c9a227] transition-colors">
                    Read Story
                    <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 md:py-20 cta-gradient">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.05 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl font-serif font-bold text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-white/80 mb-8">
              Get the latest news and updates delivered directly to your inbox.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white">
                <CheckCircle2 className="w-5 h-5 text-[#c9a227] flex-shrink-0" />
                <span className="text-sm sm:text-base">
                  Thank you for subscribing. Campus news and updates will be sent to your inbox.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-lg bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#c9a227]"
                />
                <button type="submit" className="btn-secondary justify-center">
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Story Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={selectedArticle.title}
            >
              <div className="relative h-56 sm:h-72 overflow-hidden">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="badge">{selectedArticle.category}</span>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#c9a227]" />
                    {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#c9a227]" />
                    {selectedArticle.author}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1a365d] mb-5">
                  {selectedArticle.title}
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  {selectedArticle.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="btn-outline"
                  >
                    Close Story
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

