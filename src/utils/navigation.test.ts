import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAV_ITEMS,
  resolveNavForPathname,
  resolvePageMeta,
} from './navigation.ts';

test('NAV_ITEMS contains all five primary multi-page routes in order', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['Home', 'Work', 'Services', 'About', 'Contact']
  );
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.to),
    ['/', '/work', '/services', '/about', '/contact']
  );
});

test('resolveNavForPathname resolves root, archive, case-study slugs, and standalone routes accurately', () => {
  assert.equal(resolveNavForPathname('/'), 'Home');
  assert.equal(resolveNavForPathname(''), 'Home');
  assert.equal(resolveNavForPathname('/work'), 'Work');
  assert.equal(resolveNavForPathname('/work/kinetic-type'), 'Work');
  assert.equal(resolveNavForPathname('/work/vibe-bill'), 'Work');
  assert.equal(resolveNavForPathname('/services'), 'Services');
  assert.equal(resolveNavForPathname('/about'), 'About');
  assert.equal(resolveNavForPathname('/contact'), 'Contact');
  assert.equal(resolveNavForPathname('/unknown'), 'Home');
});

test('resolvePageMeta returns tailored document titles and descriptions for each route and case study', () => {
  const homeMeta = resolvePageMeta('/');
  assert.match(homeMeta.title, /AssistifySteve/);
  assert.ok(homeMeta.description.length > 40);

  const workMeta = resolvePageMeta('/work');
  assert.match(workMeta.title, /Work & Case Studies/i);

  const kineticMeta = resolvePageMeta('/work/kinetic-type');
  assert.match(kineticMeta.title, /KineticType/);
  assert.match(kineticMeta.description, /109-key mechanical keyboard/i);

  const missingMeta = resolvePageMeta('/work/non-existent-slug');
  assert.match(missingMeta.title, /Not Found/i);

  const servicesMeta = resolvePageMeta('/services');
  assert.match(servicesMeta.title, /Services/i);

  const aboutMeta = resolvePageMeta('/about');
  assert.match(aboutMeta.title, /About & Credentials/i);

  const contactMeta = resolvePageMeta('/contact');
  assert.match(contactMeta.title, /Contact/i);
});
