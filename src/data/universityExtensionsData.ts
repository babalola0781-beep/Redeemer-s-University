import { GLOBAL_RESEARCH_ORGANISATIONS, type ResearchOrganisation, type ResearchOrgRole } from './globalResearchOrgs';

export { GLOBAL_RESEARCH_ORGANISATIONS, type ResearchOrganisation, type ResearchOrgRole };

// Official Portals (from run.edu.ng top navigation)
export interface OfficialPortalItem {
  name: string;
  description: string;
  href: string;
  category: 'Core Portal' | 'Academic & Impact';
}

export const OFFICIAL_PORTALS: OfficialPortalItem[] = [
  {
    name: 'Admissions Portal',
    description: 'Submit undergraduate, transfer, or JUPEB applications and track screening status.',
    href: 'https://adms.run.edu.ng',
    category: 'Core Portal',
  },
  {
    name: 'Student Portal',
    description: 'Course registration, fee payments, hostel allocation, and academic records.',
    href: 'https://reg.run.edu.ng/',
    category: 'Core Portal',
  },
  {
    name: 'Postgraduate Portal',
    description: 'Applications and student administration for College of Postgraduate Studies.',
    href: 'https://pgschools.run.edu.ng/',
    category: 'Core Portal',
  },
  {
    name: 'Staff Portal',
    description: 'Internal faculty and administrative staff workspace, mail, and HR services.',
    href: 'https://staff.run.edu.ng',
    category: 'Core Portal',
  },
  {
    name: 'Result Portal',
    description: 'View verified semester examination grades and academic transcripts.',
    href: 'https://results.run.edu.ng',
    category: 'Core Portal',
  },
  {
    name: 'DEST Portal',
    description: 'Directorate of Educational Services and Training part-time admissions portal.',
    href: 'https://destadms.run.edu.ng/',
    category: 'Core Portal',
  },
  {
    name: 'Open Educational Resources (OER)',
    description: 'Open-access lecture materials, institutional repositories, and research outputs.',
    href: 'https://oer.run.edu.ng',
    category: 'Academic & Impact',
  },
  {
    name: 'SDG Activities',
    description: 'Redeemer\'s University Sustainable Development Goals rankings and impact initiatives.',
    href: 'https://sdg.run.edu.ng/',
    category: 'Academic & Impact',
  },
];

// Homepage "Why Choose Redeemer's University?" (8 official advantages + rankings)
export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_RUN: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Accredited World-Class Programmes',
    description: 'Over 50 NUC-accredited undergraduate and postgraduate programmes across 9 faculties designed for global competitiveness.',
  },
  {
    number: '02',
    title: 'Uninterrupted Academic Calendar',
    description: 'Zero strikes and predictable graduation timelines so students complete their degrees on schedule.',
  },
  {
    number: '03',
    title: 'Global Research Leadership',
    description: 'Home to the Institute of Genomics and Global Health (ACEGID) and ACEWATER with 86 international research partners and funders.',
  },
  {
    number: '04',
    title: '3-Person Ensuite Accommodation',
    description: 'Safe, comfortable, well-maintained on-campus halls of residence designed for focused academic and social life.',
  },
  {
    number: '05',
    title: 'Holistic Christian Character Formation',
    description: 'Balanced training of spirit, soul, and body rooted in biblical values, discipline, and servant leadership.',
  },
  {
    number: '06',
    title: 'Modern E-Learning & Laboratories',
    description: 'Smart lecture theatres, genomics laboratories, digital library repositories, and campus-wide connectivity.',
  },
  {
    number: '07',
    title: 'Entrepreneurship & Career Readiness',
    description: 'Hands-on enterprise training through RUNCEDS and structured industry placement via CASEC and SIWES.',
  },
  {
    number: '08',
    title: 'Scholarships & Family Discounts',
    description: 'Merit scholarships, RCCG mission awards, and multi-child tuition discounts supporting deserving families.',
  },
];

export const NATIONAL_RANKINGS_HIGHLIGHTS = [
  {
    rank: '#1',
    title: 'Best Private University in Nigeria',
    detail: 'Recognised for institutional quality, research output, and student experience.',
  },
  {
    rank: '#2',
    title: '2nd Overall Best University in Nigeria',
    detail: 'Times Higher Education (THE) Impact Ranking 2025, placing 1st in 7 key SDGs.',
  },
  {
    rank: '#1',
    title: 'Best University in Research in Nigeria',
    detail: 'World Bank African Centre of Excellence and Al-Sumait Health Prize laureate.',
  },
];

// Homepage Available Faculties Showcase (links to /academics#faculties & official faculty sites)
export interface FacultySummaryItem {
  name: string;
  shortCode: string;
  programmes: number;
  highlight: string;
  href: string;
}

export const AVAILABLE_FACULTIES_HOME: FacultySummaryItem[] = [
  {
    name: 'Computing and Digital Technology',
    shortCode: 'FCDT',
    programmes: 3,
    highlight: 'Computer Science, Cyber Security, Information Technology',
    href: 'https://fcdt.run.edu.ng',
  },
  {
    name: 'Basic Medical Sciences',
    shortCode: 'FBMS',
    programmes: 7,
    highlight: 'Nursing Science, Physiotherapy, Medical Lab Science, Biochemistry',
    href: 'https://fbms.run.edu.ng',
  },
  {
    name: 'Engineering',
    shortCode: 'FOE',
    programmes: 4,
    highlight: 'Civil, Computer, Electrical & Electronic, Mechanical Engineering',
    href: 'https://foe.run.edu.ng',
  },
  {
    name: 'Built Environment Studies',
    shortCode: 'FBES',
    programmes: 5,
    highlight: 'Architecture, Building Technology, Estate Management, Quantity Surveying',
    href: 'https://fbes.run.edu.ng',
  },
  {
    name: 'Humanities',
    shortCode: 'FOH',
    programmes: 6,
    highlight: 'English, History & Int. Studies, Theatre Arts, Philosophy, French, CRS',
    href: 'https://foh.run.edu.ng',
  },
  {
    name: 'Law',
    shortCode: 'FOL',
    programmes: 1,
    highlight: 'LL.B Law (Private, Public, Jurisprudence & International Law)',
    href: 'https://fol.run.edu.ng',
  },
  {
    name: 'Management Sciences',
    shortCode: 'FMS',
    programmes: 9,
    highlight: 'Accounting, Banking & Finance, Business Admin, Hospitality & Tourism',
    href: 'https://fms.run.edu.ng',
  },
  {
    name: 'Natural Sciences',
    shortCode: 'FNS',
    programmes: 10,
    highlight: 'Microbiology, Industrial Chemistry, Geology, Statistics & Data Science',
    href: 'https://fns.run.edu.ng',
  },
  {
    name: 'Social Sciences',
    shortCode: 'FSS',
    programmes: 6,
    highlight: 'Economics, Mass Communication, Political Science, Psychology, Sociology',
    href: 'https://fss.run.edu.ng',
  },
];

// International Faculty (19 official profiles across 7 departments)
export type FacultyDeptCode = 'IGH' | 'CRS' | 'FRE' | 'MEE' | 'ECO' | 'CHM' | 'FIN';

export interface InternationalFacultyProfile {
  id: string;
  initials: string;
  name: string;
  designation: string;
  department: FacultyDeptCode;
  departmentFull: string;
}

export const INTERNATIONAL_FACULTY_DEPARTMENTS: { code: 'All' | FacultyDeptCode; label: string }[] = [
  { code: 'All', label: 'All Departments' },
  { code: 'IGH', label: 'Institute of Genomics & Global Health (IGH)' },
  { code: 'CRS', label: 'Christian Religious Studies (CRS)' },
  { code: 'FRE', label: 'French (FRE)' },
  { code: 'MEE', label: 'Mechanical Engineering (MEE)' },
  { code: 'ECO', label: 'Economics (ECO)' },
  { code: 'CHM', label: 'Chemical Sciences (CHM)' },
  { code: 'FIN', label: 'Finance (FIN)' },
];

export const INTERNATIONAL_FACULTY_PROFILES: InternationalFacultyProfile[] = [
  { id: 'if-1', initials: 'CH', name: 'Christian Happi, PhD.', designation: 'Distinguished Professor & Director', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-2', initials: 'AH', name: 'Anise Happi, PhD.', designation: 'Research Professor & Deputy Director', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-3', initials: 'MH', name: 'McLeod Haley', designation: 'Chief of Staff', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-4', initials: 'IN', name: 'Iguosadolo Nosamiefan', designation: 'Programme Manager', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-5', initials: 'VM', name: 'Vera Mitesser, PhD.', designation: 'Post Doctoral Fellow', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-6', initials: 'SB', name: 'Stravensky Terence Boussougou, PhD.', designation: 'Entomologist', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-7', initials: 'HS', name: 'Harouna Soumare, PhD.', designation: 'Data Scientist', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-8', initials: 'LB', name: 'Lynda Djounkwa Boussougou, PhD.', designation: 'Entomologist', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-9', initials: 'IA', name: 'Ifeyinwa Aniebo, PhD.', designation: 'Communication Lead', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-10', initials: 'KG', name: 'Khadim Gueye', designation: 'Bioinformatician', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-11', initials: 'KO', name: 'Korede Ogundele', designation: 'Data Scientist / Software Engineer', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-12', initials: 'OA', name: 'Olivia Achonduh-Atijegbe, PhD.', designation: 'Site Project Coordinator', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-13', initials: 'EP', name: 'Edyth Parker, PhD.', designation: 'Lead Bioinformatician', department: 'IGH', departmentFull: 'Institute of Genomics & Global Health' },
  { id: 'if-14', initials: 'PO', name: 'Paul Omoyefa, PhD.', designation: 'Visiting Professor (Political Science & Philosophy)', department: 'CRS', departmentFull: 'Christian Religious Studies' },
  { id: 'if-15', initials: 'SA', name: 'Segun Afolabi, PhD.', designation: 'Visiting Professor (French Language & Translation Studies)', department: 'FRE', departmentFull: 'French Studies' },
  { id: 'if-16', initials: 'ID', name: 'Israel Dunmade, PhD.', designation: 'Visiting Professor (Environmental / Mechanical Engineering)', department: 'MEE', departmentFull: 'Mechanical Engineering' },
  { id: 'if-17', initials: 'PA', name: 'Peter Ajayi, M.Sc.', designation: 'Visiting Lecturer (Economics, Statistics, Insurance)', department: 'ECO', departmentFull: 'Economics' },
  { id: 'if-18', initials: 'AO', name: 'Adetoyese Oyedun, PhD.', designation: 'Visiting Professor (Industrial Chemistry & Process Engineering)', department: 'CHM', departmentFull: 'Chemical Sciences' },
  { id: 'if-19', initials: 'OD', name: 'Oludamola Durodola, PhD.', designation: 'Visiting Professor (Financial Market / Finance)', department: 'FIN', departmentFull: 'Finance' },
];

// Academic Calendar 2026/2027 (official schedule from run.edu.ng)
export interface CalendarEntry {
  sn: number;
  activity: string;
  date: string;
  category: 'Arrival & Registration' | 'Academic' | 'Examinations' | 'Milestone' | 'Break';
}

export const ACADEMIC_CALENDAR_PDF_URL =
  'https://run.edu.ng/wp-content/uploads/2026/05/2026-2027-ACADEMIC-CALENDAR.pdf';

export const ACADEMIC_CALENDAR_2026_2027 = {
  sessionTitle: '2026/2027 Academic Session',
  nextSessionCommencement: 'Monday, 6th September, 2027',
  firstSemesterSummary: {
    lectures: '9 Weeks',
    revision: '1 Week',
    examinations: '2 Weeks',
  },
  secondSemesterSummary: {
    lectures: '12 Weeks',
    revision: '1 Week',
    examinations: '2 Weeks',
  },
  firstSemester: [
    { sn: 1, activity: "Students' Arrival (Fresh Students)", date: 'Monday, September 7 - Tuesday, September 8, 2026', category: 'Arrival & Registration' },
    { sn: 2, activity: '1 Week of Registration (Fresh Students)', date: 'Monday, September 7 - Friday, September 11, 2026', category: 'Arrival & Registration' },
    { sn: 3, activity: '1 Week of Orientation (Fresh Students)', date: 'Monday, September 14 - Friday, September 18, 2026', category: 'Milestone' },
    { sn: 4, activity: "Students' Arrival (Returning Students)", date: 'Friday, September 11, 2026', category: 'Arrival & Registration' },
    { sn: 5, activity: 'Registration of Courses (All Students)', date: 'Monday, September 14 - Friday, September 25, 2026', category: 'Arrival & Registration' },
    { sn: 6, activity: '9 Weeks of Lectures', date: 'Monday, September 14 - Friday, November 13, 2026', category: 'Academic' },
    { sn: 7, activity: 'Late Registration with Penalty', date: 'Monday, September 28 - Friday, October 2, 2026', category: 'Arrival & Registration' },
    { sn: 8, activity: '1 Week of Mid-Semester Test', date: 'Monday, October 12 - Friday, October 16, 2026', category: 'Examinations' },
    { sn: 9, activity: 'Application for Addition of Course Closes', date: 'Friday, October 16, 2026', category: 'Academic' },
    { sn: 10, activity: 'Matriculation Ceremony', date: 'November, 2026', category: 'Milestone' },
    { sn: 11, activity: '1 Week of Revision', date: 'Monday, November 16 - Friday, November 20, 2026', category: 'Academic' },
    { sn: 12, activity: 'Application for Deletion of Course Closes', date: 'Friday, November 20, 2026', category: 'Academic' },
    { sn: 13, activity: '2 Weeks of Examinations', date: 'Monday, November 23 - Friday, December 4, 2026', category: 'Examinations' },
    { sn: 14, activity: '4 Weeks of Christmas / End of Year Break', date: 'Monday, December 7, 2026 - Friday, January 1, 2027', category: 'Break' },
    { sn: 15, activity: '6 Weeks for Consideration / Processing of Examination Results', date: 'Dec 7 - Dec 18, 2026 & Jan 4 - Jan 29, 2027', category: 'Examinations' },
  ] as CalendarEntry[],
  secondSemester: [
    { sn: 1, activity: "Students' Arrival After Break", date: 'Friday, January 8, 2027', category: 'Arrival & Registration' },
    { sn: 2, activity: 'Registration of Courses', date: 'Monday, January 11 - Friday, January 22, 2027', category: 'Arrival & Registration' },
    { sn: 3, activity: '12 Weeks of Lectures', date: 'Monday, January 11 - Friday, April 2, 2027', category: 'Academic' },
    { sn: 4, activity: 'Late Registration with Penalty', date: 'Monday, February 1 - Friday, February 5, 2027', category: 'Arrival & Registration' },
    { sn: 5, activity: '1 Week of Mid-Semester Test', date: 'Monday, February 22 - Friday, February 26, 2027', category: 'Examinations' },
    { sn: 6, activity: 'Application for Addition of Course Closes', date: 'Friday, February 26, 2027', category: 'Academic' },
    { sn: 7, activity: 'Application for Deletion of Course Closes', date: 'Friday, March 19, 2027', category: 'Academic' },
    { sn: 8, activity: '1 Week of Revision', date: 'Monday, April 5 - Friday, April 9, 2027', category: 'Academic' },
    { sn: 9, activity: '2 Weeks of Examinations', date: 'Monday, April 12 - Saturday, April 24, 2027', category: 'Examinations' },
    { sn: 10, activity: '6 Weeks for Consideration / Processing of Examination Results (All Students)', date: 'Monday, April 26 - Friday, June 4, 2027', category: 'Examinations' },
    { sn: 11, activity: '4 Weeks Summer Programme (200 - 500 Level Students)', date: 'Monday, June 21 - Friday, July 16, 2027', category: 'Academic' },
    { sn: 12, activity: 'End of the 2026/2027 Academic Session', date: 'Friday, July 30, 2027', category: 'Milestone' },
  ] as CalendarEntry[],
};

// Policy Suite 2025 (26 policies across 5 thematic parts + full PDF)
export type PolicyPartId = 'Part I' | 'Part II' | 'Part III' | 'Part IV' | 'Part V';

export interface PolicyChapter {
  number: string;
  part: PolicyPartId;
  partTitle: string;
  title: string;
  pdfUrl: string;
}

export const POLICY_SUITE_FULL_PDF =
  'https://run.edu.ng/wp-content/uploads/2026/09/REDEEMERS_UNIVERSITY_POLICY_SUITE_2025_FULL.pdf';

export const POLICY_PARTS: { id: PolicyPartId; title: string; count: number }[] = [
  { id: 'Part I', title: 'Governance, Integrity & Accountability', count: 8 },
  { id: 'Part II', title: 'Finance, Procurement & Resource Mobilisation', count: 3 },
  { id: 'Part III', title: 'People, Safeguarding, Health & Wellbeing', count: 7 },
  { id: 'Part IV', title: 'Academic Excellence, Research & Global Engagement', count: 5 },
  { id: 'Part V', title: 'Digital Technology, Information & Responsible Innovation', count: 3 },
];

export const POLICY_SUITE_CHAPTERS: PolicyChapter[] = [
  { number: '01', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'University Governance Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/01_University_Governance_Policy.pdf' },
  { number: '02', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Code of Conduct', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/02_Code_of_Conduct.pdf' },
  { number: '03', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Conflict of Interest Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/03_Conflict_of_Interest_Policy.pdf' },
  { number: '04', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Whistleblowing Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/04_Whistleblowing_Policy.pdf' },
  { number: '05', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Ombudsman Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/05_Ombudsman_Policy.pdf' },
  { number: '06', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Anti-Bribery and Corruption Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/06_Anti_Bribery_and_Corruption_Policy.pdf' },
  { number: '07', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Anti-Money Laundering Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/07_Anti_Money_Laundering_Policy.pdf' },
  { number: '08', part: 'Part I', partTitle: 'Governance, Integrity & Accountability', title: 'Anti-Terrorism / Counter-Extremism Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/08_Anti_Terrorism_Counter_Extremism_Policy.pdf' },
  { number: '09', part: 'Part II', partTitle: 'Finance, Procurement & Resource Mobilisation', title: 'Finance Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/09_Finance_Policy.pdf' },
  { number: '10', part: 'Part II', partTitle: 'Finance, Procurement & Resource Mobilisation', title: 'Procurement Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/10_Procurement_Policy.pdf' },
  { number: '11', part: 'Part II', partTitle: 'Finance, Procurement & Resource Mobilisation', title: 'Fund-Raising and Infrastructure Attraction Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/11_Fund_Raising_and_Infrastructure_Attraction_Policy.pdf' },
  { number: '12', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Human Resources Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/12_Human_Resources_Policy.pdf' },
  { number: '13', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Safeguarding Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/13_Safeguarding_Policy.pdf' },
  { number: '14', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Child & Youth Protection Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/14_Child_and_Youth_Protection_Policy.pdf' },
  { number: '15', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Gender Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/15_Gender_Policy.pdf' },
  { number: '16', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Sexual Harassment and Gender-Based Violence Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/16_Sexual_Harassment_and_Gender_Based_Violence_Policy.pdf' },
  { number: '17', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Occupational Health and Safety Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/17_Occupational_Health_and_Safety_Policy.pdf' },
  { number: '18', part: 'Part III', partTitle: 'People, Safeguarding, Health & Wellbeing', title: 'Food Safety and Hygiene Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/18_Food_Safety_and_Hygiene_Policy.pdf' },
  { number: '19', part: 'Part IV', partTitle: 'Academic Excellence, Research & Global Engagement', title: 'Teaching and Learning Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/19_Teaching_and_Learning_Policy.pdf' },
  { number: '20', part: 'Part IV', partTitle: 'Academic Excellence, Research & Global Engagement', title: 'Academic Standards and Quality Assurance Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/20_Academic_Standards_and_Quality_Assurance_Policy.pdf' },
  { number: '21', part: 'Part IV', partTitle: 'Academic Excellence, Research & Global Engagement', title: 'Faith Integration in Teaching and Research Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/21_Faith_Integration_in_Teaching_and_Research_Policy.pdf' },
  { number: '22', part: 'Part IV', partTitle: 'Academic Excellence, Research & Global Engagement', title: 'Intellectual Property Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/22_Intellectual_Property_Policy.pdf' },
  { number: '23', part: 'Part IV', partTitle: 'Academic Excellence, Research & Global Engagement', title: 'Internationalisation Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/23_Internationalisation_Policy.pdf' },
  { number: '24', part: 'Part V', partTitle: 'Digital Technology, Information & Responsible Innovation', title: 'Data Protection Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/24_Data_Protection_Policy.pdf' },
  { number: '25', part: 'Part V', partTitle: 'Digital Technology, Information & Responsible Innovation', title: 'Ethical and Responsible Use of Artificial Intelligence (AI) Policy', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/25_Ethical_and_Responsible_Use_of_Artificial_Intelligence_AI_Policy.pdf' },
  { number: '26', part: 'Part V', partTitle: 'Digital Technology, Information & Responsible Innovation', title: 'Policy on the Use of Mobile Phones and Personal Digital Devices by Students', pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/09/26_Policy_on_the_Use_of_Mobile_Phones_and_Personal_Digital_Devices_by_Students.pdf' },
];

// Official University Documents (12 PDFs from run.edu.ng/university-documents/)
export type DocumentCategory = 'Fresh Students & Admissions' | 'Medical & Conduct' | 'Scholarships & Transfers' | 'Graduands & Certificates';

export interface UniversityDocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  pdfUrl: string;
}

export const UNIVERSITY_DOCUMENTS: UniversityDocumentItem[] = [
  {
    id: 'doc-1',
    title: 'Admission Requirements',
    category: 'Fresh Students & Admissions',
    description: 'Comprehensive O-Level, UTME, and Direct Entry requirements across all Redeemer\'s University degree programmes.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2025/07/Admission-Requirement.pdf',
  },
  {
    id: 'doc-2',
    title: 'Items for Resumption for Fresh Students',
    category: 'Fresh Students & Admissions',
    description: 'Official checklist of required personal, academic, and hostel items for newly admitted students.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/08/Items-for-Resumption-for-Fresh-Students.pdf',
  },
  {
    id: 'doc-3',
    title: 'Rules & Regulations for Students',
    category: 'Medical & Conduct',
    description: 'Student handbook outlining academic discipline, dress code, residential standards, and campus conduct.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2023/10/Rules-Regulations-for-Students.pdf',
  },
  {
    id: 'doc-4',
    title: 'Affidavit of Good Conduct',
    category: 'Medical & Conduct',
    description: 'Mandatory student undertaking form to be signed and submitted during registration.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2023/10/RUN-Affidavit-of-Good-Conduct.pdf',
  },
  {
    id: 'doc-5',
    title: 'Medical Form',
    category: 'Medical & Conduct',
    description: 'University Health Services medical clearance and clinical examination form for incoming students.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/10/DOC-20240807-WA0082.pdf',
  },
  {
    id: 'doc-6',
    title: 'Health Status Declaration Form',
    category: 'Medical & Conduct',
    description: 'Confidential medical history and emergency care declaration form for campus health records.',
    pdfUrl: 'https://run.edu.ng/health-status-declaration-form.pdf',
  },
  {
    id: 'doc-7',
    title: 'RCCG Scholarship Letter Sample',
    category: 'Scholarships & Transfers',
    description: 'Official template required from sponsoring parishes and provincial offices for RCCG tuition scholarship applications.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/08/RCCG-Scholarship-Letter-Sample.pdf',
  },
  {
    id: 'doc-8',
    title: 'Discount Form for More Than One Child',
    category: 'Scholarships & Transfers',
    description: 'Family tuition discount request form for parents with two or more wards concurrently enrolled at RUN.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/06/RUN-Discount-form-for-more-than-One-Child.pdf',
  },
  {
    id: 'doc-9',
    title: 'Inter-University Transfer Form',
    category: 'Scholarships & Transfers',
    description: 'Application form for undergraduate students seeking academic transfer from accredited universities into RUN.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/05/RUN-Inter-University-Transfer-Form.pdf',
  },
  {
    id: 'doc-10',
    title: 'Special Information for 2023-2024 Graduands',
    category: 'Graduands & Certificates',
    description: 'Convocation clearance guidelines, gown collection, and ceremonial instructions for graduating students.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/10/Special-Information-for-2023-2024-Graduands.pdf',
  },
  {
    id: 'doc-11',
    title: 'Notice to Graduates to Collect Degree Certificate',
    category: 'Graduands & Certificates',
    description: 'Official Registry circular detailing verification steps and clearance items required to collect degree certificates.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/06/RUN-Notice-to-Redeemers-University-Graduates-to-Collect-Degree-Certificate-1.pdf',
  },
  {
    id: 'doc-12',
    title: 'Authority Letter to Collect Degree Certificate',
    category: 'Graduands & Certificates',
    description: 'Authorization template for graduates nominating an accredited proxy to collect their original certificate.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/06/RUN-Authority-Letter-to-Collect-Degree-Certificate.pdf',
  },
];

// Yearly Audited Financial Statements (2021-2025)
export interface FinancialStatementItem {
  year: string;
  title: string;
  period: string;
  summary: string;
  pdfUrl: string;
}

export const FINANCIAL_STATEMENTS: FinancialStatementItem[] = [
  {
    year: '2025',
    title: 'Audited Financial Report 2025',
    period: 'Year ended 31 August 2025',
    summary: 'Complete annual report, independent auditor statement, financial position, and institutional disclosures for the 2024/2025 financial year.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/07/ANNUAL-REPORT-2025.pdf',
  },
  {
    year: '2024',
    title: 'Audited Financial Report 2024',
    period: 'Year ended 31 August 2024',
    summary: 'Audited annual financial statements reflecting operational stewardship, research grant management, and capital projects.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/04/REDEEMERS-UNIVERSITY-AUDITED-FINANCIAL-REPORT-2024.pdf',
  },
  {
    year: '2023',
    title: 'Audited Financial Report 2023',
    period: 'Year ended 31 August 2023',
    summary: 'Annual report and audited statements prepared in compliance with International Financial Reporting Standards (IFRS).',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/04/AUDITED-FINANCIAL-REPORT-2023.pdf',
  },
  {
    year: '2022',
    title: 'Audited Financial Report 2022',
    period: 'Year ended 31 August 2022',
    summary: 'Comprehensive audited income, expenditure, cash flows, and net asset position for the 2021/2022 fiscal year.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/04/AUDITED-FINANCIAL-REPORT-2022.pdf',
  },
  {
    year: '2021',
    title: 'Audited Financial Report 2021',
    period: 'Year ended 31 August 2021',
    summary: 'Independent audited accounts and governance disclosures for the financial year ended 31 August 2021.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2026/04/AUDITED-FINANCIAL-REPORT-2021.pdf',
  },
];

// Convocation Publications (official PDFs from run.edu.ng)
export interface ConvocationPublicationItem {
  id: string;
  title: string;
  edition: string;
  category: 'Convocation Brochure' | 'Award Programme' | 'University Publication';
  description: string;
  pdfUrl: string;
}

export const CONVOCATION_PUBLICATIONS: ConvocationPublicationItem[] = [
  {
    id: 'conv-1',
    title: 'More Than Conquerors Set Convocation Brochure',
    edition: '16th Convocation Ceremony',
    category: 'Convocation Brochure',
    description: 'Official convocation brochure featuring the Visitor, Chancellor, Pro-Chancellor, Vice-Chancellor addresses, order of proceedings, and complete roll of graduands.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/10/BROCHUREE.pdf',
  },
  {
    id: 'conv-2',
    title: 'More Than Conquerors Set Award Programmes',
    edition: '16th Convocation Ceremony',
    category: 'Award Programme',
    description: 'Official compendium of academic prizes, first-class honours recipients, Dean\'s List honourees, and endowed institutional awards.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2024/10/AWARD-PROGRAMMES.pdf',
  },
  {
    id: 'conv-3',
    title: 'Redeemer\'s University Special Bulletin Archive',
    edition: 'Institutional Archive',
    category: 'University Publication',
    description: 'Archival publication documenting convocation highlights, keynote addresses, and major academic milestones.',
    pdfUrl: 'https://run.edu.ng/wp-content/uploads/2022/07/May-2022-NEWSLETTER.pdf',
  },
];

// Alumni Data (RUAA + Leaders + Alumnus/Alumna of the Month)
export interface AlumniSpotlight {
  id: string;
  badge: string;
  name: string;
  role: string;
  classInfo: string;
  image: string;
  summary: string;
  highlights: string[];
  story: string[];
}

export const ALUMNI_LIFE_VALUES = [
  { letter: 'L', title: 'Loyalty', description: 'Unwavering devotion to God, alma mater, and the communities we serve.' },
  { letter: 'I', title: 'Integrity', description: 'Upholding honesty, ethical standards, and transparency across every profession.' },
  { letter: 'F', title: 'Faithfulness', description: 'Steadfast stewardship in leadership, scholarship, and public service.' },
  { letter: 'E', title: 'Excellence', description: 'Pursuing distinction and measurable impact on the global stage.' },
];

export const ALUMNI_LEADERS: AlumniSpotlight[] = [
  {
    id: 'leader-elizabeth',
    badge: 'Alumni in Leadership',
    name: 'Dr. Elizabeth Abiola-Oke',
    role: 'Acting Director, RUNCEDS & Senior Lecturer',
    classInfo: 'Pioneer Set, B.Sc. Tourism Management (First Class Honours)',
    image: '/images/WhatsApp-Image-2024-07-18-at-4.41.09-AM.jpeg',
    summary: 'Pioneer First Class graduate of Redeemer\'s University and the first female appointed Acting Director of RUNCEDS.',
    highlights: [
      'PhD in Management (FUTA), MSc Sheffield Hallam University (UK), BSc First Class (RUN)',
      'Spearheaded the establishment of the practice-based Tourism Village at RUN',
      'Fellow of the Nigerian Science Leadership Program (N-SLP) & African Science Leadership Program (ASLP)',
    ],
    story: [
      'A pioneer graduate of Redeemer\'s University and one of the best-graduating students in her cohort, Dr. Elizabeth Abiola-Oke graduated with First Class Honours in Tourism Management and was appointed Graduate Assistant shortly after completing her undergraduate studies.',
      'She made history as the first among her graduating set employed by the university to serve in academic leadership, first as Coordinator of Tourism Studies and later as Acting Head of the Department of Hospitality and Tourism Management.',
      'Most notably, she spearheaded the establishment of the Tourism Village, a practice-based learning facility that bridges classroom theory with real industry operations while generating institutional value. As the first female Acting Director of RUNCEDS, she champions entrepreneurship and student-focused innovation.',
    ],
  },
  {
    id: 'leader-temitope',
    badge: 'Alumni in Leadership',
    name: 'Dr. Temitope Mariam Worimegbe',
    role: 'Acting Director, Educational Services & Training (DEST)',
    classInfo: 'Alumna, B.Sc., M.Sc. & Ph.D. Accounting, FCA (ICAN)',
    image: '/images/WhatsApp-Image-2024-07-17-at-5.48.24-AM-e1721336387846.jpeg',
    summary: 'Accomplished accounting scholar, ICAN Fellow, and institutional leader advancing flexible professional education at RUN.',
    highlights: [
      'Fellow of the Institute of Chartered Accountants of Nigeria (ICAN)',
      'Specializes in Environmental Accounting, Corporate Sustainability, and Service Innovation',
      'Leads the Directorate of Educational Services and Training (DEST) at Redeemer\'s University',
    ],
    story: [
      'Dr. Temitope Mariam Worimegbe is an accomplished academic in Accounting specializing in Environmental Accounting, Corporate Sustainability, and Service Innovation. She holds a B.Sc., M.Sc., and Ph.D. in Accounting and is a proud alumna of Redeemer\'s University.',
      'Her research integrates empirical rigor with practical relevance, examining how environmental and non-financial accountability influence organizational performance and stakeholder value in developing economies.',
      'As Acting Director of DEST, she oversees part-time degree programmes and continuing education pathways that extend Redeemer\'s University\'s academic excellence to working professionals across Nigeria.',
    ],
  },
];

export const ALUMNI_OF_THE_MONTH: AlumniSpotlight[] = [
  {
    id: 'aotm-ola',
    badge: 'January 2025 Alumna of the Month',
    name: 'Ola Sogoye',
    role: 'Fintech Innovator & Product Management Leader',
    classInfo: 'Department of Accounting, Class of 2014',
    image: '/images/WhatsApp-Image-2024-07-17-at-8.56.27-PM.jpeg',
    summary: 'Named the 164th Global Tech Hero by The Connected Awards for revolutionizing digital payments across Africa.',
    highlights: [
      'Named 164th Global Tech Hero by The Connected Awards (December 2024)',
      'Boosted recurring digital payment success rates by 30% and SME mobile adoption by 40%',
      'Reduced payment fraud by 30% through user behaviour monitoring and mentors women in tech via CodeBar',
    ],
    story: [
      'Redeemer\'s University honours Ola Sogoye, a trailblazing innovator and proud graduate of the Department of Accounting, Class of 2014, as Alumna of the Month. In December 2024, she was named the 164th Global Tech Hero by The Connected Awards.',
      'Through her pioneering project Revolutionising Digital Payments, she introduced a Direct Debit solution that streamlined recurring payments, boosting transaction success rates by 30% and driving a 40% increase in mobile payment adoption for SMEs while cutting fraud by 30%.',
      'Beyond fintech leadership, Ola mentors aspiring tech professionals globally through CodeBar, delivering workshops on product management, agile methodologies, and user research to open doors for women and underrepresented groups in African technology.',
    ],
  },
  {
    id: 'aotm-thankgod',
    badge: 'December 2024 Alumnus of the Month',
    name: 'Mr. ThankGod Ocheho',
    role: 'Head of Psychology & Training, Neem Foundation',
    classInfo: 'Past President, Redeemer\'s University Alumni Association',
    image: '/images/WhatsApp-Image-2024-07-18-at-4.41.08-AM.jpeg',
    summary: 'Mental health and peacebuilding leader who has reached over 85,000 conflict survivors across 70+ communities.',
    highlights: [
      '14+ years leading MHPSS & peacebuilding across Nigeria, Cameroon, Niger, Lebanon, and Syria',
      'Counselling on Wheels reached 35,000+ survivors across 45 remote communities in Borno State',
      'Trained over 500 lay counsellors and managed programmes funded by EU, UNDP, UNICEF, and MacArthur Foundation',
    ],
    story: [
      'Mr. ThankGod Ocheho is an accomplished mental health specialist with over 14 years of experience in Research, Mental Health and Psychosocial Support (MHPSS), Preventing Violent Extremism, and Development Programme Management across Africa and the Middle East.',
      'Throughout his career, he has reached over 85,000 survivors in more than 70 communities affected by conflict and displacement. His flagship Counselling on Wheels initiative delivered care to over 35,000 survivors across 45 remote Borno State communities and was evaluated by King\'s College London.',
      'He also coordinated a Lay Counselling Programme that trained over 500 community members in underserved areas to deliver life-changing psychosocial and trauma support.',
    ],
  },
];

// Donation / Friends of Redeemer's University (official bank accounts from run.edu.ng/donation/)
export interface DonationAccount {
  id: string;
  currency: 'NGN' | 'USD' | 'EUR' | 'GBP';
  bankName: string;
  accountName: string;
  accountNumber: string;
  swiftCode?: string;
}

export const DONATION_ACCOUNTS: DonationAccount[] = [
  {
    id: 'acc-ngn-access',
    currency: 'NGN',
    bankName: 'Access Bank',
    accountName: 'RUN DEVELOPMENT FEES ACCOUNT',
    accountNumber: '0031549767',
  },
  {
    id: 'acc-usd-access',
    currency: 'USD',
    bankName: 'Access Bank',
    accountName: 'RUN US DOLLARS DOMICILIARY ACCOUNT',
    accountNumber: '0031701219',
    swiftCode: 'ABNGNGLA',
  },
  {
    id: 'acc-eur-access',
    currency: 'EUR',
    bankName: 'Access Bank',
    accountName: 'RUN EURO DOMICILIARY ACCOUNT',
    accountNumber: '0031701446',
    swiftCode: 'ABNGNGLA',
  },
  {
    id: 'acc-gbp-access',
    currency: 'GBP',
    bankName: 'Access Bank',
    accountName: 'RCCG RUN472173 (BRITISH POUNDS ACCOUNT)',
    accountNumber: '0031701367',
    swiftCode: 'ABNGNGLA',
  },
  {
    id: 'acc-usd-zenith',
    currency: 'USD',
    bankName: 'Zenith Bank',
    accountName: 'REDEEMERS UNIVERSITY USD ACCOUNT',
    accountNumber: '5070809809',
    swiftCode: 'ZEIBNGLA',
  },
  {
    id: 'acc-gbp-zenith',
    currency: 'GBP',
    bankName: 'Zenith Bank',
    accountName: 'REDEEMERS UNIVERSITY (GBP)',
    accountNumber: '5060048706',
    swiftCode: 'ZEIBNGLA',
  },
];

// Job Offers (from run.edu.ng/job-offers/)
export type JobCategory = 'Academic / Teaching' | 'Non-Teaching & Administrative' | 'Technical & Clinical';

export interface JobVacancyGroup {
  id: string;
  unit: string;
  category: JobCategory;
  departments: string[];
  ranks: string[];
  qualificationNote: string;
}

export const JOB_VACANCIES: JobVacancyGroup[] = [
  {
    id: 'job-fbes',
    unit: 'Faculty of Built Environment Studies',
    category: 'Academic / Teaching',
    departments: ['Architecture', 'Building', 'Estate Management', 'Quantity Surveying', 'Urban & Regional Planning'],
    ranks: ['Professor', 'Senior Lecturer', 'Lecturer I', 'Lecturer II', 'Assistant Lecturer'],
    qualificationNote: 'Ph.D. in relevant field with scholarly publications and professional body registration (NIA, NIOB, NIESV, NIQS, or NITP).',
  },
  {
    id: 'job-fss',
    unit: 'Faculty of Social Sciences',
    category: 'Academic / Teaching',
    departments: ['Sociology & Social Work', 'Psychology', 'Political Science', 'Library & Information Science', 'CGHDS'],
    ranks: ['Senior Lecturer', 'Lecturer I', 'Lecturer II', 'Assistant Lecturer'],
    qualificationNote: 'Good honours degree, Master\'s degree, and Ph.D. (for Lecturer II and above) with peer-reviewed publications.',
  },
  {
    id: 'job-fns',
    unit: 'Faculty of Natural Sciences',
    category: 'Academic / Teaching',
    departments: ['Chemical Sciences', 'Physical Sciences', 'Geology', 'Mathematics & Statistics', 'Environmental Management & Toxicology', 'Biological Sciences'],
    ranks: ['Professor', 'Senior Lecturer', 'Lecturer I', 'Lecturer II', 'Assistant Lecturer'],
    qualificationNote: 'Relevant postgraduate qualifications with demonstrated research competence and laboratory teaching experience.',
  },
  {
    id: 'job-fcdt-fms',
    unit: 'Computing, Digital Technology & Management Sciences',
    category: 'Academic / Teaching',
    departments: ['Computer Science', 'Cyber Security', 'Information Technology', 'Management & Business Programmes'],
    ranks: ['Professor', 'Senior Lecturer', 'Lecturer I', 'Lecturer II', 'Assistant Lecturer'],
    qualificationNote: 'Strong computational or management research profile and industry or academic teaching credentials.',
  },
  {
    id: 'job-foh',
    unit: 'Faculty of Humanities',
    category: 'Academic / Teaching',
    departments: ['French', 'Theatre Arts', 'Christian Religious Studies', 'Philosophy'],
    ranks: ['Senior Lecturer', 'Lecturer I', 'Lecturer II', 'Assistant Lecturer'],
    qualificationNote: 'Doctorate degree in relevant humanities discipline with proven teaching and research track record.',
  },
  {
    id: 'job-fbms',
    unit: 'Faculty of Basic Medical Sciences',
    category: 'Academic / Teaching',
    departments: ['Nursing Science', 'Human Anatomy', 'Physiotherapy', 'Human Physiology', 'Biochemistry', 'Medical Laboratory Science', 'Public Health', 'Pharmacology & Therapeutics'],
    ranks: ['Professor', 'Senior Lecturer', 'Lecturer I', 'Lecturer II', 'Clinical Instructor'],
    qualificationNote: 'Relevant medical/health science degrees, Ph.D. or Fellowship, and current Nigerian professional council practising licence.',
  },
  {
    id: 'job-fol',
    unit: 'Faculty of Law',
    category: 'Academic / Teaching',
    departments: ['Private & Property Law', 'Public Law', 'Jurisprudence & International Law'],
    ranks: ['Professor', 'Senior Lecturer', 'Lecturer I', 'Lecturer II'],
    qualificationNote: 'LL.B., B.L., LL.M., and Ph.D. in Law with scholarly publications in reputable law journals.',
  },
  {
    id: 'job-foe',
    unit: 'Faculty of Engineering & Technology',
    category: 'Academic / Teaching',
    departments: ['Civil Engineering', 'Computer Engineering', 'Electrical & Electronic Engineering', 'Mechanical Engineering'],
    ranks: ['Professor', 'Senior Lecturer', 'Lecturer I', 'Lecturer II'],
    qualificationNote: 'B.Eng., M.Eng., and Ph.D. with COREN registration and engineering design/research experience.',
  },
  {
    id: 'job-admin',
    unit: 'Registry, Bursary & Administrative Directorates',
    category: 'Non-Teaching & Administrative',
    departments: ['Registry', 'Bursary', 'Internal Audit', 'Academic Planning', 'Corporate Affairs', 'Procurement', 'Chaplaincy & Counselling', 'Student Support & Services'],
    ranks: ['Senior Administrative Officers', 'Accountants', 'Internal Auditors', 'Procurement Officers', 'Security Officers (RUHSS 7 - 11)'],
    qualificationNote: 'Minimum Second Class Lower honours degree with relevant professional certification (ANUPA, ICAN, CIPM, NIM, or ICSAN).',
  },
  {
    id: 'job-tech',
    unit: 'ICT, Physical Planning, Works & Agricultural Enterprise',
    category: 'Technical & Clinical',
    departments: ['Directorate of ICT', 'Physical Planning', 'Works & Maintenance Services', 'Research & Innovation Management', 'Agricultural Research & Enterprise'],
    ranks: ['Principal Systems Programmer (RUHSS 11)', 'Systems Programmer II (RUHSS 07)', 'Quantity Surveyors', 'Engineers', 'Farm & Lab Technologists'],
    qualificationNote: 'B.Sc./B.Eng./HND in relevant technical discipline plus professional registration and requisite years of university or industry experience.',
  },
];

// Post-UTME Admission Criteria across all 9 faculties
export interface PostUtmeFacultyCriteria {
  id: string;
  faculty: string;
  programmes: {
    name: string;
    duration: string;
    oLevel: string;
    utmeSubjects: string;
    directEntry: string;
  }[];
}

export const POST_UTME_CRITERIA: PostUtmeFacultyCriteria[] = [
  {
    id: 'pu-fbms',
    faculty: 'Faculty of Basic Medical Sciences',
    programmes: [
      {
        name: 'B.NSc. Nursing Science',
        duration: '5 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes (WAEC/NECO) in English Language, Mathematics, Physics, Chemistry, and Biology in not more than 2 sittings.',
        utmeSubjects: 'Use of English, Biology, Chemistry, and Physics.',
        directEntry: 'Registered Nurse (RN) certificate or 3 A-Level passes in Biology, Chemistry, and Physics in addition to 5 O/L credits.',
      },
      {
        name: 'B.MLS. Medical Laboratory Science',
        duration: '5 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Chemistry, Biology, and Physics at not more than 2 sittings.',
        utmeSubjects: 'Use of English, Biology, Chemistry, and Physics.',
        directEntry: 'Three A-Level passes in Biology, Chemistry, and Physics or MLSCN-recognized Medical Laboratory Technician qualification.',
      },
      {
        name: 'DPT Physiotherapy',
        duration: '5 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Chemistry, Biology, and Physics at not more than 2 sittings.',
        utmeSubjects: 'Use of English, Biology, Chemistry, and Physics.',
        directEntry: 'Three A-Level passes in Biology, Chemistry, and Physics in one sitting plus 5 relevant O/L credits.',
      },
      {
        name: 'B.Sc. Biochemistry, Human Anatomy, Human Physiology & Public Health',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Chemistry, Biology, and Physics at not more than 2 sittings.',
        utmeSubjects: 'Use of English, Biology, Chemistry, and Physics.',
        directEntry: 'Three A-Level / JUPEB passes in Biology, Chemistry, and Physics plus 5 O/L credits.',
      },
    ],
  },
  {
    id: 'pu-foe',
    faculty: 'Faculty of Engineering',
    programmes: [
      {
        name: 'B.Eng. Civil, Computer, Electrical & Electronic, and Mechanical Engineering',
        duration: '5 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Physics, Chemistry, and one other science or technical subject.',
        utmeSubjects: 'Use of English, Mathematics, Physics, and Chemistry.',
        directEntry: 'A-Level / JUPEB passes in Mathematics, Physics, and Chemistry, or Upper Credit OND/HND in Engineering.',
      },
    ],
  },
  {
    id: 'pu-fcdt',
    faculty: 'Faculty of Computing and Digital Technology',
    programmes: [
      {
        name: 'B.Sc. Computer Science, Cyber Security & Information Technology',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Physics, and two other science subjects (Chemistry, Biology, Further Maths, or Data Processing).',
        utmeSubjects: 'Use of English, Mathematics, Physics, and one of Chemistry, Biology, or Economics.',
        directEntry: 'Two A-Level / JUPEB passes including Mathematics and Physics, or Upper Credit OND in Computer Science.',
      },
    ],
  },
  {
    id: 'pu-fbes',
    faculty: 'Faculty of Built Environment Studies',
    programmes: [
      {
        name: 'B.Sc. Architecture',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Physics, and any two of Chemistry, Geography, Fine Art, or Technical Drawing.',
        utmeSubjects: 'Use of English, Mathematics, Physics, and one of Geography, Chemistry, or Fine Art.',
        directEntry: 'Two A-Level / JUPEB passes in Mathematics and Physics, or Upper Credit OND in Architecture.',
      },
      {
        name: 'B.Sc. Building Technology, Estate Management, Quantity Surveying & Urban and Regional Planning',
        duration: '5 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes including English Language, Mathematics, Physics/Economics, and relevant science or geography subjects.',
        utmeSubjects: 'Use of English, Mathematics, and two relevant subjects from Physics, Chemistry, Economics, or Geography.',
        directEntry: 'Two A-Level / JUPEB passes in relevant subjects or Upper Credit OND in the corresponding built environment discipline.',
      },
    ],
  },
  {
    id: 'pu-fol',
    faculty: 'Faculty of Law',
    programmes: [
      {
        name: 'LL.B. Law',
        duration: '5 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Literature in English, Mathematics, and any two Arts or Social Science subjects.',
        utmeSubjects: 'Use of English, Literature in English, and any two Arts or Social Science subjects (Government, CRS, History, or Economics).',
        directEntry: 'First degree (minimum Second Class Lower) or two A-Level / JUPEB passes including Literature in English.',
      },
    ],
  },
  {
    id: 'pu-fms',
    faculty: 'Faculty of Management Sciences',
    programmes: [
      {
        name: 'B.Sc. Accounting, Banking & Finance, Business Admin, Marketing, Insurance, Actuarial Science, Public Admin, Transport & Hospitality Management',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Economics, and any other two Arts, Commercial, or Social Science subjects.',
        utmeSubjects: 'Use of English, Mathematics, and any two of Economics, Commerce, Financial Accounting, Government, or Geography.',
        directEntry: 'Two A-Level / JUPEB passes in commercial or social science subjects, or Upper Credit OND/ATS/ICAN foundation.',
      },
    ],
  },
  {
    id: 'pu-fns',
    faculty: 'Faculty of Natural Sciences',
    programmes: [
      {
        name: 'B.Sc. Microbiology, Industrial Chemistry, Petroleum Chemistry, Geology, Physics with Electronics, Industrial Mathematics, Statistics & Data Science, EMT',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes in English Language, Mathematics, Physics, Chemistry, and Biology (or relevant science subject).',
        utmeSubjects: 'Use of English plus three relevant science subjects (Biology, Chemistry, Physics, or Mathematics depending on programme).',
        directEntry: 'Two A-Level / JUPEB passes in the core science subjects of the chosen department plus 5 O/L credits.',
      },
    ],
  },
  {
    id: 'pu-fss',
    faculty: 'Faculty of Social Sciences',
    programmes: [
      {
        name: 'B.Sc. Economics, Mass Communication, Political Science, Psychology, Sociology & Social Work',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes including English Language, Mathematics, and three Social Science or Arts subjects (Economics required for Economics; Literature recommended for Mass Comm).',
        utmeSubjects: 'Use of English plus three Social Science or Arts subjects relevant to the chosen course.',
        directEntry: 'Two A-Level / JUPEB passes in relevant Social Science or Arts subjects, or Upper Credit OND.',
      },
    ],
  },
  {
    id: 'pu-foh',
    faculty: 'Faculty of Humanities',
    programmes: [
      {
        name: 'B.A. English, French, History & International Studies, Philosophy, Theatre Arts & B.A./B.Sc. Christian Religious Studies',
        duration: '4 Academic Sessions',
        oLevel: 'Five (5) O/L credit passes including English Language, Mathematics, Literature in English (for English/Theatre Arts), and other Arts/Humanities subjects.',
        utmeSubjects: 'Use of English plus three relevant Arts, Humanities, or Social Science subjects.',
        directEntry: 'Two A-Level / JUPEB passes in relevant Arts subjects or NCE/OND with Merit/Upper Credit.',
      },
    ],
  },
];

// DIRP Data (from run.edu.ng/directorate-of-international-relations-and-protocol/)
export const DIRP_DATA = {
  directorName: 'Dr. Benjamin Anaemene',
  directorTitle: 'Ag. Director, International Relations and Protocol',
  emails: ['dirdirp@run.edu.ng', 'dip@run.edu.ng', 'anaemeneb@run.edu.ng'],
  overview:
    "Redeemer's University places a high premium on developing international partnerships to expand opportunities for the internationalisation of teaching, learning, research, and innovation.",
  pillars: [
    {
      title: 'Membership of International University Organisations and Networks',
      description:
        'Active participation in reputable global higher education associations and networks to foster institutional collaboration and enhance international visibility.',
    },
    {
      title: 'Participation in International Educational and Research Programmes',
      description:
        'Engagement in international academic, research, and capacity-building programmes and collaborative projects that promote innovation and global knowledge exchange.',
    },
    {
      title: 'Student and Staff Mobility',
      description:
        'Promotion of exchange programmes and mobility initiatives that provide students and staff with opportunities for international study, teaching, research, training, and professional development.',
    },
    {
      title: 'Institutional and Academic Collaboration',
      description:
        'Strengthening international cooperation at the faculty, institute, department, and individual researcher levels through joint research, academic partnerships, and curriculum development.',
    },
  ],
};

// Campus Ministry Data (from run.edu.ng/campus-ministry/)
export const CAMPUS_MINISTRY_DATA = {
  chapelName: 'Chapel of Power',
  overview:
    "Man is a triune being: spirit, soul, and body. At Redeemer's University, a Christian Mission University, our approach to spiritual development is grounded in the Holy Bible, equipping students with godly character alongside academic distinction.",
  chaplaincyTeam: [
    { name: 'Pastor Akosile S. Olugbenga', role: 'University Chaplain' },
    { name: 'Pastor Oluseyi Alakija', role: 'Assistant Chaplain' },
    { name: 'Pastor Bolaji Olusemola', role: 'Youth Chaplain' },
    { name: 'Pastor (Mrs.) Ogalo Alakija', role: 'Chaplain II' },
    { name: 'Fadare Ayomide Elisha', role: 'Student Chapel President' },
    { name: 'Onobun Isiborme Grace', role: 'Student Chapel Vice President' },
  ],
  schedule: [
    {
      title: 'Daily Morning Devotion',
      time: '7:00 AM - 7:30 AM (Daily)',
      audience: 'All Students (Collective)',
      description: 'Daily campus-wide word immersion and prayer preparing students to lead their day in faith and excellence.',
    },
    {
      title: 'Sunday First Service',
      time: '8:00 AM (Sundays)',
      audience: 'Foundation & 100 Level Students',
      description: 'Vibrant worship, biblical exposition, and community fellowship at the Chapel of Power.',
    },
    {
      title: 'Sunday Second Service',
      time: '9:25 AM (Sundays)',
      audience: '200 - 500 Level Students & Community',
      description: 'Main campus worship gathering uniting returning undergraduates, postgraduate students, and faculty.',
    },
    {
      title: 'Weekly Bible Study',
      time: 'Wednesdays (After Lectures)',
      audience: 'Entire University Community',
      description: 'Mid-week interactive scripture study integrated into the university rhythm to nurture spiritual maturity.',
    },
  ],
};

// Campus Events (official recurring & upcoming RUN calendar milestones)
export type EventCategory = 'Academic' | 'Research & Innovation' | 'Spiritual & Community' | 'Student Life & Sports';

export interface CampusEventItem {
  id: string;
  title: string;
  date: string;
  monthTag: string;
  location: string;
  category: EventCategory;
  description: string;
  image: string;
}

export const CAMPUS_EVENTS: CampusEventItem[] = [
  {
    id: 'evt-1',
    title: 'Fresh Students Arrival & Orientation Week',
    date: 'September 7 - 18, 2026',
    monthTag: 'SEP 2026',
    location: 'University Auditorium & Halls of Residence',
    category: 'Academic',
    description: 'Welcome week, campus tour, ICT onboarding, academic advising, and spiritual orientation for incoming 100 Level and Direct Entry students.',
    image: '/images/043A0884-scaled.jpg',
  },
  {
    id: 'evt-2',
    title: '18th Convocation Ceremonies & Research Exhibition',
    date: 'October 2026',
    monthTag: 'OCT 2026',
    location: 'Redeemer\'s University Main Auditorium, Ede',
    category: 'Academic',
    description: 'Annual conferment of undergraduate, postgraduate, and honorary degrees accompanied by the Convocation Lecture and RUNCEDS Innovation Exhibition.',
    image: '/images/exh1-scaled.jpg',
  },
  {
    id: 'evt-3',
    title: 'Annual Matriculation Ceremony',
    date: 'November 2026',
    monthTag: 'NOV 2026',
    location: 'University Main Auditorium, Ede',
    category: 'Academic',
    description: 'Formal induction and administration of the matriculation oath welcoming fresh students into the academic community of Redeemer\'s University.',
    image: '/images/043A4070.jpg',
  },
  {
    id: 'evt-4',
    title: 'IGH Global Genomics & Infectious Diseases Symposium',
    date: 'November 2026',
    monthTag: 'NOV 2026',
    location: 'Institute of Genomics & Global Health Complex',
    category: 'Research & Innovation',
    description: 'International scientific colloquium bringing together ACEGID collaborators, bioinformatics fellows, and global public health leaders.',
    image: '/images/research-lab.jpg',
  },
  {
    id: 'evt-5',
    title: 'Chapel of Power Annual Thanksgiving & Carol Service',
    date: 'December 2026',
    monthTag: 'DEC 2026',
    location: 'Chapel of Power, RUN Campus',
    category: 'Spiritual & Community',
    description: 'End-of-semester choral celebration, thanksgiving worship, and scripture readings uniting staff, students, and the Ede community.',
    image: '/images/SIDE-VIEW-OF-SAPETRO-LECTURE-THEATRE-1.jpg',
  },
  {
    id: 'evt-6',
    title: 'RUNSA Inter-Faculty Sports Festival & Cultural Week',
    date: 'February 2027',
    monthTag: 'FEB 2027',
    location: 'University Sports Complex, Ede',
    category: 'Student Life & Sports',
    description: 'Week-long inter-faculty football, athletics, basketball, and cultural showcase organized by the Redeemer\'s University Students\' Association.',
    image: '/images/Sports-scaled.jpg',
  },
  {
    id: 'evt-7',
    title: 'RUN Entrepreneurship & Agri-Tech Innovation Fair',
    date: 'March 2027',
    monthTag: 'MAR 2027',
    location: 'RUNCEDS Pavilion & Greenhouse Complex',
    category: 'Research & Innovation',
    description: 'Student startups, sustainable greenhouse innovations, and faculty research prototypes presented to industry mentors and alumni investors.',
    image: '/images/greenhouse3-scaled.jpg',
  },
  {
    id: 'evt-8',
    title: 'Finalists Pre-NYSC Mobilisation & Career Summit',
    date: 'May 2027',
    monthTag: 'MAY 2027',
    location: 'SAPETRO Lecture Theatre',
    category: 'Student Life & Sports',
    description: 'Career readiness summit hosted by CASEC and NYSC officials preparing graduating students for national service and global careers.',
    image: '/images/scholarship-award1.jpeg',
  },
];

// ============================================================================
// Pure Filter & Search Helpers (unit-tested in tests/universityExtensionsData.test.ts)
// ============================================================================

export function filterResearchOrganisations(
  items: ResearchOrganisation[],
  role: 'All' | ResearchOrgRole,
  query: string
): ResearchOrganisation[] {
  const q = query.trim().toLowerCase();
  return items.filter((org) => {
    const matchesRole = role === 'All' || org.types.includes(role);
    if (!matchesRole) return false;
    if (!q) return true;
    return (
      org.name.toLowerCase().includes(q) ||
      org.project.toLowerCase().includes(q) ||
      org.scope.toLowerCase().includes(q) ||
      org.contacts.some((c) => c.toLowerCase().includes(q))
    );
  });
}

export function filterInternationalFaculty(
  items: InternationalFacultyProfile[],
  department: 'All' | FacultyDeptCode,
  query: string
): InternationalFacultyProfile[] {
  const q = query.trim().toLowerCase();
  return items.filter((prof) => {
    const matchesDept = department === 'All' || prof.department === department;
    if (!matchesDept) return false;
    if (!q) return true;
    return (
      prof.name.toLowerCase().includes(q) ||
      prof.designation.toLowerCase().includes(q) ||
      prof.department.toLowerCase().includes(q) ||
      prof.departmentFull.toLowerCase().includes(q)
    );
  });
}

export function filterPolicies(
  items: PolicyChapter[],
  part: 'All' | PolicyPartId,
  query: string
): PolicyChapter[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesPart = part === 'All' || item.part === part;
    if (!matchesPart) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.partTitle.toLowerCase().includes(q) ||
      item.number.includes(q)
    );
  });
}

export function filterUniversityDocuments(
  items: UniversityDocumentItem[],
  category: 'All' | DocumentCategory,
  query: string
): UniversityDocumentItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((doc) => {
    const matchesCat = category === 'All' || doc.category === category;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.description.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q)
    );
  });
}

export function filterJobVacancies(
  items: JobVacancyGroup[],
  category: 'All' | JobCategory,
  query: string
): JobVacancyGroup[] {
  const q = query.trim().toLowerCase();
  return items.filter((job) => {
    const matchesCat = category === 'All' || job.category === category;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      job.unit.toLowerCase().includes(q) ||
      job.departments.some((d) => d.toLowerCase().includes(q)) ||
      job.ranks.some((r) => r.toLowerCase().includes(q))
    );
  });
}

export function filterCampusEvents(
  items: CampusEventItem[],
  category: 'All' | EventCategory,
  query: string
): CampusEventItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((evt) => {
    const matchesCat = category === 'All' || evt.category === category;
    if (!matchesCat) return false;
    if (!q) return true;
    return (
      evt.title.toLowerCase().includes(q) ||
      evt.description.toLowerCase().includes(q) ||
      evt.location.toLowerCase().includes(q)
    );
  });
}

export function filterPostUtmeFaculties(
  items: PostUtmeFacultyCriteria[],
  query: string
): PostUtmeFacultyCriteria[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items
    .map((fac) => {
      if (fac.faculty.toLowerCase().includes(q)) return fac;
      const matched = fac.programmes.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.utmeSubjects.toLowerCase().includes(q) ||
          p.oLevel.toLowerCase().includes(q)
      );
      return { ...fac, programmes: matched };
    })
    .filter((fac) => fac.programmes.length > 0);
}
