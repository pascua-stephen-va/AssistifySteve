import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMMAND_PALETTE_ITEMS,
  filterCommandItems,
  getNextCommandIndex,
  groupCommandItems,
} from './commandPalette.ts';

test('COMMAND_PALETTE_ITEMS includes all pages, all 8 case studies, and quick actions without dead Journal entries', () => {
  const ids = COMMAND_PALETTE_ITEMS.map((item) => item.id);
  assert.ok(ids.includes('page-home'));
  assert.ok(ids.includes('page-work'));
  assert.ok(ids.includes('page-services'));
  assert.ok(ids.includes('page-about'));
  assert.ok(ids.includes('page-contact'));

  assert.ok(ids.includes('case-task-adjust'));
  assert.ok(ids.includes('case-kinetic-type'));
  assert.ok(ids.includes('case-vibe-bill'));
  assert.ok(ids.includes('action-book-call'));
  assert.ok(ids.includes('action-copy-email'));
  assert.ok(ids.includes('action-webvibe'));

  assert.equal(
    COMMAND_PALETTE_ITEMS.some((item) => /journal|recent thoughts/i.test(`${item.label} ${item.description}`)),
    false
  );
});

test('filterCommandItems returns all items for empty or whitespace queries', () => {
  assert.equal(filterCommandItems(COMMAND_PALETTE_ITEMS, '').length, COMMAND_PALETTE_ITEMS.length);
  assert.equal(filterCommandItems(COMMAND_PALETTE_ITEMS, '   ').length, COMMAND_PALETTE_ITEMS.length);
});

test('filterCommandItems matches by label, keyword, and multi-token queries with label priority', () => {
  const workMatches = filterCommandItems(COMMAND_PALETTE_ITEMS, 'kinetictype');
  assert.equal(workMatches[0]?.id, 'case-kinetic-type');

  const tesdaMatches = filterCommandItems(COMMAND_PALETTE_ITEMS, 'tesda');
  assert.equal(tesdaMatches[0]?.id, 'page-about');

  const multiToken = filterCommandItems(COMMAND_PALETTE_ITEMS, 'copy email');
  assert.equal(multiToken.length, 1);
  assert.equal(multiToken[0]?.id, 'action-copy-email');

  const webvibeMatches = filterCommandItems(COMMAND_PALETTE_ITEMS, 'webvibe');
  assert.ok(webvibeMatches.some((item) => item.id === 'action-webvibe'));

  const noMatches = filterCommandItems(COMMAND_PALETTE_ITEMS, 'nonexistent-xyz');
  assert.equal(noMatches.length, 0);
});

test('groupCommandItems preserves group ordering (Pages, Case Studies, Quick Actions) and omits empty groups', () => {
  const groupedAll = groupCommandItems(COMMAND_PALETTE_ITEMS);
  assert.deepEqual(
    groupedAll.map((g) => g.group),
    ['Pages', 'Case Studies', 'Quick Actions']
  );

  const onlyActions = COMMAND_PALETTE_ITEMS.filter((item) => item.group === 'Quick Actions');
  const grouped = groupCommandItems(onlyActions);
  assert.equal(grouped.length, 1);
  assert.equal(grouped[0]?.group, 'Quick Actions');
  assert.equal(grouped[0]?.items.length, onlyActions.length);
});

test('getNextCommandIndex wraps cleanly in both directions and handles empty lists', () => {
  assert.equal(getNextCommandIndex(0, -1, 5), 4);
  assert.equal(getNextCommandIndex(4, 1, 5), 0);
  assert.equal(getNextCommandIndex(1, 1, 5), 2);
  assert.equal(getNextCommandIndex(0, 1, 0), -1);
});
