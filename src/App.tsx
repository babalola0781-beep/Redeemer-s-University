import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  Component,
  Suspense,
  lazy,
  useState,
  useEffect,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { IntroScreen } from './components/IntroScreen';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

function lazyWithRetry<T extends ComponentType<Record<string, never>>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (firstError) {
      // Retry once after a short delay in case of a transient proxy/network hiccup
      await new Promise((resolve) => window.setTimeout(resolve, 400));
      try {
        return await factory();
      } catch {
        throw firstError;
      }
    }
  });
}

const Home = lazyWithRetry(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const About = lazyWithRetry(() => import('./pages/About').then((m) => ({ default: m.About })));
const Academics = lazyWithRetry(() => import('./pages/Academics').then((m) => ({ default: m.Academics })));
const Admissions = lazyWithRetry(() => import('./pages/Admissions').then((m) => ({ default: m.Admissions })));
const CampusLife = lazyWithRetry(() => import('./pages/CampusLife').then((m) => ({ default: m.CampusLife })));
const News = lazyWithRetry(() => import('./pages/News').then((m) => ({ default: m.News })));
const Contact = lazyWithRetry(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const StudentLeadership = lazyWithRetry(() => import('./pages/StudentLeadership').then((m) => ({ default: m.StudentLeadership })));
const Accommodation = lazyWithRetry(() => import('./pages/Accommodation').then((m) => ({ default: m.Accommodation })));
const Library = lazyWithRetry(() => import('./pages/Library').then((m) => ({ default: m.Library })));
const Sports = lazyWithRetry(() => import('./pages/Sports').then((m) => ({ default: m.Sports })));
const Dining = lazyWithRetry(() => import('./pages/Dining').then((m) => ({ default: m.Dining })));
const OurHistory = lazyWithRetry(() => import('./pages/OurHistory').then((m) => ({ default: m.OurHistory })));
const MottoLogoAnthem = lazyWithRetry(() => import('./pages/MottoLogoAnthem').then((m) => ({ default: m.MottoLogoAnthem })));
const Governance = lazyWithRetry(() => import('./pages/Governance').then((m) => ({ default: m.Governance })));
const DirectoratesCentres = lazyWithRetry(() => import('./pages/DirectoratesCentres').then((m) => ({ default: m.DirectoratesCentres })));
const DAPQA = lazyWithRetry(() => import('./pages/DAPQA').then((m) => ({ default: m.DAPQA })));
const DEST = lazyWithRetry(() => import('./pages/DEST').then((m) => ({ default: m.DEST })));
const DGSP = lazyWithRetry(() => import('./pages/DGSP').then((m) => ({ default: m.DGSP })));
const InternalAudit = lazyWithRetry(() => import('./pages/InternalAudit').then((m) => ({ default: m.InternalAudit })));
const CGHDS = lazyWithRetry(() => import('./pages/CGHDS').then((m) => ({ default: m.CGHDS })));
const RUNCEDS = lazyWithRetry(() => import('./pages/RUNCEDS').then((m) => ({ default: m.RUNCEDS })));
const AwardsRankings = lazyWithRetry(() => import('./pages/AwardsRankings').then((m) => ({ default: m.AwardsRankings })));
const Anniversary20 = lazyWithRetry(() => import('./pages/Anniversary20').then((m) => ({ default: m.Anniversary20 })));
const FoundationJUPEB = lazyWithRetry(() => import('./pages/FoundationJUPEB').then((m) => ({ default: m.FoundationJUPEB })));
const STUWES = lazyWithRetry(() => import('./pages/STUWES').then((m) => ({ default: m.STUWES })));
const Blog = lazyWithRetry(() => import('./pages/Blog').then((m) => ({ default: m.Blog })));
const CampusGuide = lazyWithRetry(() => import('./pages/CampusGuide').then((m) => ({ default: m.CampusGuide })));
const Newsletter = lazyWithRetry(() => import('./pages/Newsletter').then((m) => ({ default: m.Newsletter })));
const PhotoGallery = lazyWithRetry(() => import('./pages/PhotoGallery').then((m) => ({ default: m.PhotoGallery })));
const Research = lazyWithRetry(() => import('./pages/Research').then((m) => ({ default: m.Research })));
const Transcripts = lazyWithRetry(() => import('./pages/Transcripts').then((m) => ({ default: m.Transcripts })));
const GlobalResearchCollaborations = lazyWithRetry(() =>
  import('./pages/GlobalResearchCollaborations').then((m) => ({ default: m.GlobalResearchCollaborations }))
);
const Alumni = lazyWithRetry(() => import('./pages/Alumni').then((m) => ({ default: m.Alumni })));
const Donation = lazyWithRetry(() => import('./pages/Donation').then((m) => ({ default: m.Donation })));
const InternationalFaculty = lazyWithRetry(() =>
  import('./pages/InternationalFaculty').then((m) => ({ default: m.InternationalFaculty }))
);
const ConvocationPublications = lazyWithRetry(() =>
  import('./pages/ConvocationPublications').then((m) => ({ default: m.ConvocationPublications }))
);
const JobOffers = lazyWithRetry(() => import('./pages/JobOffers').then((m) => ({ default: m.JobOffers })));
const FinancialStatements = lazyWithRetry(() =>
  import('./pages/FinancialStatements').then((m) => ({ default: m.FinancialStatements }))
);
const DIRP = lazyWithRetry(() => import('./pages/DIRP').then((m) => ({ default: m.DIRP })));
const PostUTMECriteria = lazyWithRetry(() =>
  import('./pages/PostUTMECriteria').then((m) => ({ default: m.PostUTMECriteria }))
);
const AcademicCalendar = lazyWithRetry(() =>
  import('./pages/AcademicCalendar').then((m) => ({ default: m.AcademicCalendar }))
);
const InternationalStudents = lazyWithRetry(() =>
  import('./pages/InternationalStudents').then((m) => ({ default: m.InternationalStudents }))
);
const UniversityDocuments = lazyWithRetry(() =>
  import('./pages/UniversityDocuments').then((m) => ({ default: m.UniversityDocuments }))
);
const CampusMinistry = lazyWithRetry(() =>
  import('./pages/CampusMinistry').then((m) => ({ default: m.CampusMinistry }))
);
const PolicySuites = lazyWithRetry(() =>
  import('./pages/PolicySuites').then((m) => ({ default: m.PolicySuites }))
);
const Events = lazyWithRetry(() => import('./pages/Events').then((m) => ({ default: m.Events })));

declare global {
  interface Window {
    __RUN_APP_MOUNTED__?: boolean;
  }
}

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
};

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem('introShown') === 'true';
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem('introShown', 'true');
  } catch {
    // Ignore storage write failure in restricted contexts
  }
}

function PageLoader() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center bg-[#0d1b2a] text-white px-6">
      <div className="w-10 h-10 rounded-full border-2 border-[#c9a227]/30 border-t-[#c9a227] animate-spin mb-4" />
      <p className="text-xs uppercase tracking-[0.2em] text-white/75">Loading page...</p>
    </div>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || '' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0d1b2a] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8 text-center">
            <img
              src="/images/run-logo-intro.png"
              alt="Redeemer's University"
              className="w-20 h-20 object-contain mx-auto mb-5"
            />
            <h1 className="text-2xl font-serif font-bold mb-3">
              Something went wrong
            </h1>
            <p className="text-white/75 text-sm mb-4 leading-relaxed">
              The page encountered an unexpected issue while loading. Reload to continue browsing Redeemer's University.
            </p>
            {this.state.message && (
              <p className="text-xs text-[#c9a227] bg-black/25 rounded-lg p-3 mb-6 break-words">
                {this.state.message}
              </p>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-secondary w-full justify-center"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function ScrollRestoration() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 340);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollRestoration />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={pageTransition.initial}
          animate={pageTransition.animate}
          exit={pageTransition.exit}
          transition={pageTransition.transition}
          className="flex-1"
        >
          <Suspense fallback={<PageLoader />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academics" element={<Academics />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/campus-life" element={<CampusLife />} />
              <Route path="/news" element={<News />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/student-leadership" element={<StudentLeadership />} />
              <Route path="/accommodation" element={<Accommodation />} />
              <Route path="/library" element={<Library />} />
              <Route path="/sports" element={<Sports />} />
              <Route path="/dining" element={<Dining />} />
              <Route path="/history" element={<OurHistory />} />
              <Route path="/motto-logo-anthem" element={<MottoLogoAnthem />} />
              <Route path="/governance" element={<Governance />} />
              <Route path="/directorates-centres" element={<DirectoratesCentres />} />
              <Route path="/dapqa" element={<DAPQA />} />
              <Route path="/dest" element={<DEST />} />
              <Route path="/foundation-jupeb" element={<FoundationJUPEB />} />
              <Route path="/dgsp" element={<DGSP />} />
              <Route path="/internal-audit" element={<InternalAudit />} />
              <Route path="/cghds" element={<CGHDS />} />
              <Route path="/runceds" element={<RUNCEDS />} />
              <Route path="/awards-rankings" element={<AwardsRankings />} />
              <Route path="/20th-anniversary" element={<Anniversary20 />} />
              <Route path="/stuwes" element={<STUWES />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/campus-guide" element={<CampusGuide />} />
              <Route path="/newsletter" element={<Newsletter />} />
              <Route path="/photo-gallery" element={<PhotoGallery />} />
              <Route path="/research" element={<Research />} />
              <Route path="/transcripts" element={<Transcripts />} />
              <Route path="/global-research-collaborations" element={<GlobalResearchCollaborations />} />
              <Route path="/alumni" element={<Alumni />} />
              <Route path="/donation" element={<Donation />} />
              <Route path="/international-faculty" element={<InternationalFaculty />} />
              <Route path="/convocation-publications" element={<ConvocationPublications />} />
              <Route path="/job-offers" element={<JobOffers />} />
              <Route path="/financial-statements" element={<FinancialStatements />} />
              <Route path="/dirp" element={<DIRP />} />
              <Route path="/post-utme-criteria" element={<PostUTMECriteria />} />
              <Route path="/academic-calendar" element={<AcademicCalendar />} />
              <Route path="/international-students" element={<InternationalStudents />} />
              <Route path="/university-documents" element={<UniversityDocuments />} />
              <Route path="/campus-ministry" element={<CampusMinistry />} />
              <Route path="/policy-suites" element={<PolicySuites />} />
              <Route path="/events" element={<Events />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntro());

  useEffect(() => {
    window.__RUN_APP_MOUNTED__ = true;
  }, []);

  const handleIntroComplete = () => {
    markIntroSeen();
    setShowIntro(false);
  };

  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
        {showIntro ? (
          <IntroScreen onComplete={handleIntroComplete} />
        ) : (
          <Router>
            <div className="min-h-screen bg-white w-full overflow-x-hidden flex flex-col">
              <Navigation />
              <AnimatedRoutes />
              <Footer />
              <ScrollToTop />
            </div>
          </Router>
        )}
      </MotionConfig>
    </AppErrorBoundary>
  );
}

export default App;
