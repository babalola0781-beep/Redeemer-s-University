import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  Grid,
  Images,
  LayoutGrid,
  Search,
  X,
} from 'lucide-react';
import {
  filterGalleryAlbums,
  flattenGalleryPhotos,
  galleryAlbums,
  getGalleryAlbumById,
  type GalleryAlbum,
  type GalleryPhotoWithAlbum,
} from '@/data/insideRunData';

const categories = [
  'All',
  'Convocation',
  'Leadership',
  'Campus & Facilities',
  'Academic & Workshops',
  'Community',
];

const PHOTOS_BATCH_SIZE = 24;

export function PhotoGallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'albums' | 'photos'>('albums');
  const [visiblePhotosCount, setVisiblePhotosCount] = useState(PHOTOS_BATCH_SIZE);
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryPhotoWithAlbum[];
    index: number;
  } | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const contentTopRef = useRef<HTMLDivElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const selectedAlbumId = searchParams.get('album');
  const selectedAlbum: GalleryAlbum | null = useMemo(
    () => getGalleryAlbumById(galleryAlbums, selectedAlbumId),
    [selectedAlbumId]
  );

  const filteredAlbums = useMemo(
    () => filterGalleryAlbums(galleryAlbums, activeCategory, searchTerm),
    [activeCategory, searchTerm]
  );

  const allFilteredPhotos = useMemo(
    () => flattenGalleryPhotos(filteredAlbums),
    [filteredAlbums]
  );

  const selectedAlbumPhotos = useMemo(
    () => (selectedAlbum ? flattenGalleryPhotos([selectedAlbum]) : []),
    [selectedAlbum]
  );

  const totalPhotos = useMemo(
    () => galleryAlbums.reduce((sum, album) => sum + album.photoCount, 0),
    []
  );

  const selectedAlbumIndex = useMemo(
    () => (selectedAlbum ? galleryAlbums.findIndex((a) => a.id === selectedAlbum.id) : -1),
    [selectedAlbum]
  );

  const previousAlbum =
    selectedAlbumIndex > 0 ? galleryAlbums[selectedAlbumIndex - 1] : null;
  const nextAlbum =
    selectedAlbumIndex >= 0 && selectedAlbumIndex < galleryAlbums.length - 1
      ? galleryAlbums[selectedAlbumIndex + 1]
      : null;

  const activeLightboxPhoto: GalleryPhotoWithAlbum | null =
    lightboxState && lightboxState.items[lightboxState.index]
      ? lightboxState.items[lightboxState.index]
      : null;

  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState]);

  useEffect(() => {
    if (!lightboxState || !filmstripRef.current) return;
    const activeThumb = filmstripRef.current.querySelector<HTMLElement>(
      `[data-thumb-index="${lightboxState.index}"]`
    );
    activeThumb?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [lightboxState]);

  const openAlbum = (albumId: string) => {
    setSearchParams({ album: albumId });
    setVisiblePhotosCount(PHOTOS_BATCH_SIZE);
    setLightboxState(null);
    requestAnimationFrame(() => {
      contentTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const closeAlbum = () => {
    setSearchParams({});
    setVisiblePhotosCount(PHOTOS_BATCH_SIZE);
    setLightboxState(null);
  };

  const openPhotoLightbox = (items: GalleryPhotoWithAlbum[], index: number) => {
    setLightboxState({ items, index });
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisiblePhotosCount(PHOTOS_BATCH_SIZE);
    setLightboxState(null);
    if (selectedAlbum) {
      setSearchParams({});
    }
  };

  const handleViewModeChange = (mode: 'albums' | 'photos') => {
    setViewMode(mode);
    setVisiblePhotosCount(PHOTOS_BATCH_SIZE);
    if (selectedAlbum) {
      setSearchParams({});
    }
  };

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section ref={heroRef} className="relative min-h-[65vh] flex items-center bg-[#1a365d] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src={selectedAlbum ? selectedAlbum.coverImage : '/images/exh1-scaled.jpg'}
            alt={selectedAlbum ? selectedAlbum.title : "Redeemer's University Photo Gallery"}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.dataset.fallbackApplied) {
                target.dataset.fallbackApplied = 'true';
                target.src = '/images/exh1-scaled.jpg';
              }
            }}
            className="w-full h-[130%] object-cover"
          />
          <div className="absolute inset-0 bg-[#1a365d]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#1a365d]" />
        </motion.div>

        <div className="relative z-10 container-custom text-center text-white pt-32 pb-20">
          <motion.div
            key={selectedAlbum ? selectedAlbum.id : 'gallery-root'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-dark inline-block p-8 md:p-12 rounded-3xl backdrop-blur-md border border-white/10 max-w-4xl"
          >
            <span className="section-label">
              {selectedAlbum
                ? `InsideRUN · ${selectedAlbum.category}`
                : 'InsideRUN · Complete Visual Archive'}
            </span>
            <h1 className="text-page-hero font-serif font-bold mt-4 mb-6">
              {selectedAlbum ? selectedAlbum.title : 'Photo Gallery'}
            </h1>
            <div className="w-16 h-0.5 bg-[#c9a227] mx-auto mb-6" />
            <p className="text-white/85 max-w-2xl mx-auto text-lg leading-relaxed mb-6">
              {selectedAlbum
                ? selectedAlbum.caption
                : 'Explore every official campus album and photograph across convocations, leadership milestones, facility commissionings, workshops, and community life.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/80 tabular-nums">
              {selectedAlbum ? (
                <>
                  <span>
                    <strong className="text-[#e8d589]">{selectedAlbum.photoCount}</strong>{' '}
                    {selectedAlbum.photoCount === 1 ? 'Photo' : 'Photos'} in Album
                  </span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => openPhotoLightbox(selectedAlbumPhotos, 0)}
                    className="inline-flex items-center gap-2 text-[#e8d589] hover:text-white font-semibold transition-colors"
                  >
                    <Expand className="w-4 h-4" />
                    Start Full-Screen Slideshow
                  </button>
                </>
              ) : (
                <>
                  <span>
                    <strong className="text-[#e8d589]">{galleryAlbums.length}</strong> Complete Albums
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[#e8d589]">{totalPhotos.toLocaleString()}</strong> Photos Hosted Here
                  </span>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <div ref={contentTopRef} className="scroll-mt-24" />

      {/* Filter, View Mode & Search Bar */}
      <section className="py-7 bg-white border-b border-gray-100">
        <div className="container-custom">
          {selectedAlbum ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={closeAlbum}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors self-start"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All {galleryAlbums.length} Albums
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-gray-500 tabular-nums">
                  Viewing{' '}
                  <strong className="text-[#1a365d]">
                    {Math.min(visiblePhotosCount, selectedAlbumPhotos.length)}
                  </strong>{' '}
                  of <strong className="text-[#1a365d]">{selectedAlbumPhotos.length}</strong>{' '}
                  {selectedAlbumPhotos.length === 1 ? 'photo' : 'photos'}
                </span>
                <button
                  type="button"
                  onClick={() => openPhotoLightbox(selectedAlbumPhotos, 0)}
                  className="btn-primary py-2.5 px-5 text-sm"
                >
                  <Expand className="w-4 h-4" />
                  Launch Slideshow
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Filter gallery by category"
                >
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === category}
                      onClick={() => handleCategoryChange(category)}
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

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div
                    className="inline-flex rounded-lg border border-gray-200 bg-[#f8fafc] p-1 shrink-0"
                    role="group"
                    aria-label="Gallery view mode"
                  >
                    <button
                      type="button"
                      onClick={() => handleViewModeChange('albums')}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                        viewMode === 'albums'
                          ? 'bg-[#1a365d] text-white shadow-sm'
                          : 'text-gray-600 hover:text-[#1a365d]'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      Albums ({filteredAlbums.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleViewModeChange('photos')}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                        viewMode === 'photos'
                          ? 'bg-[#1a365d] text-white shadow-sm'
                          : 'text-gray-600 hover:text-[#1a365d]'
                      }`}
                    >
                      <Grid className="w-3.5 h-3.5" />
                      All Photos ({allFilteredPhotos.length.toLocaleString()})
                    </button>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <label htmlFor="gallery-search" className="sr-only">
                      Search photo albums
                    </label>
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="gallery-search"
                      type="search"
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setVisiblePhotosCount(PHOTOS_BATCH_SIZE);
                        setLightboxState(null);
                      }}
                      placeholder="Search albums & events..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-[#f8fafc] text-sm text-gray-800 focus:outline-none focus:bg-white focus:border-[#c9a227]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Gallery Body */}
      <section className="section-padding bg-[#f8fafc]">
        <div className="container-custom">
          {selectedAlbum ? (
            /* FULL IN-SITE ALBUM VIEW */
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {selectedAlbumPhotos.slice(0, visiblePhotosCount).map((photo, idx) => (
                  <motion.button
                    key={photo.id}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: Math.min((idx % PHOTOS_BATCH_SIZE) * 0.02, 0.35) }}
                    onClick={() => openPhotoLightbox(selectedAlbumPhotos, idx)}
                    aria-label={`View ${photo.alt} in full screen`}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4 text-white">
                      <span className="text-xs font-semibold tabular-nums">
                        Photo {photo.photoNumber} of {photo.albumTotal}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {visiblePhotosCount < selectedAlbumPhotos.length && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setVisiblePhotosCount((prev) => prev + PHOTOS_BATCH_SIZE)}
                    className="btn-primary"
                  >
                    Load More Photos ({selectedAlbumPhotos.length - visiblePhotosCount} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisiblePhotosCount(selectedAlbumPhotos.length)}
                    className="btn-outline"
                  >
                    Show All {selectedAlbumPhotos.length} Photos
                  </button>
                </div>
              )}

              {/* Previous / Next Album Switcher */}
              <div className="mt-14 pt-8 border-t border-gray-200 grid sm:grid-cols-2 gap-4">
                {previousAlbum ? (
                  <button
                    type="button"
                    onClick={() => openAlbum(previousAlbum.id)}
                    className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#c9a227] shadow-sm hover:shadow-md transition-all text-left flex items-center gap-4 group"
                  >
                    <img
                      src={previousAlbum.coverImage}
                      alt={previousAlbum.title}
                      loading="lazy"
                      className="w-20 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Previous Album
                      </span>
                      <p className="font-serif font-semibold text-[#1a365d] group-hover:text-[#c9a227] transition-colors truncate mt-0.5">
                        {previousAlbum.title}
                      </p>
                      <span className="text-xs text-gray-500 tabular-nums">
                        {previousAlbum.photoCount} Photos
                      </span>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextAlbum && (
                  <button
                    type="button"
                    onClick={() => openAlbum(nextAlbum.id)}
                    className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#c9a227] shadow-sm hover:shadow-md transition-all text-right flex items-center justify-end gap-4 group"
                  >
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Next Album
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                      <p className="font-serif font-semibold text-[#1a365d] group-hover:text-[#c9a227] transition-colors truncate mt-0.5">
                        {nextAlbum.title}
                      </p>
                      <span className="text-xs text-gray-500 tabular-nums">
                        {nextAlbum.photoCount} Photos
                      </span>
                    </div>
                    <img
                      src={nextAlbum.coverImage}
                      alt={nextAlbum.title}
                      loading="lazy"
                      className="w-20 h-14 rounded-lg object-cover shrink-0"
                    />
                  </button>
                )}
              </div>
            </div>
          ) : viewMode === 'albums' ? (
            /* ALL 42 ALBUMS GRID */
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <p className="text-sm text-gray-600 tabular-nums">
                  Showing <strong className="text-[#1a365d]">{filteredAlbums.length}</strong>{' '}
                  {filteredAlbums.length === 1 ? 'album' : 'albums'} containing{' '}
                  <strong className="text-[#1a365d]">
                    {allFilteredPhotos.length.toLocaleString()}
                  </strong>{' '}
                  photos
                </p>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('photos')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors"
                >
                  Browse All {allFilteredPhotos.length.toLocaleString()} Photos
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {filteredAlbums.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredAlbums.map((album) => {
                    const previewStrip = album.photos.slice(1, 4);
                    return (
                      <motion.article
                        key={album.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ y: -6, transition: { duration: 0.2 } }}
                        className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col group"
                      >
                        <button
                          type="button"
                          onClick={() => openAlbum(album.id)}
                          aria-label={`Open ${album.title} album (${album.photoCount} photos)`}
                          className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 text-left"
                        >
                          <img
                            src={album.coverImage}
                            alt={album.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                            <span className="font-medium tracking-wide">{album.category}</span>
                            <span className="inline-flex items-center gap-1.5 tabular-nums font-semibold">
                              <Images className="w-3.5 h-3.5 text-[#e8d589]" />
                              {album.photoCount} {album.photoCount === 1 ? 'Photo' : 'Photos'}
                            </span>
                          </div>
                        </button>

                        {previewStrip.length > 0 && (
                          <div className="grid grid-cols-3 gap-1 px-3 pt-2.5 bg-white">
                            {previewStrip.map((thumb, tIdx) => (
                              <button
                                key={thumb.id}
                                type="button"
                                onClick={() =>
                                  openPhotoLightbox(flattenGalleryPhotos([album]), tIdx + 1)
                                }
                                aria-label={`Preview photo ${tIdx + 2} from ${album.title}`}
                                className="aspect-[16/10] rounded-md overflow-hidden bg-gray-100 hover:opacity-90 transition-opacity"
                              >
                                <img
                                  src={thumb.src}
                                  alt={thumb.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-lg font-serif font-semibold text-[#1a365d] group-hover:text-[#c9a227] transition-colors mb-2 leading-snug">
                              <button
                                type="button"
                                onClick={() => openAlbum(album.id)}
                                className="text-left hover:underline"
                              >
                                {album.title}
                              </button>
                            </h3>
                            <p className="text-sm text-gray-600 leading-relaxed mb-5">
                              {album.caption}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => openAlbum(album.id)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors"
                            >
                              Open Full Album
                              <ArrowRight className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openPhotoLightbox(flattenGalleryPhotos([album]), 0)
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#1a365d] transition-colors whitespace-nowrap"
                            >
                              <Expand className="w-3.5 h-3.5" />
                              Slideshow
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                  <Camera className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-xl font-serif font-semibold text-[#1a365d] mb-2">
                    No albums found
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Try another keyword or reset your category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchTerm('');
                    }}
                    className="btn-primary"
                  >
                    Show All Albums
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* UNIFIED ALL-PHOTOS WALL */
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                <p className="text-sm text-gray-600 tabular-nums">
                  Showing{' '}
                  <strong className="text-[#1a365d]">
                    {Math.min(visiblePhotosCount, allFilteredPhotos.length).toLocaleString()}
                  </strong>{' '}
                  of{' '}
                  <strong className="text-[#1a365d]">
                    {allFilteredPhotos.length.toLocaleString()}
                  </strong>{' '}
                  photos
                </p>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('albums')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a365d] hover:text-[#c9a227] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Switch to Albums View
                </button>
              </div>

              {allFilteredPhotos.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {allFilteredPhotos.slice(0, visiblePhotosCount).map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => openPhotoLightbox(allFilteredPhotos, idx)}
                        aria-label={`Open ${photo.alt} in lightbox`}
                        className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all text-left"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
                          <span className="text-[11px] uppercase tracking-wider text-[#e8d589] font-semibold">
                            {photo.albumCategory}
                          </span>
                          <span className="text-sm font-serif font-semibold line-clamp-1">
                            {photo.albumTitle}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {visiblePhotosCount < allFilteredPhotos.length && (
                    <div className="mt-10 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisiblePhotosCount((prev) => prev + PHOTOS_BATCH_SIZE)}
                        className="btn-primary"
                      >
                        Load More Photos (
                        {(allFilteredPhotos.length - visiblePhotosCount).toLocaleString()} remaining)
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                  <Camera className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-xl font-serif font-semibold text-[#1a365d] mb-2">
                    No photos found
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Try another search term or reset the category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchTerm('');
                    }}
                    className="btn-primary"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Full-Screen Photo Lightbox with Thumbnail Filmstrip */}
      <AnimatePresence>
        {activeLightboxPhoto && lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
            onClick={() => setLightboxState(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-photo-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl w-full bg-[#0f1f38] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[94vh]"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 text-white shrink-0">
                <div className="min-w-0 pr-4">
                  <p className="text-xs uppercase tracking-widest text-[#c9a227] font-semibold">
                    {activeLightboxPhoto.albumCategory} · Photo {lightboxState.index + 1} of{' '}
                    {lightboxState.items.length}
                  </p>
                  <h2 id="lightbox-photo-title" className="font-serif text-lg sm:text-xl font-bold truncate">
                    {activeLightboxPhoto.albumTitle}
                  </h2>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeLightboxPhoto.src}
                    download={`${activeLightboxPhoto.id}.jpg`}
                    aria-label="Download photo"
                    className="h-10 px-3.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxState(null)}
                    aria-label="Close lightbox"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Lightbox Main Image */}
              <div className="relative bg-black flex-1 min-h-0 flex items-center justify-center overflow-hidden">
                <img
                  key={activeLightboxPhoto.id}
                  src={activeLightboxPhoto.src}
                  alt={activeLightboxPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[62vh] max-w-full w-auto object-contain"
                />
                {lightboxState.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.items.length) % prev.items.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/65 hover:bg-[#c9a227] text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState((prev) =>
                          prev
                            ? { ...prev, index: (prev.index + 1) % prev.items.length }
                            : null
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/65 hover:bg-[#c9a227] text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Filmstrip (shows up to a fast sliding window around current index if > 80 items, or all items in album) */}
              {lightboxState.items.length > 1 && (
                <div className="bg-[#0a1628] border-t border-white/10 px-4 py-3 shrink-0">
                  <div
                    ref={filmstripRef}
                    className="flex items-center gap-2 overflow-x-auto pb-1"
                  >
                    {lightboxState.items.slice(0, 120).map((thumb, idx) => (
                      <button
                        key={thumb.id}
                        type="button"
                        data-thumb-index={idx}
                        onClick={() =>
                          setLightboxState((prev) => (prev ? { ...prev, index: idx } : null))
                        }
                        aria-label={`Jump to photo ${idx + 1}`}
                        className={`relative w-16 h-11 rounded-md overflow-hidden shrink-0 transition-all border-2 ${
                          idx === lightboxState.index
                            ? 'border-[#c9a227] opacity-100 scale-105'
                            : 'border-transparent opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={thumb.src}
                          alt={thumb.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Bar */}
              <div className="px-5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-white text-xs sm:text-sm shrink-0 bg-[#0f1f38]">
                <span className="text-white/75">
                  Album photo {activeLightboxPhoto.photoNumber} of {activeLightboxPhoto.albumTotal}
                </span>
                {!selectedAlbum && (
                  <button
                    type="button"
                    onClick={() => openAlbum(activeLightboxPhoto.albumId)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#e8d589] hover:text-white transition-colors"
                  >
                    Open Full Album ({activeLightboxPhoto.albumTotal} Photos)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
