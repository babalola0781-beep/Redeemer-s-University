import {
  galleryAlbums,
  type GalleryAlbum,
  type GalleryPhoto,
} from './galleryAlbumsData';

export { galleryAlbums, type GalleryAlbum, type GalleryPhoto };

export interface CampusDestination {
  name: string;
  category: string;
  page: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Public News' | 'Business Zone' | 'Student Stories' | 'International News';
  author: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  highlights: string[];
  body: string[];
  sourceUrl: string;
}

export interface NewsletterIssue {
  id: string;
  title: string;
  period: string;
  year: string;
  coverImage: string;
  pdfUrl: string;
  featured?: boolean;
}

export interface GalleryPhotoWithAlbum extends GalleryPhoto {
  albumId: string;
  albumTitle: string;
  albumCategory: GalleryAlbum['category'];
  photoNumber: number;
  albumTotal: number;
}

export interface AcademicJournal {
  id: string;
  title: string;
  publisher: string;
  frequency: string;
  discipline: 'Law' | 'Interdisciplinary' | 'Humanities' | 'Peace Studies';
  description: string;
  coverImage: string;
  url: string;
}

export interface TranscriptFeeItem {
  id: 'official' | 'student' | 'english';
  label: string;
  amount: number;
  description: string;
  formUrl: string;
  formLabel: string;
}

export const CAMPUS_GUIDE_PDF_URL =
  'https://run.edu.ng/wp-content/uploads/2026/09/Redeemers_University_Campus_Navigation_2026.pdf';

export const campusDestinations: CampusDestination[] = [
  { name: 'Main Gate', category: 'Entrance & Landmarks', page: 3 },
  { name: 'CRM', category: 'Entrance & Landmarks', page: 3 },
  { name: 'RCCG National Kitchen', category: 'Food & Dining', page: 3 },
  { name: 'RUN Staff Primary School', category: 'Schools & Centres', page: 3 },

  { name: "Vice Chancellor's Office", category: 'Administration', page: 4 },
  { name: 'Admission Office', category: 'Administration', page: 4 },
  { name: 'Office of Bursary', category: 'Administration', page: 4 },
  { name: 'Office of Registry', category: 'Administration', page: 4 },
  { name: 'Tekena Tamuno Library', category: 'Essential Services', page: 4 },
  { name: 'University Auditorium / Chapel', category: 'Essential Services', page: 4 },
  { name: 'Wall of Fame', category: 'Entrance & Landmarks', page: 4 },
  { name: 'Gethsemane Garden', category: 'Entrance & Landmarks', page: 4 },

  { name: 'Directorate of Works', category: 'Administration', page: 5 },
  { name: 'Manna Cafeteria', category: 'Food & Dining', page: 5 },
  { name: 'Prophet Moses Hall (Male Hostel)', category: 'Hostels & Residential', page: 5 },
  { name: 'Queen Esther Hall (Female Hostel)', category: 'Hostels & Residential', page: 5 },
  { name: 'Container Area', category: 'Entrance & Landmarks', page: 5 },

  { name: 'Peace Park', category: 'Recreation & Sport', page: 6 },
  { name: 'Health Centre', category: 'Essential Services', page: 6 },

  { name: 'RUNCEDS Workshop', category: 'Schools & Centres', page: 7 },
  { name: 'ICT Centre', category: 'Essential Services', page: 7 },

  { name: 'College of Post Graduate School', category: 'Schools & Centres', page: 8 },
  { name: 'NLT', category: 'Lecture Theatres', page: 8 },
  { name: 'MLT', category: 'Lecture Theatres', page: 8 },
  { name: 'Lecture Room 1-4', category: 'Lecture Theatres', page: 8 },
  { name: 'Lecture Room 5-8', category: 'Lecture Theatres', page: 8 },
  { name: 'Lecture Room 9-12', category: 'Lecture Theatres', page: 8 },
  { name: 'ACEGID', category: 'Schools & Centres', page: 8 },

  { name: 'ICT Lab 1', category: 'Laboratories', page: 9 },
  { name: 'ICT Lab 2', category: 'Laboratories', page: 9 },
  { name: 'Boja Art Theatre', category: 'Lecture Theatres', page: 9 },
  { name: 'Redeemers 103.5 FM', category: 'Schools & Centres', page: 9 },
  { name: 'Lecture Room 13-16', category: 'Lecture Theatres', page: 9 },
  { name: 'Lecture Room 17-20', category: 'Lecture Theatres', page: 9 },
  { name: 'Lecture Room 21-24', category: 'Lecture Theatres', page: 9 },
  { name: 'Hospitality Kitchen', category: 'Laboratories', page: 9 },
  { name: 'PRAD Studio', category: 'Laboratories', page: 9 },

  { name: 'RUN Tourism Centre', category: 'Schools & Centres', page: 10 },
  { name: 'RUN Business Ventures', category: 'Schools & Centres', page: 10 },

  { name: 'Computer Laboratory', category: 'Laboratories', page: 11 },
  { name: 'Hardware & Network Laboratory', category: 'Laboratories', page: 11 },
  { name: 'Physics Laboratory', category: 'Laboratories', page: 11 },
  { name: 'Biochemistry Laboratory', category: 'Laboratories', page: 12 },
  { name: 'Chemistry Laboratory', category: 'Laboratories', page: 12 },

  { name: 'Faculty of Humanities', category: 'Faculties & Academic', page: 13 },
  { name: 'Faculty of Social Sciences', category: 'Faculties & Academic', page: 13 },
  { name: 'Faculty of Management Sciences', category: 'Faculties & Academic', page: 13 },
  { name: 'Department of French', category: 'Faculties & Academic', page: 13 },
  { name: 'Department of Transport Management', category: 'Faculties & Academic', page: 13 },
  { name: 'Department of Mass Communication Studio', category: 'Faculties & Academic', page: 13 },
  { name: 'Department of Film Production', category: 'Faculties & Academic', page: 13 },
  { name: 'Department of Religious & Philosophy', category: 'Faculties & Academic', page: 13 },
  { name: 'Department of English', category: 'Faculties & Academic', page: 13 },

  { name: 'College of Post Graduate Hostel', category: 'Hostels & Residential', page: 14 },
  { name: 'Chief Wole Olanipekun Building', category: 'Schools & Centres', page: 15 },
  { name: 'Madam Abigail Multipurpose Hall', category: 'Lecture Theatres', page: 15 },
  { name: 'Double Portion Cafeteria', category: 'Food & Dining', page: 16 },
  { name: 'RUN Staff Secondary School', category: 'Schools & Centres', page: 16 },
  { name: 'RUN Farm', category: 'Schools & Centres', page: 17 },

  { name: 'Food Mart', category: 'Food & Dining', page: 18 },
  { name: 'Family Forum', category: 'Food & Dining', page: 18 },
  { name: 'Family Forum Cafeteria', category: 'Food & Dining', page: 18 },
  { name: 'Family Forum Supermarket', category: 'Food & Dining', page: 18 },
  { name: 'Numbers Cafeteria', category: 'Food & Dining', page: 18 },
  { name: 'Chop Life', category: 'Food & Dining', page: 18 },

  { name: 'Enoch and Folu Adeboye - Faculty of Basic Medical Sciences', category: 'Faculties & Academic', page: 19 },
  { name: '3-in-1 Lecture Halls', category: 'Lecture Theatres', page: 19 },

  { name: 'T.Y. Danjuma - Faculty of Engineering', category: 'Faculties & Academic', page: 20 },
  { name: 'Sapetro Lecture Theatre', category: 'Lecture Theatres', page: 20 },
  { name: 'Seap Holdings Hall', category: 'Lecture Theatres', page: 20 },

  { name: 'Joseph Institute of Earth Sciences - Faculty of Natural Sciences', category: 'Faculties & Academic', page: 21 },
  { name: '3-in-1 Lecture Theatre', category: 'Lecture Theatres', page: 21 },

  { name: 'RUN Microfinance Bank', category: 'Banks & Services', page: 22 },
  { name: 'Zenith Bank', category: 'Banks & Services', page: 22 },
  { name: 'Access Bank', category: 'Banks & Services', page: 22 },
  { name: 'RUN Event Centre', category: 'Recreation & Sport', page: 22 },

  { name: 'RUN Guest House', category: 'Hostels & Residential', page: 23 },
  { name: 'Faculty of Law', category: 'Faculties & Academic', page: 24 },
  { name: 'New Era Cafeteria', category: 'Food & Dining', page: 24 },
  { name: 'Deborah Hall (Female Hostel)', category: 'Hostels & Residential', page: 25 },
  { name: 'Joshua Hall (Male Hostel)', category: 'Hostels & Residential', page: 26 },
  { name: 'RUN Fire Service', category: 'Essential Services', page: 27 },

  { name: 'Directorate of Physical Planning', category: 'Administration', page: 28 },
  { name: 'Directorate of Internal Audit', category: 'Administration', page: 28 },
  { name: 'Directorate of Chaplaincy', category: 'Administration', page: 28 },
  { name: 'Directorate of General Studies Programme', category: 'Administration', page: 28 },
  { name: 'DAPQA', category: 'Administration', page: 28 },
  { name: 'RUNCEDS', category: 'Schools & Centres', page: 28 },
  { name: 'Academic Affairs', category: 'Administration', page: 28 },
  { name: 'DSS', category: 'Essential Services', page: 28 },
  { name: 'Faculty of Computer Science', category: 'Faculties & Academic', page: 28 },
  { name: 'Department of Information Technology', category: 'Faculties & Academic', page: 28 },
  { name: 'Department of Cyber Security', category: 'Faculties & Academic', page: 28 },
  { name: 'University Lab', category: 'Laboratories', page: 28 },
  { name: 'Faculty of Natural Sciences', category: 'Faculties & Academic', page: 28 },

  { name: 'Basketball Court', category: 'Recreation & Sport', page: 29 },
  { name: 'Volleyball Court', category: 'Recreation & Sport', page: 29 },
  { name: 'Football Field', category: 'Recreation & Sport', page: 29 },
];

export const blogArticles: BlogArticle[] = [
  {
    id: 'gllia-nursing-competition',
    title: "Two Redeemer's University Nursing Science Students Blaze the Trail at GLLIA Competition",
    category: 'Public News',
    author: 'RUN Blog Desk',
    date: 'September 2025',
    readTime: '2 min read',
    image: '/images/insiderun/blog/nurse-award.jpg',
    excerpt:
      "Two Redeemer's University Nursing Science students, Victor Saliu and Uba Paul, clinched first and third place respectively at the Golden Lamp Leadership Initiative Africa (GLLIA) nursing research competition in Lagos.",
    highlights: [
      '1st Place: Victor Saliu (Nursing Science)',
      '3rd Place: Uba Paul (Nursing Science)',
      'Hosted in Lagos on Saturday, September 24, 2025',
    ],
    body: [
      "Again, two Redeemer's University Nursing Science students have proven their mettle among their counterparts from other universities at the Golden Lamp Leadership Initiative Africa (GLLIA) nursing research competition.",
      'The students, Victor Saliu and Uba Paul, came first and third respectively in the competition held in Lagos on Saturday, September 24, 2025, earning awards and national commendation for evidence-based clinical research.',
      "Their performance highlights the strength of clinical mentorship and undergraduate research training within Redeemer's University Faculty of Basic Medical Sciences.",
    ],
    sourceUrl:
      'https://blog.run.edu.ng/two-redeemers-university-nursing-science-students-blaze-the-trail-at-gllia-competition/',
  },
  {
    id: '19th-awards-recognition-day',
    title: "Redeemer's University Honours COD Pastor, TAU Proprietor, Prof Happi, Others",
    category: 'Public News',
    author: 'RUN Blog Desk',
    date: 'September 2025',
    readTime: '5 min read',
    image: '/images/insiderun/blog/awards-recognition.png',
    excerpt:
      'Outstanding Nigerians, staff, and students were celebrated at the 19th Awards and Recognition Day held at the University Auditorium as part of the 17th Convocation Ceremony activities.',
    highlights: [
      '19th Awards and Recognition Day at the University Auditorium',
      'Part of the 17th Convocation Ceremony week',
      'Recognized academic trailblazers, partners, staff, and students',
    ],
    body: [
      "It was a day of rewards and recognition of hard work for outstanding Nigerians, staff, and students of Redeemer's University, Ede, Osun State, at the 19th Awards and Recognition Day held at the University Auditorium on Thursday, 25th September, 2025.",
      'Speaking at the event, which formed a key highlight of the 17th Convocation Ceremony activities, the Vice-Chancellor commended honourees for their enduring commitment to scholarship, service, and nation-building.',
      'Honourees included the City of David Pastor, the Proprietor of Thomas Adewumi University, renowned genomics scholar Prof. Christian Happi, and high-achieving members of the RUN community.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/redeemers-university-honours-cod-pastor-tau-proprietor-prof-happi-others/',
  },
  {
    id: '11-new-professors',
    title: "Redeemer's University Bolsters Faculty with 11 New Professors",
    category: 'Public News',
    author: 'Paul Omorogbe',
    date: 'September 2025',
    readTime: '3 min read',
    image: '/images/insiderun/blog/11-professors.jpg',
    excerpt:
      'Under the leadership of Vice-Chancellor Prof. Shadrach Olufemi Akindele, the university recorded a milestone with the appointment of 11 new professors announced during the Covenant Hour service.',
    highlights: [
      '11 new professors appointed in one cohort',
      'Announced at the Covenant Hour service on September 2, 2025',
      'Strengthens research depth across multiple faculties',
    ],
    body: [
      "Another epochal moment has been recorded in the annals of Redeemer's University, under the leadership of Vice-Chancellor Prof. Shadrach Olufemi Akindele, ffan, fffps, with the appointment of an unprecedented 11 new professors to the university's faculty in one fell swoop.",
      'At the Covenant Hour service held on September 2, 2025, the Vice-Chancellor celebrated the newly promoted scholars for their sustained research productivity, doctoral mentorship, and institutional service.',
      'The milestone reflects the steady growth of scholarly capacity across faculties as the university enters its third decade.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/redeemers-university-bolsters-faculty-with-11-new-professors/',
  },
  {
    id: 'tau-partnership',
    title: "Redeemer's University, TAU Forge Partnership in Renewable Energy, Agriculture and More",
    category: 'Public News',
    author: 'Paul Omorogbe',
    date: 'September 2025',
    readTime: '8 min read',
    image: '/images/insiderun/blog/tau-visit.jpg',
    excerpt:
      'Vice-Chancellor Prof. Shadrach Olufemi Akindele paid a strategic courtesy visit to Thomas Adewumi University to advance collaboration in renewable energy, sustainable agriculture, and shared research.',
    highlights: [
      'Strategic partnership between RUN and Thomas Adewumi University (TAU)',
      'Joint focus on renewable energy and modern agriculture',
      'Resource sharing and institutional innovation in higher education',
    ],
    body: [
      "In a bid to forge institutional partnerships towards the attainment of strategic goals of excellent and effective service delivery, innovation, sustainable growth, and efficient use of resources in higher education, the Vice-Chancellor of Redeemer's University, Professor Shadrach Olufemi Akindele, ffan, fffps, paid a courtesy visit to his counterpart at Thomas Adewumi University.",
      'Discussions focused on collaborative academic exchange, applied renewable energy projects, agricultural value chains, and joint grant initiatives that directly benefit students and host communities.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/redeemers-university-tau-forge-partnership-in-renewable-energy-agric-others/',
  },
  {
    id: 'greenhouse-product-launch',
    title: "Redeemer's University Launches Her First Greenhouse Product",
    category: 'Business Zone',
    author: 'RUN Blog Desk',
    date: 'September 2025',
    readTime: '1 min read',
    image: '/images/insiderun/blog/greenhouse.jpg',
    excerpt:
      "The university's agro-preneurship greenhouse has begun harvesting its first produce, translating RUN's mission of creativity, innovation, and entrepreneurship into real agricultural impact.",
    highlights: [
      'First harvest from the campus agro-preneurship greenhouse',
      'Hands-on agricultural training for students',
      'Aligned with RUN entrepreneurial and sustainability goals',
    ],
    body: [
      "In compliance with the Redeemer's University Mission Statement, which is to continuously impact society through commitment to excellence in education, research, creativity, innovation, entrepreneurship, and raising global leaders as change agents imbued with God-fearing attributes, the university announced that its greenhouse has begun harvesting its proceeds.",
      'Built to encourage practical agro-preneurship on campus, the greenhouse provides students with modern controlled-environment farming experience while supplying fresh farm produce.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/redeemers-university-lunches-her-first-greenhouse-product/',
  },
  {
    id: 'pg-special-matriculation',
    title: "VC Shares RUN's Accomplishments with PG Students at Special Matriculation Ceremony",
    category: 'Public News',
    author: 'Paul Omorogbe',
    date: 'September 2025',
    readTime: '6 min read',
    image: '/images/insiderun/blog/pg-matric.jpg',
    excerpt:
      "Fresh postgraduate students for the 2024/2025 academic session were welcomed at the Special Matriculation Ceremony as the university reflected on 20 years of research and academic milestones.",
    highlights: [
      'Special Matriculation for 2024/2025 postgraduate cohort',
      'Held on September 3, 2025 during RUN 20th anniversary year',
      'Showcased global research footprints and postgraduate mentorship',
    ],
    body: [
      "The Special Matriculation Ceremony of fresh postgraduate students for the 2024/2025 academic session provided an opportunity to reflect on the accomplishments that Redeemer's University has recorded as the institution marks its 20th anniversary.",
      'At the special matriculation held on September 3, the Vice-Chancellor, Prof. Shadrach Olufemi Akindele, encouraged incoming postgraduate scholars to pursue impactful, solution-driven research that addresses African and global challenges.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/vc-shares-runs-accomplishments-with-pg-students-at-special-matriculation-ceremony/',
  },
  {
    id: 'team-havilah-coding-prize',
    title: 'Team Havilah Wins N500,000 Top Prize at Undergraduate Coding Competition',
    category: 'Student Stories',
    author: 'RUN Blog Desk',
    date: 'July 2025',
    readTime: '2 min read',
    image: '/images/insiderun/blog/coding-comp.jpg',
    excerpt:
      'Bamilosin Daniel Eniola and Godbless Peter Uwem clinched the N500,000 grand prize with their AI-powered medical solution for explainable kidney stone detection.',
    highlights: [
      'Grand Prize: N500,000 at the 2025 Undergraduate Coding Competition',
      'Winners: Bamilosin Daniel Eniola & Godbless Peter Uwem (Team Havilah)',
      'Project: Kidney Stone Localization using Detection Transformer with Explainability',
    ],
    body: [
      "Team Havilah emerged the overall winner of the 2025 Undergraduate Students' Coding Competition held at Redeemer's University, Ede.",
      'The team, made up of Bamilosin Daniel Eniola and Godbless Peter Uwem, clinched the N500,000 grand prize with their AI-powered medical solution titled "Kidney Stone Localization using Detection Transformer with Explainability," designed to assist clinicians with faster and more transparent diagnostic imaging.',
      'The competition showcased how RUN undergraduates are applying deep learning and software engineering to high-impact healthcare challenges.',
    ],
    sourceUrl: 'https://blog.run.edu.ng/47-2/',
  },
  {
    id: 'the-sdg-6-best-in-africa',
    title: "Times Higher Education Ranks Redeemer's University as the Best in Africa for SDG 6",
    category: 'International News',
    author: 'RUN Blog Desk',
    date: 'July 2025',
    readTime: '2 min read',
    image: '/images/insiderun/blog/sdg-rank.png',
    excerpt:
      "Making an impressive debut in the 2025 Times Higher Education (THE) Impact Rankings, Redeemer's University secured 2nd place overall in Nigeria and 1st in Africa for SDG 6 (Clean Water and Sanitation).",
    highlights: [
      'Ranked #1 in Africa for SDG 6 (Clean Water & Sanitation)',
      'Ranked #2 among all Nigerian universities in THE Impact Ranking 2025',
      'Recognized for global health and water sustainability research',
    ],
    body: [
      "Redeemer's University, Ede, Osun State, Nigeria, made an impressive debut in the 2025 Times Higher Education (THE) Impact Ranking, securing the second position among Nigerian federal, state, and private universities.",
      'Highlighting its outstanding contributions to sustainability, clean water research through ACEWATER, and global health, the institution clinched top positions across multiple United Nations Sustainable Development Goals, notably ranking Best in Africa for SDG 6.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/times-higher-education-ranks-redeemers-university-as-the-best-in-africa-for-sdg-6/',
  },
  {
    id: 'ent-212-exhibition-2025',
    title: "Redeemer's University 200-Level Students Showcase Entrepreneurial Skills at 2025 Exhibition",
    category: 'Business Zone',
    author: 'RUN Blog Desk',
    date: 'June 2025',
    readTime: '4 min read',
    image: '/images/insiderun/blog/ent-exhibition.jpg',
    excerpt:
      '200-level students demonstrated creativity, grit, and practical business acumen during the ENT 212 Entrepreneurial Exhibition guided by the LIFE PIE core values.',
    highlights: [
      'Held on Tuesday, June 17, 2025 for ENT 212 practical course',
      'Guided by RUN core values: LIFE PIE',
      'Student-led ventures across fashion, food, crafts, and tech',
    ],
    body: [
      "Redeemer's University 200-level students demonstrated creativity, grit, and business acumen at the 2025 Entrepreneurial Exhibition held on Tuesday, 17th June 2025, as part of their ENT 212 (formerly GST 202) practical course.",
      "Guided by its core values of LIFE PIE (Loyalty, Integrity, Faithfulness, Excellence, Passion, Innovation, and Entrepreneurship), Redeemer's University continues to prepare students to launch ventures and create value beyond the classroom.",
    ],
    sourceUrl:
      'https://blog.run.edu.ng/redeemers-university-200-level-students-showcase-entrepreneurial-skills-at-2025-exhibition-fair/',
  },
  {
    id: 'ican-chartered-accountants-300-level',
    title: "Two 300-Level Redeemer's University Students Earn Chartered Accountant Status",
    category: 'Public News',
    author: 'RUN Blog Desk',
    date: 'July 2025',
    readTime: '3 min read',
    image: '/images/insiderun/blog/ican-chartered.jpg',
    excerpt:
      'Accounting undergraduates Priscilla Oluwatoyosi Olowu and Damilola Alabi passed the May 2025 ICAN professional diet while still in their third year.',
    highlights: [
      'Priscilla Oluwatoyosi Olowu (300-Level Accounting)',
      'Damilola Alabi (300-Level Accounting)',
      'Qualified in the May 2025 ICAN Professional Diet',
    ],
    body: [
      "In a proud moment for Redeemer's University, two 300-level students from the Department of Accounting successfully qualified as Chartered Accountants in the May 2025 diet examination of the Institute of Chartered Accountants of Nigeria (ICAN).",
      'The distinguished students, Priscilla Oluwatoyosi Olowu and Damilola Alabi, achieved this professional milestone while still in their third year of undergraduate study, continuing a long tradition of early professional certification at RUN.',
    ],
    sourceUrl:
      'https://blog.run.edu.ng/two-300-level-redeemers-university-students-earn-chartered-accountant-status/',
  },
];

export const newsletterIssues: NewsletterIssue[] = [
  {
    id: 'may-2026',
    title: 'May 2026 Newsletter',
    period: 'May 2026',
    year: '2026',
    coverImage: '/images/insiderun/newsletters/may-2026.jpg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/07/MAY-2026-NEWSLETTER.pdf',
    featured: true,
  },
  {
    id: 'apr-2026',
    title: 'April 2026 Newsletter',
    period: 'April 2026',
    year: '2026',
    coverImage: '/images/insiderun/newsletters/apr-2026.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/05/APRIL-2026-NEWSLETTER.pdf',
  },
  {
    id: 'dec-jan-2026',
    title: 'December 2025 / January 2026 Newsletter',
    period: 'Dec 2025 / Jan 2026',
    year: '2026',
    coverImage: '/images/insiderun/newsletters/dec-jan-2026.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/05/DEC-2025-JAN-2026-NEWSLETTER.pdf',
  },
  {
    id: 'oct-2025',
    title: 'October 2025 Newsletter',
    period: 'October 2025',
    year: '2025',
    coverImage: '/images/insiderun/newsletters/oct-2025.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/11/OCTOBER-2025-NEWSLETTER.pdf',
  },
  {
    id: 'aug-sep-2025',
    title: 'August / September 2025 Newsletter',
    period: 'Aug / Sep 2025',
    year: '2025',
    coverImage: '/images/insiderun/newsletters/aug-sep-2025.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/10/AUGUST-SEPTEMBER-NEWSLETTER.pdf',
  },
  {
    id: 'jun-jul-2025',
    title: 'June / July 2025 Newsletter',
    period: 'Jun / Jul 2025',
    year: '2025',
    coverImage: '/images/insiderun/newsletters/jun-jul-2025.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/08/RUN-JUNE_JULY-NEWSLETTER_compressed.pdf',
  },
  {
    id: 'may-2025',
    title: 'May 2025 Newsletter',
    period: 'May 2025',
    year: '2025',
    coverImage: '/images/insiderun/newsletters/may-2025.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/09/MAY-NEWSLETTER-2025.pdf',
  },
  {
    id: 'apr-2025',
    title: 'April 2025 Newsletter',
    period: 'April 2025',
    year: '2025',
    coverImage: '/images/insiderun/newsletters/apr-2025.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/05/april2025-edited.pdf',
  },
  {
    id: 'mar-2025',
    title: 'March 2025 Newsletter',
    period: 'March 2025',
    year: '2025',
    coverImage: '/images/insiderun/newsletters/mar-2025.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/04/March.pdf',
  },
  {
    id: 'aug-2024',
    title: 'August 2024 Newsletter',
    period: 'August 2024',
    year: '2024',
    coverImage: '/images/insiderun/newsletters/aug-2024.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/10/NEWSLETTER-AUGUST-3.pdf',
  },
  {
    id: 'may-2024',
    title: 'May 2024 Newsletter',
    period: 'May 2024',
    year: '2024',
    coverImage: '/images/insiderun/newsletters/may-2024.jpg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/05/May-2024-Newsletter.pdf',
  },
  {
    id: 'apr-2024',
    title: 'April 2024 Newsletter',
    period: 'April 2024',
    year: '2024',
    coverImage: '/images/insiderun/newsletters/apr-2024.jpg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/05/April-2024-Newsletter.pdf',
  },
  {
    id: 'feb-2024',
    title: 'February 2024 Newsletter',
    period: 'February 2024',
    year: '2024',
    coverImage: '/images/insiderun/newsletters/feb-2024.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/03/February-2024-Newsletter.pdf',
  },
  {
    id: 'jan-2024',
    title: 'January 2024 Newsletter',
    period: 'January 2024',
    year: '2024',
    coverImage: '/images/insiderun/newsletters/jan-2024.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/01/January-2024-Newsletter.pdf',
  },
  {
    id: 'oct-2023',
    title: 'October 2023 Newsletter',
    period: 'October 2023',
    year: '2023',
    coverImage: '/images/insiderun/newsletters/oct-2023.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2023/10/NEWSLETTER-OCTOBER-023.pdf',
  },
  {
    id: 'sep-2023',
    title: 'September 2023 Newsletter',
    period: 'September 2023',
    year: '2023',
    coverImage: '/images/insiderun/newsletters/sep-2023.jpeg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2023/11/SEPTEMBER-2023-NEWSLETTER.pdf',
  },
  {
    id: 'apr-2023',
    title: 'April 2023 Newsletter',
    period: 'April 2023',
    year: '2023',
    coverImage: '/images/insiderun/newsletters/apr-2023.jpg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2023/05/APRIL-2023-NEWSLETTER.pdf',
  },
  {
    id: 'jul-2022',
    title: 'July 2022 Newsletter',
    period: 'July 2022',
    year: '2022',
    coverImage: '/images/insiderun/newsletters/jul-2022.png',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/08/NEWSLETTER-JULY.pdf',
  },
  {
    id: 'jun-2022',
    title: 'June 2022 Newsletter',
    period: 'June 2022',
    year: '2022',
    coverImage: '/images/insiderun/newsletters/jun-2022.jpg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/07/May-2022-NEWSLETTER.pdf',
  },
  {
    id: 'mar-2022',
    title: 'March 2022 Newsletter',
    period: 'March 2022',
    year: '2022',
    coverImage: '/images/insiderun/newsletters/mar-2022.jpg',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/07/March-2022-NEWSLETTER.pdf',
  },
];


export const researchJournals: AcademicJournal[] = [
  {
    id: 'run-law-journal',
    title: "Redeemer's University Journal of Jurisprudence and International Law",
    publisher: 'Faculty of Law',
    frequency: 'In-session, Open Access',
    discipline: 'Law',
    description:
      "A peer-reviewed, open-access journal with a focus on jurisprudence, international and comparative law, as well as national and regional legal development.",
    coverImage: '/images/insiderun/journals/law-journal.jpg',
    url: 'https://runlawjournals.com/',
  },
  {
    id: 'corpus-intellectual',
    title: 'Corpus Intellectual Journal',
    publisher: 'College of Postgraduate Studies',
    frequency: 'Bi-annual, Peer Reviewed',
    discipline: 'Interdisciplinary',
    description:
      'A bi-annual peer-reviewed interdisciplinary journal publishing critical research essays, reviews, research articles, and case studies across Natural Sciences, Humanities, Law, Medical Sciences, Management, and Social Sciences.',
    coverImage: '/images/insiderun/journals/corpus-intellectual.jpg',
    url: 'http://corpus-intellectual.website2.me/',
  },
  {
    id: 'journal-of-culture',
    title: "Redeemer's University Journal of Culture",
    publisher: 'Faculty of Humanities',
    frequency: 'Annual, Peer Reviewed',
    discipline: 'Humanities',
    description:
      'RUN Journal of Cultural Studies is an annual peer-reviewed publication encouraging essays in literary and performance criticism, history, philosophy, and religion with cultural flavour.',
    coverImage: '/images/insiderun/journals/journal-of-culture.jpg',
    url: 'http://run-journal-of-culture.website2.me/',
  },
  {
    id: 'aipgg-journal',
    title: 'AIPGG Journal of Humanities and Peace Studies',
    publisher: 'Adeboye Institute for Peace and Good Governance',
    frequency: 'Bi-annual, Peer Reviewed',
    discipline: 'Peace Studies',
    description:
      "A bi-annual peer-reviewed publication of the Adeboye Institute for Peace and Good Governance at Redeemer's University, Ede, advancing peacebuilding and governance scholarship.",
    coverImage: '/images/insiderun/journals/aipgg-journal.png',
    url: 'http://aipgg-journal.website2.me/',
  },
  {
    id: 'humanus-discourse',
    title: 'Humanus Discourse Journal',
    publisher: 'Network for Utilitarian Studies in the Humanities',
    frequency: 'Bi-annual, Peer Reviewed',
    discipline: 'Humanities',
    description:
      'Humanus Discourse (HD) is a bi-annual peer-reviewed journal publishing critical research essays and applied perspectives in the humanities and social sciences.',
    coverImage: '/images/insiderun/journals/humanus-discourse.jpg',
    url: 'http://humanusdiscourse.website2.me/',
  },
];

export const transcriptFees: TranscriptFeeItem[] = [
  {
    id: 'official',
    label: 'Transcript Processing Fee (Official Copy)',
    amount: 15000,
    description: 'Dispatched directly to receiving institutions, verification bodies, or official corporate email addresses.',
    formUrl: 'https://bit.ly/RUNOfficialTranscript',
    formLabel: 'Apply for Official Transcript',
  },
  {
    id: 'student',
    label: 'Transcript Processing Fee (Student Copy)',
    amount: 5000,
    description: 'Unofficial student reference copy for personal academic records and preliminary review.',
    formUrl: 'https://bit.ly/RUNStudentCopyOfTranscript',
    formLabel: 'Apply for Student Copy',
  },
  {
    id: 'english',
    label: 'Proficiency in English Language Letter',
    amount: 3000,
    description: 'Official university attestation confirming English as the medium of instruction.',
    formUrl: 'https://bit.ly/RUNProofOfEnglish',
    formLabel: 'Apply for English Proficiency Letter',
  },
];

export function getCampusGuidePdfUrl(page?: number): string {
  if (!page || page < 1) {
    return CAMPUS_GUIDE_PDF_URL;
  }
  return `${CAMPUS_GUIDE_PDF_URL}#page=${page}&zoom=page-width`;
}

export function filterCampusDestinations(
  destinations: CampusDestination[],
  category: string,
  searchTerm: string
): CampusDestination[] {
  const term = searchTerm.trim().toLowerCase();
  return destinations.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesSearch =
      !term || `${item.name} ${item.category} page ${item.page}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
}

export function filterBlogPosts(
  articles: BlogArticle[],
  category: string,
  searchTerm: string
): BlogArticle[] {
  const term = searchTerm.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    const matchesSearch =
      !term ||
      `${article.title} ${article.excerpt} ${article.author} ${article.category}`
        .toLowerCase()
        .includes(term);
    return matchesCategory && matchesSearch;
  });
}

export function filterNewsletters(
  issues: NewsletterIssue[],
  year: string,
  searchTerm: string
): NewsletterIssue[] {
  const term = searchTerm.trim().toLowerCase();
  return issues.filter((issue) => {
    const matchesYear = year === 'All' || issue.year === year;
    const matchesSearch =
      !term || `${issue.title} ${issue.period} ${issue.year}`.toLowerCase().includes(term);
    return matchesYear && matchesSearch;
  });
}

export function filterGalleryAlbums(
  albums: GalleryAlbum[],
  category: string,
  searchTerm: string
): GalleryAlbum[] {
  const term = searchTerm.trim().toLowerCase();
  return albums.filter((album) => {
    const matchesCategory = category === 'All' || album.category === category;
    const matchesSearch =
      !term ||
      `${album.title} ${album.caption} ${album.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
}

export function getGalleryAlbumById(
  albums: GalleryAlbum[],
  albumId: string | null
): GalleryAlbum | null {
  if (!albumId) return null;
  return albums.find((album) => album.id === albumId) ?? null;
}

export function flattenGalleryPhotos(albums: GalleryAlbum[]): GalleryPhotoWithAlbum[] {
  const result: GalleryPhotoWithAlbum[] = [];
  for (const album of albums) {
    album.photos.forEach((photo, index) => {
      result.push({
        ...photo,
        albumId: album.id,
        albumTitle: album.title,
        albumCategory: album.category,
        photoNumber: index + 1,
        albumTotal: album.photos.length,
      });
    });
  }
  return result;
}


export function filterJournals(
  journals: AcademicJournal[],
  discipline: string,
  searchTerm: string
): AcademicJournal[] {
  const term = searchTerm.trim().toLowerCase();
  return journals.filter((journal) => {
    const matchesDiscipline = discipline === 'All' || journal.discipline === discipline;
    const matchesSearch =
      !term ||
      `${journal.title} ${journal.publisher} ${journal.description} ${journal.discipline}`
        .toLowerCase()
        .includes(term);
    return matchesDiscipline && matchesSearch;
  });
}

export function calculateTranscriptTotal(selectedIds: TranscriptFeeItem['id'][]): number {
  const uniqueIds = new Set(selectedIds);
  return transcriptFees.reduce((sum, item) => (uniqueIds.has(item.id) ? sum + item.amount : sum), 0);
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}.00`;
}
