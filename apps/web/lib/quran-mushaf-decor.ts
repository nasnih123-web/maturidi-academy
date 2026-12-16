import { toArabicIndic } from './quran-print-lines';
import {
  ensureMushafFont,
  ensureMushafFontFor,
  qcfV4Provider,
} from './quran-mushaf-font';
import { loadV2Page, loadV2PageGlyphs } from './quran-mushaf-v2';
import { loadV4LayoutPage, loadV4PageGlyphs } from './quran-mushaf-v4';
import { loadDKPage, type DKMushafVariant } from './quran-mushaf-dk';

export const TOTAL_MADANI_PAGES = 604;

export const ARABIC_JUZ_ORDINALS: readonly string[] = [
  'الْجُزْءُ الْأَوَّلُ',
  'الْجُزْءُ الثَّانِي',
  'الْجُزْءُ الثَّالِثُ',
  'الْجُزْءُ الرَّابِعُ',
  'الْجُزْءُ الْخَامِسُ',
  'الْجُزْءُ السَّادِسُ',
  'الْجُزْءُ السَّابِعُ',
  'الْجُزْءُ الثَّامِنُ',
  'الْجُزْءُ التَّاسِعُ',
  'الْجُزْءُ الْعَاشِرُ',
  'الْجُزْءُ الْحَادِي عَشَرَ',
  'الْجُزْءُ الثَّانِي عَشَرَ',
  'الْجُزْءُ الثَّالِثَ عَشَرَ',
  'الْجُزْءُ الرَّابِعَ عَشَرَ',
  'الْجُزْءُ الْخَامِسَ عَشَرَ',
  'الْجُزْءُ السَّادِسَ عَشَرَ',
  'الْجُزْءُ السَّابِعَ عَشَرَ',
  'الْجُزْءُ الثَّامِنَ عَشَرَ',
  'الْجُزْءُ التَّاسِعَ عَشَرَ',
  'الْجُزْءُ الْعِشْرُونَ',
  'الْجُزْءُ الْحَادِي وَالْعِشْرُونَ',
  'الْجُزْءُ الثَّانِي وَالْعِشْرُونَ',
  'الْجُزْءُ الثَّالِثُ وَالْعِشْرُونَ',
  'الْجُزْءُ الرَّابِعُ وَالْعِشْرُونَ',
  'الْجُزْءُ الْخَامِسُ وَالْعِشْرُونَ',
  'الْجُزْءُ السَّادِسُ وَالْعِشْرُونَ',
  'الْجُزْءُ السَّابِعُ وَالْعِشْرُونَ',
  'الْجُزْءُ الثَّامِنُ وَالْعِشْرُونَ',
  'الْجُزْءُ التَّاسِعُ وَالْعِشْرُونَ',
  'الْجُزْءُ الثَّلَاثُونَ',
];

export function formatMushafJuzTitle(juz: number | null | undefined): string {
  if (!juz || juz < 1 || juz > ARABIC_JUZ_ORDINALS.length) return '';
  return ARABIC_JUZ_ORDINALS[juz - 1] ?? '';
}

export function formatMushafPageBadge(page: number): string {
  return toArabicIndic(Math.max(1, page));
}

/**
 * Pages 1 (Al-Fatiha) and 2 (opening of Al-Baqara) carry the paired
 * illuminated Sarlawh / Tazhib border in the printed Madani Mushaf.
 */
export function isOpeningIlluminatedPage(page: number): boolean {
  return page === 1 || page === 2;
}

/**
 * Snap an open two-page RTL book spread onto natural odd-even rectos
 * (page 1 right + page 2 left, page 3 right + page 4 left, etc.).
 */
export function spreadBookPair(
  page: number,
  totalPages = TOTAL_MADANI_PAGES,
): { rightPage: number; leftPage: number | null } {
  const clamped = Math.min(totalPages, Math.max(1, page));
  const rightPage = clamped % 2 === 1 ? clamped : clamped - 1;
  const leftPage = rightPage < totalPages ? rightPage + 1 : null;
  return { rightPage, leftPage };
}

/**
 * Warm up adjacent mushaf pages (layout JSON, glyph codes, and WOFF2 fonts)
 * so page-flips never flash placeholders or reflow fonts.
 */
export function preloadMushafNeighbors(
  page: number,
  mode: 'v2' | 'v4' | 'dk',
  opts?: { spread?: boolean; dkVariant?: DKMushafVariant; maxPage?: number },
): void {
  if (typeof window === 'undefined') return;
  const maxPage = opts?.maxPage ?? TOTAL_MADANI_PAGES;
  const offsets = opts?.spread ? [-2, -1, 1, 2, 3, 4] : [-2, -1, 1, 2];
  const targets = offsets
    .map((d) => page + d)
    .filter((p) => p >= 1 && p <= maxPage);

  for (const target of targets) {
    if (mode === 'v2') {
      void loadV2Page(target).catch(() => null);
      void loadV2PageGlyphs(target).catch(() => null);
      void ensureMushafFont(target, 3000).catch(() => false);
    } else if (mode === 'v4') {
      void loadV4LayoutPage(target).catch(() => null);
      void loadV4PageGlyphs(target).catch(() => null);
      void ensureMushafFontFor(qcfV4Provider, target, 3000).catch(() => false);
    } else {
      const variant = opts?.dkVariant ?? 'madani';
      void loadDKPage(variant, target).catch(() => null);
    }
  }
}
