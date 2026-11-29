import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Search,
  Clock,
  User,
  ArrowRight,
  ExternalLink,
  X,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { blogArticles, filterBlogPosts, type BlogArticle } from '@/data/insideRunData';

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

const categories = ['All', 'Public News', 'Student Stories', 'Business Zone', 'International News'];

export function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const filteredPosts = filterBlogPosts(blogArticles, activeCategory, searchQuery);
  const featuredPost = blogArticles[6]; // Team Havilah student innovation story

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/images/insiderun/blog/coding-comp.jpg"
            alt="Redeemer's University Blog"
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
            <span className="section-label">InsideRUN · Stories & Voices</span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              The RUN Blog
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed">
              Student wins, campus entrepreneurship, faculty breakthroughs, and global rankings from the Redeemer&apos;s University community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Spotlight */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            
            className="grid lg:grid-cols-12 gap-0 rounded-3xl overflow-hidden bg-[#f8fafc] border border-gray-100 shadow-lg group"
          >
            <div className="lg:col-span-6 h-80 lg:h-full overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c9a227] mb-3">
                <span>Featured Spotlight</span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.category}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1a365d] mb-4 leading-snug">
                {featuredPost.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{featuredPost.excerpt}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#c9a227]" />
                  {featuredPost.author}
                </span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.date}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#c9a227]" />
                  {featuredPost.readTime}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(featuredPost)}
                  className="btn-primary whitespace-nowrap"
                >
                  Read Full Story
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={featuredPost.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline whitespace-nowrap"
                >
                  Open on RUN Blog
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-8 bg-white border-y border-gray-100">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter blog posts by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-[#1a365d] text-white shadow-sm'
                      : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="blog-search" className="sr-only">
                Search RUN Blog stories
              </label>
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories, topics, students..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-[#f8fafc] text-sm text-gray-800 focus:outline-none focus:bg-white focus:border-[#c9a227] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Articles Grid */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-gray-600 tabular-nums">
              Showing <strong className="text-[#1a365d]">{filteredPosts.length}</strong>{' '}
              {filteredPosts.length === 1 ? 'story' : 'stories'}
            </p>
            {(activeCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="text-sm font-medium text-[#1a365d] hover:text-[#c9a227] transition-colors"
              >
                Reset filters
              </button>
            )}
          </div>

          <motion.div
            key={`${activeCategory}-${searchQuery}`}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredPosts.map((post) => (
              <motion.article
                key={post.id}
                variants={fadeUpItem}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="card flex flex-col group"
              >
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <span className="font-semibold text-[#c9a227]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-[#1a365d] mb-3 group-hover:text-[#c9a227] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-gray-500 truncate">{post.author}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(post)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors whitespace-nowrap"
                    >
                      Read Story
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <h3 className="text-xl font-serif font-semibold text-[#1a365d] mb-2">No stories found</h3>
              <p className="text-gray-500 text-sm mb-6">
                Try a different search keyword or switch back to All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="btn-primary"
              >
                Show All Stories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 cta-gradient text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Explore the Full Archive on RUN Blog</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Visit the official Redeemer&apos;s University Blog portal for historical posts, student commentary, and campus features.
          </p>
          <a
            href="https://blog.run.edu.ng/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary whitespace-nowrap"
          >
            Visit blog.run.edu.ng
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
            onClick={() => setSelectedArticle(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-reader-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article reader"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#1a365d] hover:bg-white flex items-center justify-center shadow-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e8d589] mb-2">
                    <span>{selectedArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedArticle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <h2 id="blog-reader-title" className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
                    {selectedArticle.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-10">
                <div className="p-5 rounded-2xl bg-[#f8fafc] border border-gray-100 mb-6">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#c9a227] mb-3">
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {selectedArticle.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#c9a227] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 text-gray-700 leading-relaxed mb-8">
                  {selectedArticle.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-sm text-gray-500">By {selectedArticle.author}</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(null)}
                      className="px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      Close
                    </button>
                    <a
                      href={selectedArticle.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary whitespace-nowrap"
                    >
                      View Original Post
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
