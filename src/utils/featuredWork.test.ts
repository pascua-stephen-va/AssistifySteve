import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURED_WORK } from '../data/portfolioData.ts';

test('FEATURED_WORK includes all 8 systems with valid URLs and unique steps', () => {
  assert.equal(FEATURED_WORK.length, 8);

  const titles = FEATURED_WORK.map((item) => item.title);
  assert.deepEqual(titles, [
    'TaskAdjust',
    'TaskScript',
    'TaskPulse',
    'Data Analytics 101',
    'A Script 2 Scene',
    'WebVibe Creative PH',
    'KineticType',
    'VibeBill',
  ]);

  const expectedUrls: Record<string, string> = {
    'TaskAdjust': 'https://taskadjust.webvi.be/',
    'TaskScript': 'https://taskscript.webvi.be/',
    'TaskPulse': 'https://taskpulse.webvi.be/',
    'Data Analytics 101': 'https://data-analytics-101.webvi.be/',
    'A Script 2 Scene': 'https://script-to-scene.webvi.be/',
    'WebVibe Creative PH': 'https://webvi.be/',
    'KineticType': 'https://kinetictype.webvi.be/',
    'VibeBill': 'https://billing.webvi.be/',
  };

  for (const item of FEATURED_WORK) {
    assert.equal(item.url, expectedUrls[item.title]);
    assert.ok(item.summary.length > 40);
    assert.ok(item.impactMetric.length > 20);
    assert.ok(item.capabilities.length >= 3);
  }
});

test('KineticType and VibeBill descriptions include key product capabilities', () => {
  const kineticType = FEATURED_WORK.find((item) => item.id === 'kinetic-type');
  assert.ok(kineticType);
  assert.match(kineticType.summary, /109-key mechanical keyboard diagnostic tester/i);
  assert.match(kineticType.summary, /blind typing arena/i);

  const vibeBill = FEATURED_WORK.find((item) => item.id === 'vibe-bill');
  assert.ok(vibeBill);
  assert.match(vibeBill.summary, /Statement of Account/i);
  assert.match(vibeBill.summary, /QR Ph remittance/i);
});
