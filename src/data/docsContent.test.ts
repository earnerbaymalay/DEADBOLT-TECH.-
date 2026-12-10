import test from 'node:test';
import assert from 'node:assert/strict';
import { DOC_CHAPTERS, filterDocChapters, getDocChapterById } from './docsContent';

test('docs library includes all 5 core sovereign engineering chapters', () => {
  assert.equal(DOC_CHAPTERS.length, 5);
  assert.deepEqual(
    DOC_CHAPTERS.map((c) => c.id),
    ['grapheneos', 'ethos', 'zero-access', 'circular-qa', 'custody-seals'],
  );
});

test('filterDocChapters matches keywords across headings, body copy, and categories', () => {
  const grapheneResults = filterDocChapters('Titan M2');
  assert.ok(grapheneResults.some((c) => c.id === 'grapheneos'));

  const ethosResults = filterDocChapters('blind trust', 'ethos');
  assert.equal(ethosResults.length, 1);
  assert.equal(ethosResults[0].id, 'ethos');

  const noResults = filterDocChapters('nonexistent-xyz-token');
  assert.equal(noResults.length, 0);
});

test('getDocChapterById resolves known chapters and safely falls back to chapter 01', () => {
  assert.equal(getDocChapterById('ethos').id, 'ethos');
  assert.equal(getDocChapterById('ZERO-ACCESS').id, 'zero-access');
  assert.equal(getDocChapterById('unknown-id').id, 'grapheneos');
});
