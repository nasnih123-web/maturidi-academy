import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  ARABIC_JUZ_ORDINALS,
  TOTAL_MADANI_PAGES,
  formatMushafJuzTitle,
  formatMushafPageBadge,
  isOpeningIlluminatedPage,
  spreadBookPair,
} from '../quran-mushaf-decor';

describe('Uthmani Mushaf decoration & RTL spread pairing helpers', () => {
  it('provides all 30 traditional Arabic Juz ordinals', () => {
    assert.equal(ARABIC_JUZ_ORDINALS.length, 30);
    assert.equal(formatMushafJuzTitle(1), 'الْجُزْءُ الْأَوَّلُ');
    assert.equal(formatMushafJuzTitle(30), 'الْجُزْءُ الثَّلَاثُونَ');
    assert.equal(formatMushafJuzTitle(0), '');
    assert.equal(formatMushafJuzTitle(31), '');
    assert.equal(formatMushafJuzTitle(null), '');
  });

  it('formats Arabic-Indic page medallions and flags opening pages 1 and 2', () => {
    assert.equal(formatMushafPageBadge(1), '١');
    assert.equal(formatMushafPageBadge(2), '٢');
    assert.equal(formatMushafPageBadge(604), '٦٠٤');
    assert.equal(isOpeningIlluminatedPage(1), true);
    assert.equal(isOpeningIlluminatedPage(2), true);
    assert.equal(isOpeningIlluminatedPage(3), false);
  });

  it('snaps open two-page spreads onto natural Madani odd-even RTL book pairs', () => {
    assert.deepEqual(spreadBookPair(1), { rightPage: 1, leftPage: 2 });
    assert.deepEqual(spreadBookPair(2), { rightPage: 1, leftPage: 2 });
    assert.deepEqual(spreadBookPair(3), { rightPage: 3, leftPage: 4 });
    assert.deepEqual(spreadBookPair(4), { rightPage: 3, leftPage: 4 });
    assert.deepEqual(spreadBookPair(TOTAL_MADANI_PAGES), {
      rightPage: 603,
      leftPage: 604,
    });
    assert.deepEqual(spreadBookPair(605), { rightPage: 603, leftPage: 604 });
    assert.deepEqual(spreadBookPair(605, 605), { rightPage: 605, leftPage: null });
  });
});
