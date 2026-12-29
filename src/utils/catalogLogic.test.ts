import test from 'node:test';
import assert from 'node:assert/strict';
import { DIRECTORY_CATEGORIES, MOVIES_CATALOG } from '../data/catalog';
import {
  buildBreadcrumbs,
  buildInfoSheetText,
  countByCategory,
  filterMoviesByView,
  formatRuntime,
  getAllGenres,
  getAllYears,
  getFirstIndexKey,
  getRelatedMovies,
  paginate,
  sortMovies,
} from './catalogLogic';

test('formatRuntime handles movies and multi-episode web series', () => {
  assert.equal(formatRuntime(148), '2h 28m');
  assert.equal(formatRuntime(45), '45m');
  assert.equal(formatRuntime(46, 8, 1), '1S · 8 Ep (~46m)');
});

test('getFirstIndexKey normalizes letters and numeric titles', () => {
  assert.equal(getFirstIndexKey('Kaaval Nadu'), 'K');
  assert.equal(getFirstIndexKey('agaram'), 'A');
  assert.equal(getFirstIndexKey('96 Classics'), '0–9');
});

test('filterMoviesByView filters categories, search queries, and watchlist accurately', () => {
  const tamil2026 = filterMoviesByView(
    MOVIES_CATALOG,
    { kind: 'category', categoryId: 'tamil-2026' },
    []
  );
  assert.ok(tamil2026.length > 0);
  assert.ok(tamil2026.every((m) => m.categories.includes('tamil-2026')));

  const kadalSearch = filterMoviesByView(
    MOVIES_CATALOG,
    { kind: 'search', query: 'Kadal' },
    []
  );
  assert.equal(kadalSearch.length, 1);
  assert.equal(kadalSearch[0].slug, 'kadal-payanam-2026');

  const emptySearch = filterMoviesByView(
    MOVIES_CATALOG,
    { kind: 'search', query: 'nonexistent-xyz-999' },
    []
  );
  assert.equal(emptySearch.length, 0);

  const saved = filterMoviesByView(
    MOVIES_CATALOG,
    { kind: 'watchlist' },
    ['m-01', 'm-06']
  );
  assert.equal(saved.length, 2);
});

test('sortMovies orders properly across all modes', () => {
  const byTitle = sortMovies(MOVIES_CATALOG, 'title-asc');
  assert.ok(byTitle[0].title.localeCompare(byTitle[1].title) <= 0);

  const byRating = sortMovies(MOVIES_CATALOG, 'rating-desc');
  assert.ok(byRating[0].rating >= byRating[1].rating);

  const byRuntime = sortMovies(MOVIES_CATALOG, 'runtime-desc');
  assert.ok(byRuntime[0].runtimeMinutes >= byRuntime[1].runtimeMinutes);
});

test('paginate clamps pages and splits arrays correctly', () => {
  const expectedTotalPages = Math.ceil(MOVIES_CATALOG.length / 8);
  const expectedLastCount = MOVIES_CATALOG.length % 8 || 8;
  const p1 = paginate(MOVIES_CATALOG, 1, 8);
  assert.equal(p1.items.length, 8);
  assert.equal(p1.page, 1);
  assert.equal(p1.totalPages, expectedTotalPages);

  const pClamped = paginate(MOVIES_CATALOG, 99, 8);
  assert.equal(pClamped.page, expectedTotalPages);
  assert.equal(pClamped.items.length, expectedLastCount);
});

test('buildBreadcrumbs constructs nested trails for movie pages', () => {
  const crumbs = buildBreadcrumbs(
    { kind: 'movie', slug: 'kaaval-nadu-2026' },
    DIRECTORY_CATEGORIES,
    MOVIES_CATALOG
  );
  assert.equal(crumbs.length, 3);
  assert.equal(crumbs[0].label, 'Home');
  assert.equal(crumbs[1].label, 'Tamil 2026 Movies');
  assert.equal(crumbs[2].label, 'Kaaval Nadu (2026)');
});

test('counts, genres, years, related, and info sheet builder work', () => {
  assert.ok(countByCategory(MOVIES_CATALOG, 'tamil-2026') > 0);
  assert.ok(getAllGenres(MOVIES_CATALOG).length > 3);
  assert.ok(getAllYears(MOVIES_CATALOG).some((y) => y.year === 2026));

  const target = MOVIES_CATALOG[0];
  const related = getRelatedMovies(MOVIES_CATALOG, target, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((m) => m.id !== target.id));

  const sheet = buildInfoSheetText(target, target.editions[0]);
  assert.ok(sheet.includes('Kaaval Nadu (2026)'));
  assert.ok(sheet.includes('4K Ultra HD Spec'));
});
