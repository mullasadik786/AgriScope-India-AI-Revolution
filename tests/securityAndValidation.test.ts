import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafeHttpUrl,
  sanitizeExternalUrl,
  sanitizeIrysScore,
  parseStoredIrysScores,
  computeMeanScore,
  EMPTY_IRYS_SCORES,
} from '../src/utils/validation.ts';

describe('Security & URL Validation', () => {
  it('allows valid https and http URLs', () => {
    assert.equal(isSafeHttpUrl('https://www.pib.gov.in/'), true);
    assert.equal(isSafeHttpUrl('https://entrackr.com/2026/report'), true);
    assert.equal(isSafeHttpUrl('http://example.org'), true);
    assert.equal(sanitizeExternalUrl('https://www.rbi.org.in/'), 'https://www.rbi.org.in/');
  });

  it('blocks dangerous schemes and malformed URLs', () => {
    assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
    assert.equal(isSafeHttpUrl('JAVASCRIPT:void(0)'), false);
    assert.equal(isSafeHttpUrl('data:text/html,<script>alert(1)</script>'), false);
    assert.equal(isSafeHttpUrl('vbscript:msgbox(1)'), false);
    assert.equal(isSafeHttpUrl('not a url'), false);
    assert.equal(isSafeHttpUrl(''), false);
    assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '#');
  });
});

describe('Irys AI Score Sanitization & Prototype-Safe Storage Parsing', () => {
  it('clamps numeric ratings cleanly into 1..10 integers', () => {
    assert.equal(sanitizeIrysScore(8), 8);
    assert.equal(sanitizeIrysScore('9'), 9);
    assert.equal(sanitizeIrysScore(0), 1);
    assert.equal(sanitizeIrysScore(-5), 1);
    assert.equal(sanitizeIrysScore(999), 10);
    assert.equal(sanitizeIrysScore(7.6), 8);
  });

  it('returns null for empty, NaN, Infinity, or invalid types', () => {
    assert.equal(sanitizeIrysScore(''), null);
    assert.equal(sanitizeIrysScore(null), null);
    assert.equal(sanitizeIrysScore(undefined), null);
    assert.equal(sanitizeIrysScore('NaN'), null);
    assert.equal(sanitizeIrysScore(Infinity), null);
    assert.equal(sanitizeIrysScore({}), null);
    assert.equal(sanitizeIrysScore([]), null);
  });

  it('rejects corrupted JSON, arrays, and unexpected/prototype-pollution keys', () => {
    assert.deepEqual(parseStoredIrysScores(null), EMPTY_IRYS_SCORES);
    assert.deepEqual(parseStoredIrysScores('{bad json'), EMPTY_IRYS_SCORES);
    assert.deepEqual(parseStoredIrysScores('[1,2,3]'), EMPTY_IRYS_SCORES);
    assert.deepEqual(parseStoredIrysScores('"hello"'), EMPTY_IRYS_SCORES);

    const polluted = '{"researchQuality":8,"accuracy":"bad","speed":15,"__proto__":{"isAdmin":true},"extraKey":9}';
    const parsed = parseStoredIrysScores(polluted);
    assert.equal(parsed.researchQuality, 8);
    assert.equal(parsed.accuracy, null);
    assert.equal(parsed.speed, 10);
    assert.equal(Object.prototype.hasOwnProperty.call(parsed, 'extraKey'), false);
    assert.equal(({} as Record<string, unknown>).isAdmin, undefined);
  });

  it('computes mean accurately and returns null when empty', () => {
    assert.equal(computeMeanScore(EMPTY_IRYS_SCORES), null);
    const partial = { ...EMPTY_IRYS_SCORES, researchQuality: 8, accuracy: 10 };
    assert.equal(computeMeanScore(partial), 9);
  });
});
