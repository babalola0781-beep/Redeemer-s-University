import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GLOBAL_RESEARCH_ORGANISATIONS,
  INTERNATIONAL_FACULTY_PROFILES,
  POLICY_SUITE_CHAPTERS,
  UNIVERSITY_DOCUMENTS,
  FINANCIAL_STATEMENTS,
  DONATION_ACCOUNTS,
  CONVOCATION_PUBLICATIONS,
  ACADEMIC_CALENDAR_2026_2027,
  JOB_VACANCIES,
  POST_UTME_CRITERIA,
  CAMPUS_EVENTS,
  WHY_CHOOSE_RUN,
  AVAILABLE_FACULTIES_HOME,
  filterResearchOrganisations,
  filterInternationalFaculty,
  filterPolicies,
  filterUniversityDocuments,
  filterJobVacancies,
  filterCampusEvents,
  filterPostUtmeFaculties,
} from '../src/data/universityExtensionsData.ts';

test('official dataset counts match run.edu.ng sources', () => {
  assert.equal(GLOBAL_RESEARCH_ORGANISATIONS.length, 86);
  assert.equal(
    GLOBAL_RESEARCH_ORGANISATIONS.filter((o) => o.types.includes('Collaborator')).length,
    64
  );
  assert.equal(
    GLOBAL_RESEARCH_ORGANISATIONS.filter((o) => o.types.includes('Funder')).length,
    30
  );
  assert.equal(INTERNATIONAL_FACULTY_PROFILES.length, 19);
  assert.equal(POLICY_SUITE_CHAPTERS.length, 26);
  assert.equal(UNIVERSITY_DOCUMENTS.length, 12);
  assert.equal(FINANCIAL_STATEMENTS.length, 5);
  assert.equal(DONATION_ACCOUNTS.length, 6);
  assert.equal(CONVOCATION_PUBLICATIONS.length, 3);
  assert.equal(WHY_CHOOSE_RUN.length, 8);
  assert.equal(AVAILABLE_FACULTIES_HOME.length, 9);
  assert.equal(ACADEMIC_CALENDAR_2026_2027.firstSemester.length, 15);
  assert.equal(ACADEMIC_CALENDAR_2026_2027.secondSemester.length, 12);
});

test('no em-dashes or en-dashes appear in serialized extension datasets', () => {
  const payload = JSON.stringify({
    GLOBAL_RESEARCH_ORGANISATIONS,
    INTERNATIONAL_FACULTY_PROFILES,
    POLICY_SUITE_CHAPTERS,
    UNIVERSITY_DOCUMENTS,
    FINANCIAL_STATEMENTS,
    DONATION_ACCOUNTS,
    CONVOCATION_PUBLICATIONS,
    ACADEMIC_CALENDAR_2026_2027,
    JOB_VACANCIES,
    POST_UTME_CRITERIA,
    CAMPUS_EVENTS,
    WHY_CHOOSE_RUN,
    AVAILABLE_FACULTIES_HOME,
  });
  assert.equal(payload.includes('\u2014'), false, 'Found em-dash in data');
  assert.equal(payload.includes('\u2013'), false, 'Found en-dash in data');
});

test('filterResearchOrganisations filters by role and search query', () => {
  const collaborators = filterResearchOrganisations(GLOBAL_RESEARCH_ORGANISATIONS, 'Collaborator', '');
  assert.equal(collaborators.length, 64);

  const funders = filterResearchOrganisations(GLOBAL_RESEARCH_ORGANISATIONS, 'Funder', '');
  assert.equal(funders.length, 30);

  const harvard = filterResearchOrganisations(GLOBAL_RESEARCH_ORGANISATIONS, 'All', 'Harvard');
  assert.ok(harvard.some((o) => o.name.includes('Harvard')));
});

test('filterInternationalFaculty filters by department and search term', () => {
  const igh = filterInternationalFaculty(INTERNATIONAL_FACULTY_PROFILES, 'IGH', '');
  assert.equal(igh.length, 13);

  const happi = filterInternationalFaculty(INTERNATIONAL_FACULTY_PROFILES, 'All', 'Christian Happi');
  assert.equal(happi.length, 1);
  assert.equal(happi[0].department, 'IGH');
});

test('filterPolicies filters by thematic part and keyword', () => {
  const part1 = filterPolicies(POLICY_SUITE_CHAPTERS, 'Part I', '');
  assert.equal(part1.length, 8);

  const ai = filterPolicies(POLICY_SUITE_CHAPTERS, 'All', 'Artificial Intelligence');
  assert.equal(ai.length, 1);
  assert.equal(ai[0].number, '25');
});

test('filterUniversityDocuments, filterJobVacancies, filterCampusEvents, and filterPostUtmeFaculties work', () => {
  const medicalDocs = filterUniversityDocuments(UNIVERSITY_DOCUMENTS, 'Medical & Conduct', '');
  assert.equal(medicalDocs.length, 4);

  const techJobs = filterJobVacancies(JOB_VACANCIES, 'Technical & Clinical', 'ICT');
  assert.equal(techJobs.length, 1);

  const researchEvents = filterCampusEvents(CAMPUS_EVENTS, 'Research & Innovation', '');
  assert.equal(researchEvents.length, 2);

  const nursingCriteria = filterPostUtmeFaculties(POST_UTME_CRITERIA, 'Nursing');
  assert.equal(nursingCriteria.length, 1);
  assert.equal(nursingCriteria[0].faculty, 'Faculty of Basic Medical Sciences');
});
