import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPUS_GUIDE_PDF_URL,
  blogArticles,
  calculateTranscriptTotal,
  campusDestinations,
  filterBlogPosts,
  filterCampusDestinations,
  filterGalleryAlbums,
  filterJournals,
  filterNewsletters,
  flattenGalleryPhotos,
  formatNaira,
  galleryAlbums,
  getCampusGuidePdfUrl,
  getGalleryAlbumById,
  newsletterIssues,
  researchJournals,
  transcriptFees,
} from '../src/data/insideRunData';

test('campus guide filtering matches category and search queries accurately', () => {
  const deborah = filterCampusDestinations(campusDestinations, 'All', 'deborah');
  assert.equal(deborah.length, 1);
  assert.equal(deborah[0].name, 'Deborah Hall (Female Hostel)');
  assert.equal(deborah[0].page, 25);

  const dining = filterCampusDestinations(campusDestinations, 'Food & Dining', '');
  assert.ok(dining.length >= 8);
  assert.ok(dining.every((d) => d.category === 'Food & Dining'));

  const empty = filterCampusDestinations(campusDestinations, 'Food & Dining', 'Deborah');
  assert.equal(empty.length, 0);
});

test('campus guide PDF URL builder appends page anchor and zoom', () => {
  assert.equal(getCampusGuidePdfUrl(), CAMPUS_GUIDE_PDF_URL);
  assert.equal(getCampusGuidePdfUrl(18), `${CAMPUS_GUIDE_PDF_URL}#page=18&zoom=page-width`);
});

test('blog article filtering handles categories and keywords', () => {
  const studentStories = filterBlogPosts(blogArticles, 'Student Stories', '');
  assert.equal(studentStories.length, 1);
  assert.match(studentStories[0].title, /Team Havilah/i);

  const ican = filterBlogPosts(blogArticles, 'All', 'ICAN');
  assert.equal(ican.length, 1);
  assert.match(ican[0].title, /Chartered Accountant/i);
});

test('newsletter filtering filters by year and month', () => {
  const issues2026 = filterNewsletters(newsletterIssues, '2026', '');
  assert.equal(issues2026.length, 3);
  assert.equal(issues2026[0].id, 'may-2026');

  const march = filterNewsletters(newsletterIssues, 'All', 'March');
  assert.equal(march.length, 2);
});

test('gallery album filtering works across categories and captions', () => {
  const convocation = filterGalleryAlbums(galleryAlbums, 'Convocation', '');
  assert.ok(convocation.length >= 5);
  assert.ok(convocation.every((a) => a.category === 'Convocation'));

  const acegid = filterGalleryAlbums(galleryAlbums, 'All', 'ACEGID');
  assert.equal(acegid.length, 2);
});

test('complete self-hosted gallery exposes all 42 albums with 1-to-1 verified local files on disk and zero external URLs', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  assert.equal(galleryAlbums.length, 42);
  const allPhotos = flattenGalleryPhotos(galleryAlbums);
  assert.ok(allPhotos.length >= 450, `Expected at least 450 curated photos, got ${allPhotos.length}`);

  const isLocalGalleryPath = (p: string) =>
    p.startsWith('/images/insiderun/gallery-full/') || p.startsWith('/images/gallery-albums/');

  const referencedPaths = new Set<string>();
  for (const album of galleryAlbums) {
    assert.ok(album.photos.length >= 1, `Album ${album.id} should not be empty`);
    assert.equal(album.photoCount, album.photos.length);
    assert.ok(isLocalGalleryPath(album.coverImage), `Invalid cover path: ${album.coverImage}`);
    const coverDiskPath = path.resolve('public', album.coverImage.slice(1));
    assert.ok(fs.existsSync(coverDiskPath), `Missing cover on disk: ${album.coverImage}`);

    for (const photo of album.photos) {
      assert.ok(isLocalGalleryPath(photo.src), `Invalid photo path: ${photo.src}`);
      const diskPath = path.resolve('public', photo.src.slice(1));
      assert.ok(fs.existsSync(diskPath), `Missing photo on disk: ${photo.src}`);
      assert.ok(fs.statSync(diskPath).size > 1024, `Photo file too small/corrupt: ${photo.src}`);
      referencedPaths.add(diskPath);
    }
  }

  // Ensure zero orphan files exist across both gallery directories
  const galleryRoots = [
    path.resolve('public/images/insiderun/gallery-full'),
    path.resolve('public/images/gallery-albums'),
  ];
  let diskFileCount = 0;
  for (const galleryRoot of galleryRoots) {
    if (!fs.existsSync(galleryRoot)) continue;
    for (const dir of fs.readdirSync(galleryRoot)) {
      const fullDir = path.join(galleryRoot, dir);
      if (!fs.statSync(fullDir).isDirectory()) continue;
      for (const f of fs.readdirSync(fullDir)) {
        const fullPath = path.join(fullDir, f);
        diskFileCount++;
        assert.ok(referencedPaths.has(fullPath), `Orphan file not in gallery manifest: ${fullPath}`);
      }
    }
  }
  assert.equal(diskFileCount, referencedPaths.size);

  const vc = getGalleryAlbumById(galleryAlbums, 'vc-inauguration');
  assert.ok(vc);
  assert.equal(vc.photos.length, 6);
  assert.equal(getGalleryAlbumById(galleryAlbums, 'nonexistent'), null);
});

test('research journals filter cleanly by discipline and query', () => {
  const law = filterJournals(researchJournals, 'Law', '');
  assert.equal(law.length, 1);
  assert.match(law[0].title, /Jurisprudence/i);

  const humanities = filterJournals(researchJournals, 'Humanities', '');
  assert.equal(humanities.length, 2);
});

test('transcript fee calculator sums unique selections and formats Naira', () => {
  assert.equal(calculateTranscriptTotal([]), 0);
  assert.equal(calculateTranscriptTotal(['official']), 15000);
  assert.equal(calculateTranscriptTotal(['official', 'student', 'english']), 23000);
  assert.equal(calculateTranscriptTotal(['official', 'official']), 15000);
  assert.equal(formatNaira(15000), '₦15,000.00');
  assert.equal(formatNaira(23000), '₦23,000.00');
});

test('zero em-dash policy holds across all InsideRUN data', () => {
  const serialized = JSON.stringify({
    campusDestinations,
    blogArticles,
    newsletterIssues,
    galleryAlbums,
    researchJournals,
    transcriptFees,
  });
  assert.equal(serialized.includes('\u2014'), false, 'Found forbidden em-dash in data');
  assert.equal(serialized.includes('\u2013'), false, 'Found forbidden en-dash in data');
});
