'use client';

/**
 * QuranReader — client shell for the Quran reader (umum section).
 *
 * User-locked 2026-11-01: NO section tabs. The reader renders ONLY the
 * section selected via ?tab= (default umum); children still renders
 * its honest placeholder and nothing else. Hifz (Phase 3) renders the
 * real study screen (QuranHifzStudy), not a placeholder. Back navigation
 * is via the site Quran menu — no back link is invented here.
 *
 * Umum views (round 10, user-locked): سوره، آیه، جزء، حزب، صفحه.
 * Initial view is سوره. Views are deep-linkable (?view= + ?target=,
 * mirrored into the URL on change so refresh keeps the view) and are
 * chosen from the «فهرست قرآن» picker — the old mode-switcher pills
 * were removed in round 10, so the picker is the only on-page UI
 * path to a view (search deep links still land on ayah views).
 *
 * Juz / hizb / page views SPAN SURAH BOUNDARIES: the reader assembles
 * every spanned surah (entry surah from RSC props, the rest fetched
 * client-side) and filters by the range span from
 * lib/quran-boundaries.json (provider-derived, never hand-typed).
 * The page view renders EXACT Madani print lines from
 * lib/quran-mushaf-lines.json (QPC1 breaks, verified line-by-line
 * against the user's Bayan page-106 screenshot), falling back to
 * flowing text if the line data fails to load.
 *
 * All data arrives as props from the RSC page except range surahs
 * (client-fetched); all user-visible strings arrive via `labels`.
 * Playback state lives in useQuranPlayback; the player bar carries the
 * waveform INSIDE the progress bar (no separate waveform row).
 *
 * Round 4 (Bayan reader parity, shared by all sections' display):
 * display toolbar (OFL font stack, size, color theme, fullscreen,
 * auto-scroll) with per-device localStorage persistence over CRM
 * defaults; range-list filter/sort; local bookmarks + last-read
 * resume; player repeat (off / ayah / surah); translation/tafsir
 * edition selectors over the verified AlQuran Cloud catalogs.
 * Hifz study features and children-specific features are NOT here —
 * they are the next rounds.
 *
 * Round 5 (exact app-style reading view): a fullscreen reading view
 * (fixed overlay over the site's dark background; the page face stays
 * light like the apps) with an app-style top bar (page · surah ·
 * juz · hizb), the same exact 15-line QPC page, and a minimal bottom
 * bar (play, picker, mushaf, bookmarks, display, always-visible
 * exit); a bottom-sheet picker (surah/juz/hizb/page tabs + search +
 * row list) navigating via the existing ?view=&target= deep links;
 * a mushaf picker where ONLY Hafs is a real option and every other
 * row is disabled and labeled «به‌زودی»; and TRUE fullscreen (the
 * Fullscreen API, with a fixed-overlay fallback when the API is
 * unavailable or blocked — a page cannot hide browser chrome itself,
 * so the API is the web maximum). The phrase-chunk coloring in the
 * Hefz reference is a hifz-study feature and is NOT built here.
 *
 * Round 10 (reader index popup, user-locked 2026-11-03): the
 * reader-page search box is removed (the index page's live search is
 * the search path) and a «فهرست قرآن» button in its exact place
 * opens the picker; the picker content is a Bayan-style row list
 * (number + name + ayah count + Meccan/Medinan icon) instead of the
 * card grid; the mode-switcher pills and the main-view Bismillah
 * header are removed (the range-group Bismillah inside the reading
 * view is untouched, as is the strip logic, so ayah texts are
 * unchanged — for surahs 2–114 Bismillah simply no longer displays
 * on the reader page, per the user's explicit choice).
 */
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useQuranPlayback, type PlaybackStatus } from '@/lib/hooks/useQuranPlayback';
import type { Ayah, Reciter, SurahDetail, SurahSummary } from '@/lib/quran';
import {
  ayahBookmarkId,
  bookmarkHref,
  lastReadHref,
  loadBookmarks,
  loadLastRead,
  pageBookmarkId,
  saveBookmarks,
  saveLastRead,
  type Bookmark,
  type LastRead,
} from '@/lib/quran-bookmarks';
import {
  QURAN_STATE_SYNCED_EVENT,
  initQuranReadingSync,
} from '@/lib/quran-sync';
import {
  ARABIC_TAFSIRS,
  editionOptions,
  PERSIAN_TRANSLATIONS,
} from '@/lib/quran-editions';
import {
  DEFAULT_DISPLAY_PREFS,
  displayFontClass,
  displayThemeClass,
  loadDisplayPrefs,
  parseDisplayFont,
  parseDisplayFontSize,
  parseDisplayTheme,
  saveDisplayPrefs,
  type DisplayPrefs,
} from '@/lib/quran-display';
import { fawasilFor, type FawasilSchool } from '@/lib/quran-fawasil';
import {
  isSajda,
  parseMadhhabId,
  sajdaRuling,
  stripBismillahFromFirst,
  toDisplayAyahs,
  wordIndexForCard,
  type MadhhabId,
} from '@/lib/quran-madhhab';
import { reciterDisplayName } from '@/lib/quran-reciters';
import {
  filterRangeAyahs,
  hizbPages,
  inRangeSpan,
  juzPages,
  rangeContaining,
  rangeSpan,
  RANGE_COUNTS,
  type QuranBoundaries,
  type QuranViewMode,
  type RangeKind,
  type RangeSpan,
} from '@/lib/quran-view-modes';
import { loadBoundaries } from '@/lib/quran-boundaries-loader';
import { loadMushafLines, type MushafExactLine } from '@/lib/quran-mushaf-lines';
import { fetchSurahClient } from '@/lib/quran-range-client';
import {
  DEFAULT_SVG_MUSHAF,
  parseSvgMushafKey,
  type SvgMushafKey,
} from '@/lib/quran-svg-page';
import { editionAyahText } from '@/lib/quran-text-edition';
import { normalizeQuranText, toLatinDigits } from '@/lib/quran-search';
import type { QuranSettings } from '@/lib/settings';
import { AyahCard, type AyahCardLabels } from './AyahCard';
import { QuranHifzStudy, type HifzLabels } from './QuranHifzStudy';
import { QuranChildren } from './QuranChildren';
import type { ChildrenView } from './QuranChildrenDashboard';
import type { ChildrenLabels } from '@/lib/quran-children';
import { AyahNotes, type AyahNotesLabels } from './AyahNotes';
import { QuranWaveform } from './QuranWaveform';
import {
  QuranMushafPage,
  toArabicIndicDigits,
  type MushafSurahGroup,
} from './QuranMushafPage';
import {
  PageFlip,
  FLIP_DRAG_COMMIT,
  FLIP_DRAG_MAX,
  FLIP_DRAG_START_PX,
  FLIP_DURATION_MS,
  flipDirectionForDelta,
  prefersReducedMotion,
  type PageFlipDirection,
} from './PageFlip';
import { QuranMushafPicker, type MushafPickerLabels } from './QuranMushafPicker';
import {
  QuranPickerSheet,
  QuranSheetShell,
  type PickerSheetLabels,
} from './QuranPickerSheet';
import type { QuranSearchLabels } from './QuranSearchBox';

/**
 * Reader rebuild (2026-11-08) — component-level layout overrides,
 * rendered as a <style> element by the umum reader root.
 * globals.css is owned by the mushaf agent and is NOT touched; these
 * rules live here so the reader chrome can change without it. Every
 * rule is scoped under .quran-reader--rebuild (the umum reader root)
 * or body.quran-chrome-hidden / body.quran-reader-paper (body classes
 * the reader effect sets while mounted, removed on unmount).
 *
 * What it does: hides the site chrome (adhan strip + atmosphere, on
 * top of the existing quran-chrome-hidden header/footer rule),
 * removes the page-wrap padding, gives printed-page views a light
 * paper environment, widens the mushaf column (mobile ~93% of the
 * viewport, desktop 760px standard instead of 600px), strips the
 * floating-card border/shadow off .mushaf-page, hides the duplicated
 * in-page meta line (the top-bar chip carries it), compresses the
 * range nav, and turns the settings toolbars into a bottom sheet on
 * ALL widths (desktop included).
 */
const READER_REBUILD_CSS = `
body.quran-chrome-hidden .adhan-strip-bar,
body.quran-chrome-hidden .site-atmosphere { display: none; }
body.quran-chrome-hidden .page-wrap { padding-top: 0; padding-bottom: 0; }
body.quran-reader-paper { background: #f6f1e3; }
body.quran-reader-paper main#main-content { background: #f6f1e3; }
.quran-reader--rebuild.quran-reader--paper { background: #f6f1e3; color: #2b2118; }
/* Compact sticky top bar (paper) + info chip. */
.quran-reader--rebuild .quran-reader-topbar { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0.75rem; margin-bottom: 0.25rem; background: rgba(247, 241, 221, 0.97); border-bottom: 1px solid rgba(138, 109, 27, 0.35); color: #2b2118; }
.quran-reader--rebuild .quran-reader-topbar-chip { flex: 1; min-width: 0; text-align: center; }
.quran-reader--rebuild .quran-reader-topbar-chip-title { display: block; font-weight: 800; font-size: 1.05rem; line-height: 1.4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.quran-reader--rebuild .quran-reader-topbar-chip-meta { display: block; font-size: 0.78rem; line-height: 1.4; color: #6f6151; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.quran-reader--rebuild .quran-reader-topbar-btn { flex: none; display: inline-flex; align-items: center; gap: 0.35rem; min-height: 2.5rem; padding: 0.4rem 0.7rem; border-radius: 999px; border: 1px solid rgba(138, 109, 27, 0.5); background: transparent; color: #6b5518; font-size: 0.85rem; cursor: pointer; white-space: nowrap; }
.quran-reader--rebuild .quran-reader-topbar-btn:hover { background: rgba(138, 109, 27, 0.12); }
.quran-reader--rebuild .quran-reader-topbar-steps { flex: none; display: flex; gap: 0.25rem; }
.quran-reader--rebuild .quran-reader-topbar-steps a { display: inline-flex; align-items: center; justify-content: center; min-width: 2rem; min-height: 2.5rem; padding: 0.4rem 0.5rem; border-radius: 999px; border: 1px solid rgba(138, 109, 27, 0.5); color: #6b5518; text-decoration: none; font-size: 1rem; line-height: 1; }
.quran-reader--rebuild .quran-reader-topbar-steps a:hover { background: rgba(138, 109, 27, 0.12); }
@media (max-width: 480px) {
  .quran-reader--rebuild .quran-reader-topbar-btn-text { display: none; }
  .quran-reader--rebuild .quran-reader-topbar-btn { padding: 0.4rem 0.6rem; }
}
/* Settings open button lives in the top bar now: reset the old
   full-width mobile rule (this 2-class selector beats it). */
.quran-reader--rebuild .quran-settings-open-btn { display: inline-flex; align-items: center; gap: 0.35rem; width: auto; min-height: 2.5rem; margin-bottom: 0; padding: 0.4rem 0.7rem; border-radius: 999px; border: 1px solid rgba(138, 109, 27, 0.5); background: transparent; color: #6b5518; font-size: 0.85rem; cursor: pointer; white-space: nowrap; }
.quran-reader--rebuild .quran-settings-open-btn:hover { background: rgba(138, 109, 27, 0.12); }
/* Settings toolbars: bottom sheet on ALL widths (was display:contents
   on desktop, i.e. three always-visible rows above the mushaf). */
.quran-reader--rebuild .quran-mobile-settings { display: none; }
.quran-reader--rebuild .quran-mobile-settings-open { display: block; position: fixed; inset-inline: 0; bottom: 0; z-index: 360; max-height: 86dvh; overflow-y: auto; margin-inline: auto; max-width: 720px; padding: 1rem 1rem calc(1.5rem + env(safe-area-inset-bottom)); border-radius: 1.25rem 1.25rem 0 0; border: 1px solid rgba(212, 175, 55, 0.4); border-bottom: 0; background: #07231c; box-shadow: 0 -8px 32px rgba(0, 0, 0, 0.5); }
.quran-reader--rebuild .quran-settings-backdrop { display: block; position: fixed; inset: 0; z-index: 355; border: 0; background: rgba(2, 8, 6, 0.7); cursor: pointer; }
.quran-reader--rebuild .quran-mobile-settings-open .quran-settings-close-btn { display: block; width: 100%; min-height: 2.75rem; margin-bottom: 0.8rem; border-radius: 999px; border: 1px solid rgba(212, 175, 55, 0.4); background: transparent; color: #e5c07b; font-size: 0.9rem; cursor: pointer; }
.quran-reader--rebuild .quran-mobile-settings-open .quran-settings-group-title { display: block; margin: 1rem 0 0.5rem; font-size: 0.85rem; font-weight: 700; color: #e5c07b; }
/* Mushaf column: generous, not a small floating card. The V2 width
   cycle (narrow/standard/wide) keeps working — only its caps move.
   NOTE: the width rules use 3 classes on purpose — the element also
   carries .mushaf-page (same specificity, later in this block), so a
   2-class width rule would lose to the page cap (measured 2026-11-08:
   frame 825px instead of 760px). Standard is 740px (not 760px): at
   760px a plain 15-line page ends ~42px under the fixed player on a
   900px desktop viewport; at 740px it clears it (measured). 3.2cqw
   default + 0.8–1.6 zoom are untouched (globals.css). */
.quran-reader--rebuild .mushaf-page.mushaf-v2--w-narrow { max-width: min(94vw, 560px); }
.quran-reader--rebuild .mushaf-page.mushaf-v2--w-standard { max-width: min(96vw, 740px); }
.quran-reader--rebuild .mushaf-page.mushaf-v2--w-wide { max-width: min(98vw, 880px); }
.quran-reader--rebuild .mushaf-page { max-width: min(97vw, 920px); margin-bottom: 0.5rem; padding: 0.6rem 1.1rem 1.2rem; border: 0; border-radius: 0; background: transparent; box-shadow: none; }
@media (max-width: 768px) {
  .quran-reader--rebuild .mushaf-page { padding: 0.5rem 0.4rem 0.75rem; }
}
/* The in-page meta line above the frame duplicates the top-bar chip:
   hide it (the foot line with the page number stays). */
.quran-reader--rebuild .mushaf-page-meta:not(.mushaf-page-foot) { display: none; }
.quran-reader--rebuild .mushaf-v2-nav { margin-top: 0.5rem; }
/* Range nav above the mushaf: one compact row, not two tall ones. */
.quran-reader--rebuild .quran-mode-nav { flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.25rem; }
.quran-reader--rebuild .quran-mode-nav button { padding: 0.35rem 0.6rem; font-size: 0.85rem; }
.quran-reader--rebuild .quran-mode-nav .quran-range-nav-steps { display: flex; gap: 0.4rem; }
/* The range nav moved below the mushaf, onto the paper background —
   but its buttons still carry the dark-theme text color (nearly
   invisible on paper). Recolor them for paper views only; the dark
   list views keep the original colors. */
.quran-reader--rebuild.quran-reader--paper .quran-mode-nav { color: #2b2118; }
.quran-reader--rebuild.quran-reader--paper .quran-mode-nav button { color: #6b5518; border-color: rgba(138, 109, 27, 0.5); background: transparent; }
.quran-reader--rebuild.quran-reader--paper .quran-mode-nav .quran-bookmark-btn { color: #8a6d1b; border-color: rgba(138, 109, 27, 0.5); }
/* Fawasil footnote (kept, moved below the content): readable on
   both the dark list background and the paper background. */
.quran-reader--rebuild .quran-reader-fawasil { text-align: center; font-size: 0.75rem; color: hsl(var(--text-muted)); margin: 0.25rem 0 1rem; }
.quran-reader--rebuild.quran-reader--paper .quran-reader-fawasil { color: #6f6151; }
/* Hide-text eye button, active state (mini player). */
.quran-reader--rebuild .quran-mini-btn[aria-pressed="true"] { background: rgba(138, 109, 27, 0.25); }
`;

export interface QuranReaderLabels extends AyahCardLabels, AyahNotesLabels {
  surahOf: string;
  reciterLabel: string;
  playSurah: string;
  pause: string;
  resume: string;
  stop: string;
  prevSurah: string;
  nextSurah: string;
  audioUnavailable: string;
  audioFailed: string;
  ayahLink: string;
  showTranslation: string;
  showTafsir: string;
  bismillah: string;
  hifzPlaceholder: string;
  childrenPlaceholder: string;
  /** Phase 3 hifz study labels (built in the RSC page from messages). */
  hifz: HifzLabels;
  /** Phase 4 children section labels (built in the RSC page from messages). */
  children: ChildrenLabels;
  madhhabLabel: string;
  madhhabHanafi: string;
  madhhabShafii: string;
  madhhabMaliki: string;
  madhhabHanbali: string;
  sajdaWajib: string;
  sajdaSunnah: string;
  /** Template with %school% and %count% tokens (plain replace, not ICU). */
  fawasilCount: string;
  /** Template with %school%; shown only when the mapped school has no data. */
  fawasilFallback: string;
  schoolKufi: string;
  schoolBasri: string;
  schoolMadani1: string;
  schoolMadani2: string;
  schoolMakki: string;
  schoolShami: string;
  schoolHimsi: string;
  prevAyah: string;
  nextAyah: string;
  speedLabel: string;
  volumeLabel: string;
  /** Picker tab labels (also the view names; order: surah, ayah, juz, hizb, page). */
  modeLabel: string;
  modeSurah: string;
  modeAyah: string;
  modeJuz: string;
  modeHizb: string;
  modePage: string;
  prevPage: string;
  nextPage: string;
  prevJuz: string;
  nextJuz: string;
  prevHizb: string;
  nextHizb: string;
  /** Templates with %n% (page / juz / hizb number). */
  pageCurrent: string;
  juzCurrent: string;
  hizbCurrent: string;
  /** Template with %s% (surah name) for the mushaf page header. */
  mushafHeaderSurah: string;
  /** Template with %current% and %total%. */
  ayahOf: string;
  /** Template with %current% and %total% (page within the open juz). */
  juzPageOf: string;
  surahTotalLabel: string;
  /** Total label for range views (the range's audio, not one surah). */
  rangeTotalLabel: string;
  waveformLabel: string;
  juzListTitle: string;
  hizbListTitle: string;
  pageListTitle: string;
  backToList: string;
  pageJumpLabel: string;
  pageJumpButton: string;
  /** Template with %max% (604). */
  pageJumpOutOfRange: string;
  rangeLoading: string;
  rangeFailed: string;
  /** Script/typeface switch (typeface only — see the note label). */
  scriptLabel: string;
  scriptUthmani: string;
  scriptIndopak: string;
  /** Plain note: the switch changes the typeface, not the text. */
  scriptTypefaceNote: string;
  /* ---- Round 4: display toolbar ---- */
  displayFontLabel: string;
  fontSystem: string;
  fontAmiri: string;
  fontScheherazade: string;
  fontSizeLabel: string;
  displayThemeLabel: string;
  themeDark: string;
  themeSepia: string;
  themeLight: string;
  themeGreen: string;
  fullscreenLabel: string;
  exitFullscreenLabel: string;
  autoScrollLabel: string;
  autoScrollSpeedLabel: string;
  /* ---- Round 4: player repeat ---- */
  repeatLabel: string;
  repeatOff: string;
  repeatAyah: string;
  repeatSurah: string;
  /* ---- Round 4: edition selectors ---- */
  translationEditionLabel: string;
  tafsirEditionLabel: string;
  /* ---- Round 4: bookmarks + history ---- */
  bookmarksLabel: string;
  bookmarksTitle: string;
  bookmarkAyah: string;
  bookmarkPage: string;
  bookmarkRemove: string;
  bookmarksEmpty: string;
  bookmarkFavorite: string;
  bookmarkUnfavorite: string;
  bookmarkRemoveBtn: string;
  resumeReading: string;
  lastReadLabel: string;
  /* ---- Round 4: range-list filter/sort ---- */
  listFilterLabel: string;
  listFilterPlaceholder: string;
  listSortLabel: string;
  listSortAsc: string;
  listSortDesc: string;
  /* ---- Round 5: reading view + picker + mushaf ---- */
  readingLabel: string;
  /** Step 6: two-page spread toggle + side-panel + keyboard hint. */
  readingSpread: string;
  readingPanel: string;
  readingKeysHint: string;
  exitReadingLabel: string;
  pickerLabel: string;
  pickerTitle: string;
  pickerSearchLabel: string;
  pickerSearchPlaceholder: string;
  pickerCloseLabel: string;
  /** Round 10 picker row labels: ayah-count word + revelation words. */
  ayahsCountLabel: string;
  meccanLabel: string;
  medinanLabel: string;
  mushafLabel: string;
  mushafTitle: string;
  mushafHafs: string;
  mushafWarsh: string;
  mushafQalun: string;
  mushafHafsMargins: string;
  mushafWarshMargins: string;
  mushafQalunMargins: string;
  mushafMadina: string;
  /** Step 1b: the Digital Khatt (Madina 1421) picker row label. */
  mushafDigitalKhatt: string;
  /** Step 2: the Digital Khatt IndoPak picker row label. */
  mushafDigitalKhattIndoPak: string;
  /** Step 2: the QPC V4 (1441) picker row label. */
  mushafQpcV4: string;
  mushafTajweed: string;
  mushafCurrent: string;
  mushafSoon: string;
  mushafNote: string;
  readingSettingsLabel: string;
  /** Template with %current% and %total% (reading page nav). */
  readingPageOf: string;
  /* ---- Round 6: real printed SVG pages ---- */
  /** Plain note shown only when the SVG page failed (text fallback). */
  svgFallbackNote: string;
  /** Note shown only when a NON-Hafs SVG page failed (no text exists). */
  svgUnavailableNote: string;
  /** Honesty note under a non-Hafs tap panel (edition text, no Hafs add-ons). */
  svgRefPanelNote: string;
  /** Note for the ayah view under a non-Hafs key (page needs the ayah map). */
  svgNonHafsAyahNote: string;
  /** Label for the edition's own ayah text in a non-Hafs tap panel. */
  svgEditionTextLabel: string;
  mushafDouri: string;
  mushafShubah: string;
  /* ---- Round 7: mobile settings sheet + mini player ---- */
  /** Title of the mobile settings bottom sheet. */
  settingsSheetTitle: string;
  /** Close button label for the mobile settings sheet. */
  settingsSheetClose: string;
  /** Group headings inside the mobile settings sheet. */
  settingsGroupAudio: string;
  settingsGroupDisplay: string;
  settingsGroupEditions: string;
  /** Visible playback status (never a silent failure again). */
  playerStatusIdle: string;
  playerStatusLoading: string;
  playerStatusPlaying: string;
  playerStatusPaused: string;
  playerStatusEnded: string;
  playerStatusError: string;
  /** Expand/collapse labels for the mobile full-player sheet. */
  playerExpandLabel: string;
  playerCollapseLabel: string;
  /* ---- Reader rebuild (2026-11-08): hide-text (hifz) eye toggle ----
     Optional: Persian defaults live in the component, so the RSC
     page needs no message-file change. */
  /** Eye button: hide the mushaf text. */
  hideTextLabel?: string;
  /** Eye button: show the mushaf text again. */
  showTextLabel?: string;
}

export type QuranSheetKind = 'picker' | 'mushaf' | 'settings' | 'bookmarks';

type QuranSection = 'general' | 'hifz' | 'children';
type ScriptId = 'uthmani' | 'indopak';

/** "m:ss" or "h:mm:ss" — never NaN, never negative. */
function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
    : `${m}:${String(r).padStart(2, '0')}`;
}

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

/**
 * Hifz identity (2026-11-08): the displayed حزب is the 60-scale
 * hizb Tarteel shows. The stored data (boundaries + V2 pages) is
 * the 120-scale half-hizb the reader has always used (Bayan's
 * convention: the page-106 header reads حزب ۲۲), so the conversion
 * is display-only: ceil(n / 2) — 24→12, 59→30, 117→59. The hizb
 * RANGE view (its 120 targets, picker, hizbPages) is untouched:
 * that number is the range identity, not a page position.
 */
function toDisplayHizb(hizb120: number | null): number | null {
  return hizb120 === null ? null : Math.ceil(hizb120 / 2);
}

const STATUS_KEY: Record<PlaybackStatus, 'idle' | 'loading' | 'playing' | 'paused' | 'ended' | 'error'> = {
  idle: 'idle',
  loading: 'loading',
  playing: 'playing',
  paused: 'paused',
  ended: 'ended',
  error: 'error',
};

interface RangeSurahData {
  surah: SurahDetail;
  ayahs: Ayah[];
}

/**
 * Display groups for a span (page / juz / ayah-page): per-surah
 * madhhab mapping, Bismillah header only when the surah actually
 * STARTS inside the span, and the embedded Bismillah prefix stripped
 * exactly when the header shows — the same single-condition rule as
 * the surah view. Shared by the range groups, the juz page groups,
 * and the ayah page groups so all three stay consistent.
 */
function buildMushafGroups(
  forSpan: RangeSpan,
  surahs: RangeSurahData[],
  madhhab: MadhhabId,
): MushafSurahGroup[] {
  const groups: MushafSurahGroup[] = [];
  for (const { surah: s, ayahs: sa } of surahs) {
    const disp = toDisplayAyahs(s.number, sa, madhhab);
    const startsHere = inRangeSpan(s.number, 1, forSpan);
    const header =
      startsHere && s.number !== 9 && (s.number !== 1 || disp.bismillahAsHeader);
    const stripped = stripBismillahFromFirst(disp.ayahs, header);
    const items = stripped.filter((d) => inRangeSpan(s.number, d.standardNumber, forSpan));
    if (items.length === 0) continue;
    groups.push({
      surahNumber: s.number,
      surahNameAr: s.nameAr,
      surahStartsHere: startsHere,
      bismillahHeader: header,
      items,
    });
  }
  return groups;
}

/** One flattened play entry: the ayah plus the surah it belongs to. */
type PlayAyah = Ayah & { surahNumber: number };

function parseViewParam(v: string | null): QuranViewMode {
  return v === 'ayah' || v === 'juz' || v === 'hizb' || v === 'page' ? v : 'surah';
}

// 3D page turn (user 2026-11-22, confirmed) — the flip state machine
// for one reader surface: the inline page views (displayPage) or the
// reading overlay (readingPage). Same pattern as the hifz study page:
// the flip is driven by the page identity, so every trigger (prev/next
// buttons, keyboard, drag, ayah focus crossing a page boundary) turns
// the same way — but only ADJACENT pages flip, and only within the
// same view; a jump to a far page, or a view change, swaps instantly.
// The outgoing page is a frozen snapshot of its display props; the
// incoming page is the live render. Reduced motion: no flip at all.
// The drag lifts the leaf to reveal blank paper (the next page's
// groups are not built until the turn commits); the button flip
// reveals the live new page as it turns.
type ReaderFlipSnap = {
  page: number;
  view: string;
  groups: MushafSurahGroup[];
  exactLines: MushafExactLine[] | null;
  juz: number | null;
  hizb: number | null;
  headerSurah: string;
  highlightKey: string | null;
  playingKey: string | null;
  pageRenderer: 'standard' | 'digital-khatt' | 'digital-khatt-indopak' | 'qpc-v4';
  hideText: boolean;
  hideMeta: boolean;
  facing?: Omit<ReaderFlipSnap, 'facing'> | null;
};

type ReaderFlip = {
  id: number;
  from: ReaderFlipSnap;
  // undefined = the live current page (button flip); null = blank
  // paper (drag, neighbour not built yet).
  toSnap: ReaderFlipSnap | null | undefined;
  direction: PageFlipDirection;
  progress: number;
  animated: boolean;
};

type ReaderFlipHandlers = {
  onPointerDown: (e: React.PointerEvent) => void;
  onPointerMove: (e: React.PointerEvent) => void;
  onPointerUp: (e: React.PointerEvent) => void;
  onPointerCancel: () => void;
};

function useReaderPageFlip(opts: {
  page: number | null;
  step?: number;
  view: string;
  enabled: boolean;
  snapshot: ReaderFlipSnap | null;
  onCommit: (delta: 1 | -1) => void;
  canTurn: (delta: 1 | -1) => boolean;
}): {
  flip: ReaderFlip | null;
  handlers: ReaderFlipHandlers;
  onTransitionEnd: () => void;
} {
  const step = opts.step ?? 1;
  const [flip, setFlip] = useState<ReaderFlip | null>(null);
  const flipRef = useRef<ReaderFlip | null>(null);
  const flipIdRef = useRef(0);
  const flipTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flipSnapRef = useRef<ReaderFlipSnap | null>(null);
  const flipSuppressRef = useRef<number | null>(null);
  const flipPendingCommitRef = useRef<0 | 1 | -1>(0);
  const dragRef = useRef<null | {
    pointerId: number;
    startX: number;
    startY: number;
    startT: number;
    active: boolean;
    direction: PageFlipDirection | null;
    progress: number;
    width: number;
  }>(null);
  // Latest callbacks + page, for the stable finish/commit paths.
  const commitRef = useRef(opts.onCommit);
  const canTurnRef = useRef(opts.canTurn);
  const pageRef = useRef(opts.page);
  const stepRef = useRef(step);
  useEffect(() => {
    flipRef.current = flip;
  }, [flip]);
  useEffect(() => {
    commitRef.current = opts.onCommit;
    canTurnRef.current = opts.canTurn;
    pageRef.current = opts.page;
    stepRef.current = step;
  });

  const finishFlip = useCallback((id: number) => {
    const f = flipRef.current;
    if (!f || f.id !== id) return;
    if (flipTimeoutRef.current !== null) {
      clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = null;
    }
    const pending = flipPendingCommitRef.current;
    flipPendingCommitRef.current = 0;
    setFlip(null);
    if (pending !== 0) {
      flipSuppressRef.current = (pageRef.current ?? 0) + pending * stepRef.current;
      commitRef.current(pending);
    }
  }, []);
  const scheduleFlipFinish = useCallback(
    (id: number) => {
      if (flipTimeoutRef.current !== null) clearTimeout(flipTimeoutRef.current);
      flipTimeoutRef.current = setTimeout(() => finishFlip(id), FLIP_DURATION_MS + 140);
    },
    [finishFlip],
  );

  // Button flip: when the page identity moves by one step, turn the leaf
  // from the frozen previous page (or spread) to the live new one.
  useEffect(() => {
    if (!opts.enabled || opts.page === null) return;
    const prev = flipSnapRef.current;
    if (!prev || prev.page === opts.page || prev.view !== opts.view) return;
    const delta = opts.page - prev.page;
    if (Math.abs(delta) !== step || prefersReducedMotion()) return;
    if (flipSuppressRef.current === opts.page) {
      flipSuppressRef.current = null;
      return;
    }
    const id = ++flipIdRef.current;
    setFlip({
      id,
      from: prev,
      toSnap: undefined,
      direction: flipDirectionForDelta(delta > 0 ? 1 : -1),
      progress: 0,
      animated: true,
    });
    // Two frames so the leaf first paints at 0, then transitions to 1.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setFlip((f) => (f && f.id === id ? { ...f, progress: 1 } : f));
        scheduleFlipFinish(id);
      }),
    );
  }, [opts.page, opts.view, opts.enabled, step, scheduleFlipFinish]);

  // Keep the frozen snapshot of the page on screen. Declared after
  // the trigger effect so it reads the old snapshot first (effects
  // run in declaration order per commit).
  useEffect(() => {
    if (opts.snapshot) flipSnapRef.current = opts.snapshot;
  }, [opts.snapshot]);

  // Leaving the surface clears any flip.
  useEffect(() => {
    if (!opts.enabled) {
      setFlip(null);
      flipPendingCommitRef.current = 0;
      dragRef.current = null;
    }
  }, [opts.enabled]);

  // Drag to turn the page: a horizontal drag lifts the leaf with the
  // finger — left = next page, right = previous page (RTL mushaf
  // order). Past 30% (or a fast flick) the leaf flies the rest of the
  // way and the page changes; otherwise it springs back. A tap never
  // starts a drag (10px start threshold), and pointer capture is set
  // only once the drag activates, so a tap's click still reaches the
  // ayah underneath.
  const onFlipPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (!opts.enabled || flipRef.current !== null || opts.page === null) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startT: Date.now(),
        active: false,
        direction: null,
        progress: 0,
        width: 1,
      };
    },
    [opts.enabled, opts.page],
  );
  const onFlipPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const d = dragRef.current;
      if (!d || d.pointerId !== e.pointerId || !opts.enabled) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.active) {
        if (Math.abs(dx) < FLIP_DRAG_START_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        const delta: 1 | -1 = dx < 0 ? 1 : -1;
        if (!canTurnRef.current(delta)) return;
        const snap = flipSnapRef.current;
        if (!snap || snap.page !== opts.page || snap.view !== opts.view) return;
        const direction = flipDirectionForDelta(delta);
        d.active = true;
        d.direction = direction;
        d.width = e.currentTarget.clientWidth || 1;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        const id = ++flipIdRef.current;
        setFlip({ id, from: snap, toSnap: null, direction, progress: 0, animated: false });
        return;
      }
      if (d.direction === null) return;
      const progress = Math.min(Math.abs(dx) / (d.width || 1), FLIP_DRAG_MAX);
      d.progress = progress;
      setFlip((f) => (f ? { ...f, progress } : f));
    },
    [opts.enabled, opts.page, opts.view],
  );
  const onFlipPointerUp = useCallback(
    (e: React.PointerEvent) => {
      const d = dragRef.current;
      dragRef.current = null;
      if (!d || d.pointerId !== e.pointerId || !d.active || d.direction === null) return;
      const f = flipRef.current;
      if (!f) return;
      const dt = Math.max(1, Date.now() - d.startT);
      const velocity = Math.abs(e.clientX - d.startX) / dt;
      const commit = d.progress >= FLIP_DRAG_COMMIT || velocity > 0.5;
      const id = f.id;
      if (commit) {
        flipPendingCommitRef.current = d.direction === 'rtl' ? 1 : -1;
        setFlip((cur) => (cur && cur.id === id ? { ...cur, progress: 1, animated: true } : cur));
      } else {
        setFlip((cur) => (cur && cur.id === id ? { ...cur, progress: 0, animated: true } : cur));
      }
      scheduleFlipFinish(id);
    },
    [scheduleFlipFinish],
  );
  const onFlipPointerCancel = useCallback(() => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d || !d.active) return;
    const f = flipRef.current;
    if (!f) return;
    // The browser took over (vertical scroll): spring the leaf back, no page change.
    const id = f.id;
    setFlip((cur) => (cur && cur.id === id ? { ...cur, progress: 0, animated: true } : cur));
    scheduleFlipFinish(id);
  }, [scheduleFlipFinish]);
  const onTransitionEnd = useCallback(() => {
    const f = flipRef.current;
    if (f) finishFlip(f.id);
  }, [finishFlip]);

  return {
    flip,
    handlers: {
      onPointerDown: onFlipPointerDown,
      onPointerMove: onFlipPointerMove,
      onPointerUp: onFlipPointerUp,
      onPointerCancel: onFlipPointerCancel,
    },
    onTransitionEnd,
  };
}

// The flip zone around one printed page: the live page is the child;
// while a flip is active it becomes the scene's incoming layer under
// the turning leaf. Reader paper (#f7f1dd), scene hugging the card.
function ReaderPageFlipZone(props: {
  flip: ReaderFlip | null;
  renderFrom: (snap: ReaderFlipSnap) => ReactNode;
  onTransitionEnd: () => void;
  handlers: ReaderFlipHandlers;
  sceneClassName?: string;
  children: ReactNode;
}) {
  const { flip, renderFrom, onTransitionEnd, handlers, sceneClassName = 'page-flip-scene--fit', children } = props;
  return (
    <div className="page-flip-wrap" {...handlers}>
      {flip ? (
        <PageFlip
          from={renderFrom(flip.from)}
          to={
            flip.toSnap === undefined
              ? children
              : flip.toSnap === null
                ? null
                : renderFrom(flip.toSnap)
          }
          direction={flip.direction}
          progress={flip.progress}
          animated={flip.animated}
          onTransitionEnd={onTransitionEnd}
          paper="#faf4e4"
          className={sceneClassName}
        />
      ) : (
        children
      )}
    </div>
  );
}

export function QuranReader({
  locale,
  surah,
  ayahs,
  reciters,
  settings,
  initialAyah,
  initialTab,
  initialChildrenView,
  initialView,
  initialTarget,
  initialMushaf,
  surahList,
  labels,
  searchLabels,
  translationEditions,
  tafsirEditions,
  fontSizeDefault,
}: {
  locale: string;
  surah: SurahDetail;
  ayahs: Ayah[];
  reciters: Reciter[];
  settings: QuranSettings;
  /** Deep-link: highlight + scroll to this ayah number (1-based). */
  initialAyah: number | null;
  /** Section from ?tab= — the reader renders ONLY this section. */
  initialTab?: QuranSection;
  /** Children section's initial view from ?cview= (home/list/study/quiz). */
  initialChildrenView?: ChildrenView;
  /** Deep-link view from ?view= (validated server-side). */
  initialView?: QuranViewMode;
  /** Deep-link range target from ?target= (null = list state). */
  initialTarget?: number | null;
  /** Deep-link mushaf from ?mushaf= (validated server-side). */
  initialMushaf?: SvgMushafKey;
  /** Full surah list for search name matching. */
  surahList: SurahSummary[];
  labels: QuranReaderLabels;
  searchLabels: QuranSearchLabels;
  /** Full CRM-enabled translation list (selector options, CRM order). */
  translationEditions?: string[];
  /** Full CRM-enabled tafsir list (selector options, CRM order). */
  tafsirEditions?: string[];
  /** CRM quran.font_size (providers) — display size default. */
  fontSizeDefault?: number;
}) {
  const section: QuranSection = initialTab ?? 'general';

  // Hifz identity (2026-11-08): hide the site chrome while the
  // study screen is mounted, exactly like the umum reader does
  // (QuranUmumReader's effect below). The hifz branch returns
  // before QuranUmumReader, so this lives here, in the shared
  // shell. The <style> with the same component-level rules is
  // rendered in the hifz branch (adhan strip + atmosphere).
  // The children section is a standalone screen like hifz, so it
  // hides the chrome the same way.
  useEffect(() => {
    if (section !== 'hifz' && section !== 'children') return;
    document.body.classList.add('quran-chrome-hidden');
    return () => {
      document.body.classList.remove('quran-chrome-hidden');
    };
  }, [section]);

  // Non-umum sections render ONLY their own content — no header,
  // no toolbar, no player, no modes, no other section's content.
  // Hifz (Phase 3) is the real study screen; children (Phase 4)
  // is the real children section (dashboard / list / study / quiz).
  if (section === 'hifz') {
    // The study's first page must not depend on a client fetch: the
    // server already loaded this surah's ayah texts for the reader.
    const initialTexts: Record<number, string> = {};
    // Translation mode (Tarteel sheet, 2026-11-08): the same
    // server-loaded ayahs already carry the default edition's
    // translation (settings.defaultTranslation) — thread it through
    // so translation mode needs no fetch for the first edition.
    const initialTranslations: Record<number, string> = {};
    for (const a of ayahs) {
      initialTexts[a.number] = a.text;
      if (a.translation) initialTranslations[a.number] = a.translation;
    }
    return (
      <div className="quran-reader">
        {/* Hifz identity (2026-11-08): standalone Reader
            environment — the same component-level chrome-hiding
            rules the umum reader renders (body.quran-chrome-hidden
            hides the adhan strip + atmosphere on top of the
            header/footer rule in globals.css). */}
        <style>{READER_REBUILD_CSS}</style>
        <QuranHifzStudy
          locale={locale}
          surahList={surahList}
          initialSurah={surah.number}
          initialAyah={initialAyah}
          initialMushaf={initialMushaf ?? 'hafs/kfqc'}
          initialTexts={initialTexts}
          // Hifz identity (2026-11-08): a ?view=page&target=N deep
          // link starts the study on page N, not on the surah's
          // first page. Other views carry no page target.
          initialPageTarget={initialView === 'page' ? (initialTarget ?? null) : null}
          labels={labels.hifz}
          searchLabels={searchLabels}
          initialTranslations={initialTranslations}
          translationEditions={translationEditions}
          defaultTranslation={settings.defaultTranslation}
          reciterPhotos={Object.fromEntries(
            reciters.map((r) => [r.id, r.photoUrl ?? null]),
          )}
        />
      </div>
    );
  }
  if (section === 'children') {
    // The study's first page must not depend on a client fetch: the
    // server already loaded this surah's ayah texts (and per-ayah
    // audio URLs, the interpolated-mode fallback) for the reader.
    const initialTexts: Record<number, string> = {};
    const ayahAudioUrls: Record<number, string | null> = {};
    for (const a of ayahs) {
      initialTexts[a.number] = a.text;
      ayahAudioUrls[a.number] = a.audioUrl;
    }
    return (
      <div className="quran-reader">
        <QuranChildren
          locale={locale}
          surahNumber={surah.number}
          surahNameAr={surah.nameAr}
          ayahCount={surah.ayahCount}
          initialAyah={initialAyah}
          initialView={initialChildrenView ?? 'home'}
          initialTexts={initialTexts}
          ayahAudioUrls={ayahAudioUrls}
          surahList={surahList}
          labels={labels.children}
          reciterPhotos={Object.fromEntries(
            reciters.map((r) => [r.id, r.photoUrl ?? null]),
          )}
          bismillah={labels.bismillah}
        />
      </div>
    );
  }
  if (section !== 'general') {
    return (
      <div className="quran-reader">
        <div className="quran-placeholder" role="note">
          <p>{labels.childrenPlaceholder}</p>
        </div>
      </div>
    );
  }

  return (
    <QuranUmumReader
      locale={locale}
      surah={surah}
      ayahs={ayahs}
      reciters={reciters}
      settings={settings}
      initialAyah={initialAyah}
      initialView={initialView}
      initialTarget={initialTarget}
      initialMushaf={initialMushaf}
      surahList={surahList}
      labels={labels}
      searchLabels={searchLabels}
      translationEditions={translationEditions}
      tafsirEditions={tafsirEditions}
      fontSizeDefault={fontSizeDefault}
    />
  );
}

function QuranUmumReader({
  locale,
  surah,
  ayahs,
  reciters,
  settings,
  initialAyah,
  initialView,
  initialTarget,
  initialMushaf,
  surahList,
  labels,
  searchLabels,
  translationEditions,
  tafsirEditions,
  fontSizeDefault,
}: {
  locale: string;
  surah: SurahDetail;
  ayahs: Ayah[];
  reciters: Reciter[];
  settings: QuranSettings;
  initialAyah: number | null;
  initialView?: QuranViewMode;
  initialTarget?: number | null;
  initialMushaf?: SvgMushafKey;
  surahList: SurahSummary[];
  labels: QuranReaderLabels;
  searchLabels: QuranSearchLabels;
  translationEditions?: string[];
  tafsirEditions?: string[];
  fontSizeDefault?: number;
}) {
  const [reciterId, setReciterId] = useState<string>(settings.defaultReciter ?? reciters[0]?.id ?? '');
  const [showTranslation, setShowTranslation] = useState(settings.showTranslation);
  const [showTafsir, setShowTafsir] = useState(settings.showTafsir);
  const [madhhab, setMadhhab] = useState<MadhhabId>(() => parseMadhhabId(settings.madhhabDefault));
  const [script, setScript] = useState<ScriptId>('uthmani');
  const scriptClass = script === 'indopak' ? 'quran-script-indopak' : 'quran-script-uthmani';

  // ---- Round 4: display prefs (CRM defaults, per-device localStorage
  // overrides win when present; the toolbar works standalone either
  // way). The initializer returns CRM defaults on BOTH server and
  // client — reading storage during render would make the first
  // client render differ from SSR HTML (React #418) whenever a saved
  // pref differs from the CRM default. The saved prefs are applied
  // in the mount effect below instead (one extra render after
  // hydration; the reader's own choice is preserved).
  const [prefs, setPrefs] = useState<DisplayPrefs>(() => ({
    ...DEFAULT_DISPLAY_PREFS,
    font: parseDisplayFont(settings.displayFont),
    fontSize: parseDisplayFontSize(
      fontSizeDefault ?? DEFAULT_DISPLAY_PREFS.fontSize,
      DEFAULT_DISPLAY_PREFS.fontSize,
    ),
    theme: parseDisplayTheme(settings.displayTheme),
    repeat:
      settings.repeatDefault === 'ayah' || settings.repeatDefault === 'surah'
        ? settings.repeatDefault
        : 'off',
  }));
  // Mount only: apply the per-device saved prefs (if any) AFTER
  // hydration, so the first client render matches SSR HTML (#418).
  useEffect(() => {
    const saved = loadDisplayPrefs();
    if (saved) setPrefs((prev) => ({ ...prev, ...saved }));
  }, []);
  const updatePrefs = (patch: Partial<DisplayPrefs>): void => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      saveDisplayPrefs(next);
      return next;
    });
  };
  // Fullscreen state (reader root element). Round 5: TRUE fullscreen
  // — the Fullscreen API on the reader element, with a fixed-overlay
  // fallback (quran-fallback-fullscreen) when the API is unavailable
  // or blocked (iframe/permissions). A page cannot hide browser
  // chrome itself, so the API is the web maximum; the fallback still
  // covers the site header/footer and keeps an always-visible exit.
  const readerRef = useRef<HTMLDivElement | null>(null);
  const readingRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fallbackFs, setFallbackFs] = useState(false);
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);
  const requestFs = async (
    el: HTMLElement | null,
    onFallback: () => void,
  ): Promise<void> => {
    if (!el) {
      onFallback();
      return;
    }
    try {
      const p = el.requestFullscreen() as unknown as Promise<void> | undefined;
      if (p && typeof p.catch === 'function') await p;
    } catch {
      onFallback();
    }
  };
  const toggleFullscreen = (): void => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void requestFs(readerRef.current, () => setFallbackFs(true));
  };
  // Round 5 sheets (one open at a time): the picker, the mushaf
  // picker, and the reading-view display / bookmarks sheets. Rendered
  // inside the reading overlay when it is open, at the reader root
  // otherwise — the same nodes, never both.
  const [sheet, setSheet] = useState<QuranSheetKind | null>(null);
  /* ---- Round 7: mobile sheets ---- */
  /** Mobile-only: the whole settings panel as one bottom sheet. */
  const [settingsSheetOpen, setSettingsSheetOpen] = useState(false);
  // Reader rebuild (2026-11-08): hide-text (hifz) mode for the V2
  // mushaf page. The eye buttons (mini player + reading bottom bar)
  // toggle it; it is threaded to the V2 page as the `hideText` prop
  // via QuranMushafPage (area 2).
  const [hideText, setHideText] = useState(false);
  /** Mobile-only: full player sheet expanded from the mini bar. */
  const [playerExpanded, setPlayerExpanded] = useState(false);
  // Escape closes the mobile sheets (player first, then settings).
  useEffect(() => {
    if (!settingsSheetOpen && !playerExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (playerExpanded) setPlayerExpanded(false);
      else setSettingsSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [settingsSheetOpen, playerExpanded]);

  // ---- Round 4: bookmarks + last-read (localStorage cache; since
  // parity step 8 the same state syncs to the account — defect 11).
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [lastRead, setLastRead] = useState<LastRead | null>(null);
  useEffect(() => {
    const reload = (): void => {
      setBookmarks(loadBookmarks());
      setLastRead(loadLastRead());
    };
    reload();
    initQuranReadingSync();
    window.addEventListener(QURAN_STATE_SYNCED_EVENT, reload);
    return () => window.removeEventListener(QURAN_STATE_SYNCED_EVENT, reload);
  }, []);
  const bookmarkIds = useMemo(() => new Set(bookmarks.map((b) => b.id)), [bookmarks]);
  const toggleBookmark = (b: Bookmark): void => {
    setBookmarks((prev) => {
      const next = prev.some((x) => x.id === b.id)
        ? prev.filter((x) => x.id !== b.id)
        : [...prev, b];
      saveBookmarks(next);
      return loadBookmarks();
    });
  };
  const setFavorite = (id: string, favorite: boolean): void => {
    setBookmarks((prev) => {
      const next = prev.map((x) => (x.id === id ? { ...x, favorite } : x));
      saveBookmarks(next);
      return loadBookmarks();
    });
  };
  const removeBookmark = (id: string): void => {
    setBookmarks((prev) => {
      const next = prev.filter((x) => x.id !== id);
      saveBookmarks(next);
      return loadBookmarks();
    });
  };

  // ---- Round 4: range-list filter/sort (reset per range kind). ----
  const [listQuery, setListQuery] = useState('');
  const [listSort, setListSort] = useState<'asc' | 'desc'>('asc');

  // View mode + range target. Initial mode is سوره. Range modes with a
  // null target show their LIST; a target shows that range's ayahs.
  const [viewMode, setViewMode] = useState<QuranViewMode>(initialView ?? 'surah');
  const [rangeTarget, setRangeTarget] = useState<number | null>(initialTarget ?? null);
  // Round 6: the mushaf key — one parameter for every printed page.
  // It travels beside every page number (URL, bookmarks, resume)
  // because page numbers are per-mushaf, never interchangeable.
  const [mushafKey, setMushafKey] = useState<SvgMushafKey>(
    initialMushaf ?? DEFAULT_SVG_MUSHAF,
  );
  // Step 1b: the page renderer. 'digital-khatt' shows the Madina
  // mushaf as real Digital Khatt text (Hafs numbering — the mushaf
  // key stays 'hafs/kfqc'); picking any printed mushaf resets it.
  const [pageRenderer, setPageRenderer] = useState<
    'standard' | 'digital-khatt' | 'digital-khatt-indopak' | 'qpc-v4'
  >('standard');
  const mushafLabelFor = (k: SvgMushafKey): string =>
    k === 'warsh/kfqc'
      ? labels.mushafWarsh
      : k === 'qalon/kfqc'
        ? labels.mushafQalun
        : k === 'douri/kfqc'
          ? labels.mushafDouri
          : k === 'shubah/kfqc'
            ? labels.mushafShubah
            : labels.mushafHafs;
  const [focusedDisplayIdx, setFocusedDisplayIdx] = useState(0);
  const isRangeMode = viewMode === 'juz' || viewMode === 'hizb' || viewMode === 'page';
  const rangeKind: RangeKind | null = isRangeMode ? viewMode : null;

  // Round 4: a new range list starts unfiltered, ascending.
  useEffect(() => {
    setListQuery('');
    setListSort('asc');
  }, [rangeKind]);

  // Mode-specific selections reset when the surah CHANGES (prev/next
  // navigation reuses this component instance). The mount run must NOT
  // reset: it would wipe the deep-linked ?view=/?target= the page was
  // opened with. Madhhab/reciter/script selections survive navigation.
  const prevSurahRef = useRef(surah.number);
  useEffect(() => {
    if (prevSurahRef.current === surah.number) return;
    prevSurahRef.current = surah.number;
    setViewMode('surah');
    setRangeTarget(null);
    setFocusedDisplayIdx(0);
  }, [surah.number]);

  // Mirror view/target/mushaf into the URL (replaceState, no refetch)
  // so a refresh keeps the view. The mushaf key is ALWAYS carried —
  // a deep link without it would silently mean Hafs. Other params
  // (tab/ayah/reciter/...) pass through untouched.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (viewMode === 'surah') {
      url.searchParams.delete('view');
      url.searchParams.delete('target');
    } else if (viewMode === 'ayah') {
      url.searchParams.set('view', 'ayah');
      url.searchParams.delete('target');
    } else {
      url.searchParams.set('view', viewMode);
      if (rangeTarget !== null) url.searchParams.set('target', String(rangeTarget));
      else url.searchParams.delete('target');
    }
    url.searchParams.set('mushaf', mushafKey);
    const next = url.toString();
    if (next !== window.location.href) window.history.replaceState(null, '', next);
  }, [viewMode, rangeTarget, mushafKey]);

  // Back/forward buttons restore the view + mushaf from the URL.
  useEffect(() => {
    const onPop = () => {
      const params = new URLSearchParams(window.location.search);
      setViewMode(parseViewParam(params.get('view')));
      const t = params.get('target');
      setRangeTarget(t && /^\d+$/.test(t) ? Number(t) : null);
      setMushafKey(parseSvgMushafKey(params.get('mushaf')));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Display mapping (madhhab) for the ENTRY surah. Playback keeps
  // working on the STANDARD ayahs array — the hook never sees display
  // numbers.
  const display = useMemo(
    () => toDisplayAyahs(surah.number, ayahs, madhhab),
    [surah.number, ayahs, madhhab],
  );
  // Bismillah header condition — the SAME condition gates the header
  // render below and the embedded-prefix strip: the two can never
  // disagree, so Bismillah is never shown twice or zero times.
  const showBismillahHeader =
    surah.bismillahPre && surah.number !== 9 && (surah.number !== 1 || display.bismillahAsHeader);
  const visible = useMemo(
    () => stripBismillahFromFirst(display.ayahs, showBismillahHeader),
    [display, showBismillahHeader],
  );
  const fawasil = useMemo(() => fawasilFor(surah.number, madhhab), [surah.number, madhhab]);
  const sajdaTitle = sajdaRuling(madhhab) === 'wajib' ? labels.sajdaWajib : labels.sajdaSunnah;

  const SCHOOL_NAMES: Record<FawasilSchool, string> = {
    kufi: labels.schoolKufi,
    basri: labels.schoolBasri,
    madani1: labels.schoolMadani1,
    madani2: labels.schoolMadani2,
    makki: labels.schoolMakki,
    shami: labels.schoolShami,
    himsi: labels.schoolHimsi,
  };
  const fawasilLine = labels.fawasilCount
    .replace('%school%', SCHOOL_NAMES[fawasil.school])
    .replace('%count%', fawasil.count !== null ? String(fawasil.count) : '–');
  const fawasilFallbackLine = fawasil.fallback
    ? labels.fawasilFallback.replace('%school%', SCHOOL_NAMES[fawasil.mappedSchool])
    : null;

  const MADHHAB_OPTIONS: { id: MadhhabId; label: string }[] = [
    { id: 'hanafi', label: labels.madhhabHanafi },
    { id: 'shafii', label: labels.madhhabShafii },
    { id: 'maliki', label: labels.madhhabMaliki },
    { id: 'hanbali', label: labels.madhhabHanbali },
  ];

  const currentReciter = reciters.find((r) => r.id === reciterId) ?? null;
  // Trilingual display name; unknown ids fall back to the raw id.
  const currentReciterName = currentReciter
    ? (reciterDisplayName(currentReciter.id, locale) ?? currentReciter.name)
    : null;
  const reciterOptionName = (r: Reciter): string =>
    reciterDisplayName(r.id, locale) ?? r.name;

  // ---- Range data (juz / hizb / page) + ayah-mode page data ----
  // Boundaries load for range modes AND for ayah mode (ayah mode
  // renders the mushaf page containing the focused ayah).
  const [boundaries, setBoundaries] = useState<QuranBoundaries | null>(null);
  useEffect(() => {
    if (!isRangeMode && viewMode !== 'ayah') return;
    let cancelled = false;
    loadBoundaries()
      .then((b) => {
        if (!cancelled) setBoundaries(b);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isRangeMode, viewMode]);

  const span: RangeSpan | null = useMemo(() => {
    if (!isRangeMode || rangeKind === null || rangeTarget === null || !boundaries) return null;
    return rangeSpan(boundaries, rangeKind, rangeTarget);
  }, [isRangeMode, rangeKind, rangeTarget, boundaries]);

  const [rangeSurahs, setRangeSurahs] = useState<RangeSurahData[] | null>(null);
  const [rangeLoading, setRangeLoading] = useState(false);
  const [rangeError, setRangeError] = useState(false);
  useEffect(() => {
    if (!span) {
      setRangeSurahs(null);
      setRangeError(false);
      setRangeLoading(false);
      return;
    }
    let cancelled = false;
    setRangeLoading(true);
    setRangeError(false);
    const jobs = span.surahs.map(async (n): Promise<RangeSurahData> => {
      // Reuse the RSC entry surah instead of refetching it.
      if (n === surah.number) return { surah, ayahs };
      const view = await fetchSurahClient(n, {
        translation: settings.defaultTranslation,
        tafsir: settings.defaultTafsir,
        reciter: reciterId,
      });
      return { surah: view.surah, ayahs: view.ayahs };
    });
    Promise.all(jobs)
      .then((rows) => {
        if (cancelled) return;
        setRangeSurahs(rows);
        setRangeLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setRangeError(true);
        setRangeLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [span, surah, ayahs, settings.defaultTranslation, settings.defaultTafsir, reciterId]);

  // Display groups for the range (whole span, used by the hizb card
  // list and as the base for the page views).
  const rangeGroups: MushafSurahGroup[] | null = useMemo(() => {
    if (!span || !rangeSurahs) return null;
    return buildMushafGroups(span, rangeSurahs, madhhab);
  }, [span, rangeSurahs, madhhab]);



  // Flattened play array for the active reading set. Range views play
  // the range's standard ayahs (per-ayah files only); surah/ayah modes
  // play the entry surah exactly as before.
  const playAyahs: PlayAyah[] = useMemo(() => {
    if (isRangeMode) {
      if (!span || !rangeSurahs) return [];
      const out: PlayAyah[] = [];
      for (const { surah: s, ayahs: sa } of rangeSurahs) {
        for (const a of filterRangeAyahs(s.number, sa, span)) {
          out.push({ ...a, surahNumber: s.number });
        }
      }
      return out;
    }
    return ayahs.map((a) => ({ ...a, surahNumber: surah.number }));
  }, [isRangeMode, span, rangeSurahs, ayahs, surah.number]);

  const playMap = useMemo(() => {
    const m = new Map<string, number>();
    playAyahs.forEach((a, i) => m.set(`${a.surahNumber}:${a.number}`, i));
    return m;
  }, [playAyahs]);

  const playSetId = isRangeMode
    ? `range-${rangeKind}-${rangeTarget ?? 'list'}`
    : `surah-${surah.number}`;

  const {
    state,
    canPlay,
    playIndex,
    pause,
    resume,
    stop,
    seek,
    rate,
    volume,
    setRate,
    setVolume,
    repeatMode,
    setRepeatMode,
    surahDuration,
    getAudioElement,
    getAudioContext,
    ctxState,
  } = useQuranPlayback(playAyahs, {
    surahAudioUrl: isRangeMode ? null : surah.audioUrl,
    initialRate: settings.playerDefaultSpeed,
    initialRepeat: prefs.repeat,
  });

  // A new reading set stops the old playback (the hook's element is
  // shared, so an explicit stop keeps indices from pointing at the
  // previous set's ayahs).
  useEffect(() => {
    stop();
  }, [playSetId, stop]);

  const [highlightAyah, setHighlightAyah] = useState<number | null>(initialAyah);

  useEffect(() => {
    if (!initialAyah || isRangeMode) return;
    // Deep-link numbers are STANDARD; scroll to the first display card
    // with that standard number (the first pair card for Fatiha 7).
    const target = visible.find((d) => d.standardNumber === initialAyah);
    if (!target) return;
    document
      .getElementById(`ayah-${target.displayNumber}`)
      ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [initialAyah, visible, isRangeMode]);

  // Focused ayah follows the deep-link on mount / surah change.
  useEffect(() => {
    if (!initialAyah || isRangeMode) return;
    const idx = visible.findIndex((d) => d.standardNumber === initialAyah);
    if (idx >= 0) setFocusedDisplayIdx(idx);
  }, [initialAyah, visible, isRangeMode]);

  const statusKey = STATUS_KEY[state.status];
  const playing = statusKey === 'playing' || statusKey === 'loading';

  // Round 7: playback status as VISIBLE text (mini bar + expanded
  // sheet), so a failure is never silent again — the old player only
  // carried data-status, invisible to the user.
  const statusText =
    statusKey === 'playing'
      ? labels.playerStatusPlaying
      : statusKey === 'loading'
        ? labels.playerStatusLoading
        : statusKey === 'paused'
          ? labels.playerStatusPaused
          : statusKey === 'ended'
            ? labels.playerStatusEnded
            : statusKey === 'error'
              ? labels.playerStatusError
              : labels.playerStatusIdle;

  // Round 4 auto-scroll: while playing, advance the window slowly
  // (60/120/180 px per second at speed 1/2/3). Pausing stops it;
  // reaching the bottom stops naturally (scrollY clamps).
  useEffect(() => {
    if (!prefs.autoScroll || !playing) return;
    const pxPerTick = 12 * prefs.autoScrollSpeed;
    const id = window.setInterval(() => {
      window.scrollBy(0, pxPerTick);
    }, 200);
    return () => window.clearInterval(id);
  }, [prefs.autoScroll, prefs.autoScrollSpeed, playing]);

  // Auto-follow playback in surah/ayah modes: keep the playing card in
  // view. 'nearest' scrolls only when the card is out of view, so
  // reading ahead while paused is never yanked back.
  useEffect(() => {
    if (isRangeMode || state.ayahIndex < 0 || !playing) return;
    const ayah = ayahs[state.ayahIndex];
    if (!ayah) return;
    const target = visible.find((d) => d.standardIndex === state.ayahIndex);
    document
      .getElementById(`ayah-${target ? target.displayNumber : ayah.number}`)
      ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [state.ayahIndex, playing, ayahs, visible, isRangeMode]);

  // Auto-follow playback in range modes: scroll to the playing ayah's
  // card wrapper / mushaf segment.
  useEffect(() => {
    if (!isRangeMode || state.ayahIndex < 0 || !playing) return;
    const item = playAyahs[state.ayahIndex];
    if (!item) return;
    document
      .getElementById(`range-${item.surahNumber}-${item.number}`)
      ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [state.ayahIndex, playing, isRangeMode, playAyahs]);

  // Step through DISPLAY cards (surah/ayah modes; Fatiha pair = two
  // steps, one audio file: stepping 6→7 or 7→6 replays standard 1:7 —
  // the documented Phase 1 simplification).
  const currentDisplayIndex = visible.findIndex((d) => d.standardIndex === state.ayahIndex);
  const stepAyah = (dir: 1 | -1): void => {
    if (currentDisplayIndex < 0) {
      if (dir === 1) playIndex(0);
      return;
    }
    const next = visible[currentDisplayIndex + dir];
    if (next) playIndex(next.standardIndex);
  };

  // Step through the play array (range modes).
  const stepRange = (dir: 1 | -1): void => {
    if (playAyahs.length === 0) return;
    const idx = state.ayahIndex < 0 ? (dir === 1 ? 0 : playAyahs.length - 1) : state.ayahIndex + dir;
    if (idx >= 0 && idx < playAyahs.length) playIndex(idx);
  };

  const playCurrent = (dir: 1 | -1): void => {
    if (isRangeMode) stepRange(dir);
    else stepAyah(dir);
  };

  const progressPct = useMemo(() => {
    if (!state.duration || state.duration <= 0) return 0;
    return Math.min(100, (state.currentTime / state.duration) * 100);
  }, [state.currentTime, state.duration]);

  const playingPlayItem = state.ayahIndex >= 0 ? playAyahs[state.ayahIndex] : undefined;
  const playingKey = playingPlayItem
    ? `${playingPlayItem.surahNumber}:${playingPlayItem.number}`
    : null;

  const clampedFocused =
    visible.length === 0 ? 0 : Math.min(Math.max(0, focusedDisplayIdx), visible.length - 1);

  // Round 4 last-read: remember what the reader is looking at (surah
  // + view + target + focused ayah) so the menu page can offer a
  // resume link. Local only; list states save with a null target.
  // Round 6: the mushaf key is saved beside the position.
  useEffect(() => {
    const focused = visible.length > 0 ? visible[clampedFocused] : null;
    const lr: LastRead = {
      surah: surah.number,
      view: viewMode,
      target: isRangeMode ? rangeTarget : null,
      ayah: viewMode === 'ayah' && focused ? focused.standardNumber : null,
      mushaf: mushafKey,
      savedAt: Date.now(),
    };
    saveLastRead(lr);
    setLastRead(lr);
  }, [surah.number, viewMode, rangeTarget, clampedFocused, visible, isRangeMode, mushafKey]);

  // While playing, the ayah view tracks the playing ayah. Paused
  // navigation is never yanked (playing is false then).
  useEffect(() => {
    if (isRangeMode || !playing || state.ayahIndex < 0) return;
    const idx = visible.findIndex((d) => d.standardIndex === state.ayahIndex);
    if (idx >= 0) setFocusedDisplayIdx(idx);
  }, [state.ayahIndex, playing, visible, isRangeMode]);

  const modeAyahs =
    viewMode === 'ayah' ? (visible.length > 0 ? [visible[clampedFocused]] : []) : visible;

  // ---- Mushaf-page display (page / juz / hizb / ayah modes) ----
  // Bayan-style reading: each of these modes DISPLAYS a mushaf page
  // (exact lines + frame + header/footer), never a card list.
  //   page mode: the selected page (rangeTarget).
  //   juz mode: the page inside the open juz (juzPage state, moved
  //     with page navigation inside the juz's pages).
  //   hizb mode (round 11): the page inside the open hizb
  //     (hizbPage state, mirroring juzPage).
  //   ayah mode: the page containing the focused ayah (derived, so
  //     prev/next switches pages when the ayah sits on another page).
  const juzPagesList = useMemo(
    () =>
      viewMode === 'juz' && rangeTarget !== null && boundaries
        ? juzPages(boundaries, rangeTarget)
        : [],
    [viewMode, rangeTarget, boundaries],
  );
  const [juzPage, setJuzPage] = useState<number | null>(null);
  useEffect(() => {
    if (viewMode !== 'juz' || juzPagesList.length === 0) return;
    if (juzPage === null || !juzPagesList.includes(juzPage)) setJuzPage(juzPagesList[0]);
  }, [viewMode, juzPagesList, juzPage]);
  const hizbPagesList = useMemo(
    () =>
      viewMode === 'hizb' && rangeTarget !== null && boundaries
        ? hizbPages(boundaries, rangeTarget)
        : [],
    [viewMode, rangeTarget, boundaries],
  );
  const [hizbPage, setHizbPage] = useState<number | null>(null);
  useEffect(() => {
    if (viewMode !== 'hizb' || hizbPagesList.length === 0) return;
    if (hizbPage === null || !hizbPagesList.includes(hizbPage)) setHizbPage(hizbPagesList[0]);
  }, [viewMode, hizbPagesList, hizbPage]);
  const ayahPage = useMemo(() => {
    if (viewMode !== 'ayah' || !boundaries || visible.length === 0) return null;
    const d = visible[clampedFocused];
    if (!d) return null;
    return rangeContaining(boundaries, surah.number, d.standardNumber).page;
  }, [viewMode, boundaries, visible, clampedFocused, surah.number]);
  const focusedAyah = visible.length > 0 ? visible[clampedFocused] : null;
  const displayPage =
    viewMode === 'page'
      ? rangeTarget
      : viewMode === 'juz'
        ? juzPage
        : viewMode === 'hizb'
          ? hizbPage
          : viewMode === 'ayah'
            ? ayahPage
            : null;
  const displayPageSpan = useMemo(
    () => (displayPage !== null && boundaries ? rangeSpan(boundaries, 'page', displayPage) : null),
    [displayPage, boundaries],
  );

  // Reader rebuild (2026-11-08): a printed mushaf page is on screen
  // in the range page/juz/hizb views (target set) and in the ayah
  // view (focused ayah's page). Only then do the light paper
  // environment and the hide-text eye button apply; the surah list
  // keeps the site's dark list styling.
  const showsMushafPage =
    (isRangeMode && rangeTarget !== null) ||
    (!isRangeMode && viewMode === 'ayah' && focusedAyah !== null);
  const isPrintedPageView = showsMushafPage;

  // Surahs for the ayah mode's display page (the page may span two
  // surahs; the entry surah is reused, the other is fetched — the
  // same pattern as the range fetch).
  const [ayahPageSurahs, setAyahPageSurahs] = useState<RangeSurahData[] | null>(null);
  const [ayahPageLoading, setAyahPageLoading] = useState(false);
  const [ayahPageError, setAyahPageError] = useState(false);
  useEffect(() => {
    if (viewMode !== 'ayah' || !displayPageSpan) {
      setAyahPageSurahs(null);
      setAyahPageError(false);
      setAyahPageLoading(false);
      return;
    }
    let cancelled = false;
    setAyahPageLoading(true);
    setAyahPageError(false);
    const jobs = displayPageSpan.surahs.map(async (n): Promise<RangeSurahData> => {
      if (n === surah.number) return { surah, ayahs };
      const view = await fetchSurahClient(n, {
        translation: settings.defaultTranslation,
        tafsir: settings.defaultTafsir,
        reciter: reciterId,
      });
      return { surah: view.surah, ayahs: view.ayahs };
    });
    Promise.all(jobs)
      .then((rows) => {
        if (cancelled) return;
        setAyahPageSurahs(rows);
        setAyahPageLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setAyahPageError(true);
        setAyahPageLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [viewMode, displayPageSpan, surah, ayahs, settings.defaultTranslation, settings.defaultTafsir, reciterId]);

  // Flowing-fallback groups for the display page (page mode reuses
  // the range groups: its span IS the page span).
  const displayPageGroups: MushafSurahGroup[] | null = useMemo(() => {
    if (displayPage === null || !displayPageSpan) return null;
    if ((viewMode === 'juz' || viewMode === 'hizb') && rangeSurahs)
      return buildMushafGroups(displayPageSpan, rangeSurahs, madhhab);
    if (viewMode === 'ayah' && ayahPageSurahs)
      return buildMushafGroups(displayPageSpan, ayahPageSurahs, madhhab);
    if (viewMode === 'page' && rangeSurahs) return buildMushafGroups(displayPageSpan, rangeSurahs, madhhab);
    return null;
  }, [displayPage, displayPageSpan, viewMode, rangeSurahs, ayahPageSurahs, madhhab]);

  // Exact Madani lines for the display page: lazy-loaded once, then
  // the current page's lines. Null while loading or on failure → the
  // flowing fallback renders (never a blank page, never stale lines:
  // the page change clears first).
  const [exactLines, setExactLines] = useState<MushafExactLine[] | null>(null);
  useEffect(() => {
    if (displayPage === null) return;
    setExactLines(null);
    let cancelled = false;
    loadMushafLines().then((pages) => {
      if (cancelled) return;
      setExactLines(
        pages && displayPage >= 1 && displayPage <= pages.length
          ? pages[displayPage - 1]
          : null,
      );
    });
    return () => {
      cancelled = true;
    };
  }, [displayPage]);

  // ---- Round 6: SVG-tap selection (page view). Tapping a printed
  // page's ayah polygon highlights it and plays it; the selection
  // resets whenever the displayed page changes (it is per-page).
  const [svgSelectedKey, setSvgSelectedKey] = useState<string | null>(null);
  useEffect(() => {
    setSvgSelectedKey(null);
  }, [viewMode, rangeTarget, displayPage, mushafKey]);
  const playSvgAyah = (sn: number, an: number): void => {
    setSvgSelectedKey(`${sn}:${an}`);
    const idx = playMap.get(`${sn}:${an}`);
    if (idx !== undefined) playIndex(idx);
  };

  // ---- Round 6: non-Hafs tap reference. Tapping a non-Hafs polygon
  // does NOT play Hafs audio or show Hafs translation/tafsir for it
  // (that would mix numberings). It highlights the reference and
  // shows the ayah's OWN words in its own edition, labeled as such.
  interface NonHafsSelection {
    surah: number;
    ayah: number;
    page: number;
  }
  const [nonHafsSelected, setNonHafsSelected] = useState<NonHafsSelection | null>(null);
  // undefined = loading, null = unavailable (reference + note only).
  const [nonHafsText, setNonHafsText] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    setNonHafsSelected(null);
  }, [viewMode, rangeTarget, mushafKey]);
  useEffect(() => {
    if (!nonHafsSelected) return;
    setNonHafsText(undefined);
    let cancelled = false;
    editionAyahText(mushafKey, nonHafsSelected.surah, nonHafsSelected.ayah).then((t) => {
      if (!cancelled) setNonHafsText(t);
    });
    return () => {
      cancelled = true;
    };
  }, [nonHafsSelected, mushafKey]);
  const handleNonHafsTap = (sn: number, an: number): void => {
    setSvgSelectedKey(`${sn}:${an}`);
    // Round 11: the displayed page first — under juz/hizb the range
    // target is the juz/hizb number, not the page.
    setNonHafsSelected({ surah: sn, ayah: an, page: displayPage ?? rangeTarget ?? 1 });
  };


  // ---- Round 5: fullscreen reading view ----
  // The overlay shows ONE mushaf page (readingPage) with its own
  // data pipeline (span → surahs → groups → exact lines), mirroring
  // the main page view so the two can never disagree on what a page
  // contains. Line metrics are NOT rescaled here: the exact-line
  // sizing (3.2cqw) is what keeps a print line on one visual row,
  // and changing it would break the 15-line layout.
  const [readingOpen, setReadingOpen] = useState(false);
  const [readingPage, setReadingPage] = useState<number | null>(null);
  // ---- Round 6: mushaf switch. Picking a mushaf lands the reader on
  // that mushaf's page view, keeping the page NUMBER (re-resolved
  // under the new key — Warsh p42 is not Hafs p42). The reading view,
  // when open, follows to the same number under the new key.
  const selectMushaf = (key: SvgMushafKey): void => {
    const target = displayPage ?? rangeTarget ?? 1;
    setMushafKey(key);
    setPageRenderer('standard');
    setViewMode('page');
    setRangeTarget(target);
    if (readingOpen) setReadingPage(target);
    setSheet(null);
  };
  // Step 1b: the Digital Khatt (Madina 1421) mushaf — a renderer of
  // the Hafs mushaf, so the key goes back to Hafs and the page
  // number carries over unchanged.
  const selectDigitalKhatt = (): void => {
    const target = displayPage ?? rangeTarget ?? 1;
    setMushafKey(DEFAULT_SVG_MUSHAF);
    setPageRenderer('digital-khatt');
    setViewMode('page');
    setRangeTarget(target);
    if (readingOpen) setReadingPage(target);
    setSheet(null);
  };
  // Step 2: the QPC V4 (1441) mushaf — same Hafs numbering and
  // page boundaries, its own typesetting and layout.
  const selectQpcV4 = (): void => {
    const target = displayPage ?? rangeTarget ?? 1;
    setMushafKey(DEFAULT_SVG_MUSHAF);
    setPageRenderer('qpc-v4');
    setViewMode('page');
    setRangeTarget(target);
    if (readingOpen) setReadingPage(target);
    setSheet(null);
  };
  // Step 2: the IndoPak mushaf — its own 610-page layout; the page
  // number carries over clamped to the IndoPak page count (the DK
  // page's own nav covers 1..610 from there).
  const selectDigitalKhattIndoPak = (): void => {
    const target = Math.min(displayPage ?? rangeTarget ?? 1, 610);
    setMushafKey(DEFAULT_SVG_MUSHAF);
    setPageRenderer('digital-khatt-indopak');
    setViewMode('page');
    setRangeTarget(target);
    if (readingOpen) setReadingPage(target);
    setSheet(null);
  };
  // Surah mode loads no boundaries on its own; the reading view does.
  useEffect(() => {
    if (!readingOpen || boundaries) return;
    let cancelled = false;
    loadBoundaries()
      .then((b) => {
        if (!cancelled) setBoundaries(b);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [readingOpen, boundaries]);
  // Resolve the opening page: the current display page when one
  // exists (page/juz/ayah modes), else the page containing the
  // focused ayah of the entry surah.
  useEffect(() => {
    if (!readingOpen || readingPage !== null || !boundaries) return;
    const focused = visible.length > 0 ? visible[clampedFocused] : null;
    const ref = focused
      ? { surah: surah.number, ayah: focused.standardNumber }
      : { surah: surah.number, ayah: 1 };
    const p = rangeContaining(boundaries, ref.surah, ref.ayah).page;
    if (p !== null) setReadingPage(p);
  }, [readingOpen, readingPage, boundaries, visible, clampedFocused, surah.number]);
  const readingSpan = useMemo(
    () =>
      readingPage !== null && boundaries ? rangeSpan(boundaries, 'page', readingPage) : null,
    [readingPage, boundaries],
  );
  const [readingSurahs, setReadingSurahs] = useState<RangeSurahData[] | null>(null);
  const [readingLoading, setReadingLoading] = useState(false);
  const [readingError, setReadingError] = useState(false);
  const readingSurahCacheRef = useRef<Map<number, RangeSurahData>>(new Map());
  useEffect(() => {
    if (!readingOpen || !readingSpan) {
      setReadingSurahs(null);
      setReadingError(false);
      setReadingLoading(false);
      return;
    }
    let cancelled = false;
    const cache = readingSurahCacheRef.current;
    cache.set(surah.number, { surah, ayahs });
    const cachedAll = readingSpan.surahs.every((n) => cache.has(n));
    if (cachedAll) {
      setReadingSurahs(readingSpan.surahs.map((n) => cache.get(n)!));
      setReadingError(false);
      setReadingLoading(false);
      return;
    }
    if (!readingSurahs) setReadingLoading(true);
    setReadingError(false);
    const jobs = readingSpan.surahs.map(async (n): Promise<RangeSurahData> => {
      const hit = cache.get(n);
      if (hit) return hit;
      const view = await fetchSurahClient(n, {
        translation: settings.defaultTranslation,
        tafsir: settings.defaultTafsir,
        reciter: reciterId,
      });
      const entry = { surah: view.surah, ayahs: view.ayahs };
      cache.set(n, entry);
      return entry;
    });
    Promise.all(jobs)
      .then((rows) => {
        if (cancelled) return;
        setReadingSurahs(rows);
        setReadingLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setReadingError(true);
        setReadingLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [readingOpen, readingSpan, surah, ayahs, settings.defaultTranslation, settings.defaultTafsir, reciterId]);
  const readingGroups = useMemo(
    () =>
      readingSpan && readingSurahs
        ? buildMushafGroups(readingSpan, readingSurahs, madhhab)
        : null,
    [readingSpan, readingSurahs, madhhab],
  );
  const [readingLines, setReadingLines] = useState<MushafExactLine[] | null>(null);
  useEffect(() => {
    if (!readingOpen || readingPage === null) return;
    setReadingLines(null);
    let cancelled = false;
    loadMushafLines().then((pages) => {
      if (cancelled) return;
      setReadingLines(
        pages && readingPage >= 1 && readingPage <= pages.length
          ? pages[readingPage - 1]
          : null,
      );
    });
    return () => {
      cancelled = true;
    };
  }, [readingOpen, readingPage]);
  // Step 6: two-page spread + collapsible translation panel. On wide
  // screens the reading view shows the facing page (N+1) beside N,
  // like an open mushaf; the facing page runs the SAME
  // span/fetch/groups/lines pipeline as the main page (duplicated
  // deliberately — the main pipeline above stays untouched). Any
  // facing failure degrades to the single page, never an error.
  const [spreadWide, setSpreadWide] = useState(false);
  const [spreadOverride, setSpreadOverride] = useState<boolean | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 960px)');
    const apply = () => setSpreadWide(mq.matches);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);
  const spreadOn = spreadOverride ?? spreadWide;
  const pageStep = spreadOn ? 2 : 1;
  // Keep open-book two-page spread anchored on natural Madani odd-even
  // pairs ([1, 2], [3, 4], ...) so Al-Fatiha and Al-Baqarah open facing.
  useEffect(() => {
    if (readingOpen && spreadOn && readingPage !== null && readingPage % 2 === 0) {
      setReadingPage(readingPage - 1);
    }
  }, [readingOpen, spreadOn, readingPage]);
  const facingPage =
    spreadOn && readingPage !== null && readingPage < RANGE_COUNTS.page
      ? readingPage + 1
      : null;
  const facingSpan = useMemo(
    () =>
      facingPage !== null && boundaries ? rangeSpan(boundaries, 'page', facingPage) : null,
    [facingPage, boundaries],
  );
  const [facingSurahs, setFacingSurahs] = useState<RangeSurahData[] | null>(null);
  useEffect(() => {
    if (!readingOpen || !facingSpan) {
      setFacingSurahs(null);
      return;
    }
    let cancelled = false;
    const cache = readingSurahCacheRef.current;
    const jobs = facingSpan.surahs.map(async (n): Promise<RangeSurahData> => {
      if (n === surah.number) return { surah, ayahs };
      const hit = cache.get(n);
      if (hit) return hit;
      const view = await fetchSurahClient(n, {
        translation: settings.defaultTranslation,
        tafsir: settings.defaultTafsir,
        reciter: reciterId,
      });
      const entry = { surah: view.surah, ayahs: view.ayahs };
      cache.set(n, entry);
      return entry;
    });
    Promise.all(jobs)
      .then((rows) => {
        if (!cancelled) setFacingSurahs(rows);
      })
      .catch(() => {
        if (!cancelled) setFacingSurahs(null);
      });
    return () => {
      cancelled = true;
    };
  }, [
    readingOpen,
    facingSpan,
    surah,
    ayahs,
    settings.defaultTranslation,
    settings.defaultTafsir,
    reciterId,
  ]);
  const facingGroups = useMemo(
    () =>
      facingSpan && facingSurahs
        ? buildMushafGroups(facingSpan, facingSurahs, madhhab)
        : null,
    [facingSpan, facingSurahs, madhhab],
  );
  const [facingLines, setFacingLines] = useState<MushafExactLine[] | null>(null);
  useEffect(() => {
    if (!readingOpen || facingPage === null) {
      setFacingLines(null);
      return;
    }
    let cancelled = false;
    loadMushafLines().then((pages) => {
      if (cancelled) return;
      setFacingLines(
        pages && facingPage >= 1 && facingPage <= pages.length
          ? pages[facingPage - 1]
          : null,
      );
    });
    return () => {
      cancelled = true;
    };
  }, [readingOpen, facingPage]);
  const facingLastRef =
    facingGroups && facingGroups.length > 0
      ? (() => {
          const g = facingGroups[facingGroups.length - 1];
          const d = g.items[g.items.length - 1];
          return d ? { surah: g.surahNumber, ayah: d.standardNumber } : null;
        })()
      : null;
  const facingMeta =
    facingPage !== null && facingSpan && boundaries
      ? rangeContaining(
          boundaries,
          (facingLastRef ?? facingSpan.start).surah,
          (facingLastRef ?? facingSpan.start).ayah,
        )
      : { juz: null, hizb: null, page: null };
  const facingHizb = toDisplayHizb(facingMeta.hizb);
  const facingSurahName =
    facingGroups && facingGroups.length > 0
      ? facingGroups[facingGroups.length - 1].surahNameAr
      : '';
  // Step 6: keyboard page turns in the reading view — ArrowLeft is
  // "next" in RTL locales (book direction), ArrowRight in LTR; keys
  // typed into a field never navigate.
  useEffect(() => {
    if (!readingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === 'INPUT' ||
          t.tagName === 'TEXTAREA' ||
          t.tagName === 'SELECT' ||
          t.isContentEditable)
      ) {
        return;
      }
      if (readingPage === null) return;
      const rtl = locale === 'fa' || locale === 'ar';
      const forward = rtl ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
      e.preventDefault();
      setReadingPage(
        forward
          ? Math.min(RANGE_COUNTS.page, readingPage + pageStep)
          : Math.max(1, readingPage - pageStep),
      );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingOpen, readingPage, pageStep, locale]);
  // Reading page meta (last-ayah rule, same as the main page header).
  const readingLastRef =
    readingGroups && readingGroups.length > 0
      ? (() => {
          const g = readingGroups[readingGroups.length - 1];
          const d = g.items[g.items.length - 1];
          return d ? { surah: g.surahNumber, ayah: d.standardNumber } : null;
        })()
      : null;
  const readingMeta =
    readingPage !== null && readingSpan && boundaries
      ? rangeContaining(
          boundaries,
          (readingLastRef ?? readingSpan.start).surah,
          (readingLastRef ?? readingSpan.start).ayah,
        )
      : { juz: null, hizb: null, page: null };
  // Hifz identity (2026-11-08): the reading top bar shows the
  // page's FIRST surah (same rule as the top-bar chip below), and
  // the hizb in the 60-scale display form.
  const readingFirstSurahName =
    readingGroups && readingGroups.length > 0 ? readingGroups[0].surahNameAr : '';
  const readingHizb = toDisplayHizb(readingMeta.hizb);
  const readingSurahName =
    readingGroups && readingGroups.length > 0
      ? readingGroups[readingGroups.length - 1].surahNameAr
      : '';
  const openReading = (): void => {
    setReadingPage(displayPage);
    setSheet(null);
    setReadingOpen(true);
  };
  const closeReading = (): void => {
    // Land the main view where reading stopped (page mode), so the
    // last-read resume and the main view agree with the reading view.
    if (readingPage !== null) {
      setViewMode('page');
      setRangeTarget(readingPage);
    }
    setSheet(null);
    setReadingOpen(false);
  };
  // Body scroll lock while the reading overlay is open.
  useEffect(() => {
    if (!readingOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [readingOpen]);
  // Site chrome: the reader lives inside main (a z-index:1 stacking
  // context under the sticky site header), so a fixed layer inside it
  // can NEVER paint above the header — that is why the overlay and
  // the sheets portal to document.body (below).
  // Reader rebuild (2026-11-08): the umum reader IS a standalone
  // Reader environment, so the site header/footer (via the existing
  // quran-chrome-hidden rule, plus the adhan strip + atmosphere via
  // the rebuild <style>) stay hidden for the whole mount, not only
  // while the reading overlay is open. Restored on unmount.
  useEffect(() => {
    document.body.classList.add('quran-chrome-hidden');
    return () => {
      document.body.classList.remove('quran-chrome-hidden');
    };
  }, []);
  // Light paper environment only where a printed mushaf page is on
  // screen (page/juz/hizb/ayah-page views); the surah/ayah lists keep
  // the site's dark list styling.
  useEffect(() => {
    document.body.classList.toggle('quran-reader-paper', isPrintedPageView);
    return () => {
      document.body.classList.remove('quran-reader-paper');
    };
  }, [isPrintedPageView]);
  // Escape: close the topmost sheet, else the reading view, else the
  // fallback fullscreen. (Native fullscreen Escape is the browser's.)
  useEffect(() => {
    if (!sheet && !readingOpen && !fallbackFs) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (sheet) setSheet(null);
      else if (readingOpen) closeReading();
      else setFallbackFs(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sheet, readingOpen, fallbackFs, readingPage]);
  // Picker range choice: the main view follows (deep link via the
  // URL-mirror effect) and the reading view jumps to the range's
  // first page when it is open.
  const selectRangeFromPicker = (kind: RangeKind, target: number, firstPage: number): void => {
    setViewMode(kind);
    setRangeTarget(target);
    if (readingOpen) setReadingPage(firstPage);
    setSheet(null);
  };
  // Reading bottom-bar play: the main player's own logic (pause /
  // resume / start the current set) — the reading view has no
  // separate playback set, so it never plays something else.
  const readingPlayToggle = (): void => {
    if (statusKey === 'playing' || statusKey === 'loading') pause();
    else if (statusKey === 'paused') resume();
    else if (isRangeMode) playIndex(0);
    else playIndex(highlightAyah ? highlightAyah - 1 : 0);
  };
  const pickerLabels: PickerSheetLabels = {
    title: labels.pickerTitle,
    searchLabel: labels.pickerSearchLabel,
    searchPlaceholder: labels.pickerSearchPlaceholder,
    closeLabel: labels.pickerCloseLabel,
    noResults: searchLabels.noResults,
    loading: labels.rangeLoading,
    tabSurah: labels.modeSurah,
    tabJuz: labels.modeJuz,
    tabHizb: labels.modeHizb,
    tabPage: labels.modePage,
    ayahsCount: labels.ayahsCountLabel,
    meccan: labels.meccanLabel,
    medinan: labels.medinanLabel,
  };
  const mushafLabels: MushafPickerLabels = {
    title: labels.mushafTitle,
    closeLabel: labels.pickerCloseLabel,
    hafs: labels.mushafHafs,
    warsh: labels.mushafWarsh,
    qalun: labels.mushafQalun,
    douri: labels.mushafDouri,
    shubah: labels.mushafShubah,
    hafsMargins: labels.mushafHafsMargins,
    warshMargins: labels.mushafWarshMargins,
    qalunMargins: labels.mushafQalunMargins,
    madina: labels.mushafMadina,
    digitalKhatt: labels.mushafDigitalKhatt,
    digitalKhattIndoPak: labels.mushafDigitalKhattIndoPak,
    qpcV4: labels.mushafQpcV4,
    tajweed: labels.mushafTajweed,
    current: labels.mushafCurrent,
    soon: labels.mushafSoon,
    note: labels.mushafNote,
  };

  // While playing in juz mode, follow the playing ayah's page inside
  // the juz (paused navigation is never yanked).
  useEffect(() => {
    if (viewMode !== 'juz' || !playing || !playingPlayItem || !boundaries || juzPagesList.length === 0)
      return;
    const p = rangeContaining(boundaries, playingPlayItem.surahNumber, playingPlayItem.number).page;
    if (p !== null && juzPagesList.includes(p) && p !== juzPage) setJuzPage(p);
  }, [viewMode, playing, playingPlayItem, boundaries, juzPagesList, juzPage]);

  // Round 11: same follow rule for hizb mode (mirrors juz).
  useEffect(() => {
    if (viewMode !== 'hizb' || !playing || !playingPlayItem || !boundaries || hizbPagesList.length === 0)
      return;
    const p = rangeContaining(boundaries, playingPlayItem.surahNumber, playingPlayItem.number).page;
    if (p !== null && hizbPagesList.includes(p) && p !== hizbPage) setHizbPage(p);
  }, [viewMode, playing, playingPlayItem, boundaries, hizbPagesList, hizbPage]);

  const ayahLink = (surahNum: number, n: number): string =>
    `/${locale}/quran/${surahNum}?ayah=${n}${reciterId ? `&reciter=${encodeURIComponent(reciterId)}` : ''}`;

  const surahNameAr = (n: number): string => {
    const s = surahList.find((x) => x.number === n);
    return s ? s.nameAr : String(n);
  };

  // Step 6: the reading page elements, defined once so the
  // single-page layout and the two-page spread share them verbatim.
  // (Props identical to the pre-step-6 inline element; the facing
  // element mirrors them with the facing pipeline's data.)
  const sharedReadingPageProps = {
    headerSurahTemplate: labels.mushafHeaderSurah,
    pageCurrent: labels.pageCurrent,
    juzCurrent: labels.juzCurrent,
    hizbCurrent: labels.hizbCurrent,
    bismillah: labels.bismillah,
    scriptClass,
    playingKey,
    linesClickable: false,
    hideMeta: true,
    hideText,
    onPlayAyah: () => {},
    svgPage: true,
    mushafKey,
    resolveSurahName: surahNameAr,
    highlightKey: mushafKey === DEFAULT_SVG_MUSHAF ? playingKey : svgSelectedKey,
    onSelectAyah: (sn: number, an: number) => {
      if (mushafKey !== DEFAULT_SVG_MUSHAF) {
        setSvgSelectedKey(`${sn}:${an}`);
        return;
      }
      const idx = playMap.get(`${sn}:${an}`);
      if (idx !== undefined) playIndex(idx);
    },
    svgFallbackNote: labels.svgFallbackNote,
    svgUnavailableNote: labels.svgUnavailableNote,
  };
  const readingPageElement = readingGroups ? (
    <QuranMushafPage
      groups={readingGroups}
      exactLines={readingLines}
      pageNumber={readingPage ?? 1}
      juz={readingMeta.juz}
      hizb={readingHizb}
      headerSurah={readingSurahName}
      spreadSide={spreadOn && facingPage !== null ? 'right' : 'single'}
      {...sharedReadingPageProps}
    />
  ) : null;
  const facingPageElement =
    facingGroups && facingPage !== null ? (
      <QuranMushafPage
        groups={facingGroups}
        exactLines={facingLines}
        pageNumber={facingPage}
        juz={facingMeta.juz}
        hizb={facingHizb}
        headerSurah={facingSurahName}
        spreadSide="left"
        {...sharedReadingPageProps}
      />
    ) : null;

  // Range list rows (boundaries loaded lazily on first range view).
  const listEntries = boundaries && rangeKind ? boundaries[rangeKind] : null;
  // Round 4 list filter/sort: digits match the range number (any
  // digit script); otherwise the query matches the start surah's
  // Arabic name after the same normalization as search. Sort is by
  // range number only (name sort is meaningless for page lists).
  const filteredListEntries = useMemo(() => {
    if (!listEntries) return null;
    const q = listQuery.trim();
    let rows = listEntries;
    if (q) {
      const digits = toLatinDigits(q);
      if (/^[0-9]+$/.test(digits)) {
        const n = Number(digits);
        rows = rows.filter((e) => e.n === n);
      } else {
        const nq = normalizeQuranText(q);
        rows = rows.filter((e) => normalizeQuranText(surahNameAr(e.surah)).includes(nq));
      }
    }
    return listSort === 'desc' ? [...rows].reverse() : rows;
  }, [listEntries, listQuery, listSort, surahList]);
  const listTitle =
    rangeKind === 'juz'
      ? labels.juzListTitle
      : rangeKind === 'hizb'
        ? labels.hizbListTitle
        : labels.pageListTitle;
  const rangeNavLabel =
    rangeKind === 'juz'
      ? labels.juzCurrent
      : rangeKind === 'hizb'
        ? labels.hizbCurrent
        : labels.pageCurrent;
  const rangePrevLabel =
    rangeKind === 'juz' ? labels.prevJuz : rangeKind === 'hizb' ? labels.prevHizb : labels.prevPage;
  const rangeNextLabel =
    rangeKind === 'juz' ? labels.nextJuz : rangeKind === 'hizb' ? labels.nextHizb : labels.nextPage;
  const rangeCount = rangeKind ? RANGE_COUNTS[rangeKind] : 0;

  // Page jump input (page list only): digits only, 1..604.
  const [pageJump, setPageJump] = useState('');
  const [pageJumpError, setPageJumpError] = useState(false);
  const submitPageJump = (): void => {
    const digits = toLatinDigits(pageJump.trim());
    if (!/^[0-9]+$/.test(digits)) {
      setPageJumpError(true);
      return;
    }
    const p = Number(digits);
    if (p < 1 || p > 604) {
      setPageJumpError(true);
      return;
    }
    setPageJumpError(false);
    setRangeTarget(p);
  };

  // Player title + total label: range views show the range, not the
  // entry surah.
  const rangeTitle =
    rangeKind && rangeTarget !== null ? rangeNavLabel.replace('%n%', String(rangeTarget)) : null;
  const playerTitle = rangeTitle ?? surah.nameAr;
  const totalLabel = isRangeMode ? labels.rangeTotalLabel : labels.surahTotalLabel;
  const showPlayer = !isRangeMode || (rangeTarget !== null && rangeGroups !== null && !rangeLoading);

  const onSeekBarClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (!state.duration || state.duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rtl = document.documentElement.dir === 'rtl';
    const frac = rtl
      ? (rect.right - e.clientX) / rect.width
      : (e.clientX - rect.left) / rect.width;
    seek(Math.max(0, Math.min(1, frac)) * state.duration);
  };

  // Page meta (juz/hizb/surah of the page's LAST ayah). Bayan's own
  // page-106 header proves the header follows the page's final content
  // (جزء ۶ · حزب ۲۲ · مائده), not its first ayah (which would give
  // حزب ۲۱ · نساء): the last ayah of page 106 is Ma'idah, in hizb 22.
  const pageLastRef =
    displayPageGroups && displayPageGroups.length > 0
      ? (() => {
          const g = displayPageGroups[displayPageGroups.length - 1];
          const d = g.items[g.items.length - 1];
          return d ? { surah: g.surahNumber, ayah: d.standardNumber } : null;
        })()
      : null;
  const pageMeta =
    displayPage !== null && displayPageSpan && boundaries
      ? rangeContaining(
          boundaries,
          (pageLastRef ?? displayPageSpan.start).surah,
          (pageLastRef ?? displayPageSpan.start).ayah,
        )
      : { juz: null, hizb: null, page: null };

  // Reader rebuild (2026-11-08): compact top-bar chip (replaces the
  // big surah head). Page views: page · juz · hizb + the page's
  // FIRST surah (Hifz identity 2026-11-08: the chip is the page's
  // surah — the surah the URL / view opened — not the last surah
  // the page happens to end on; p.293 opens الإسراء, not الکهف).
  // Range lists: the list title; surah/ayah views: surah name +
  // the old kicker line (number · ayah count · revelation).
  // Juz/hizb numbers still follow the last-ayah rule (Bayan's
  // page-106 header), only the hizb SCALE is the 60-scale display
  // form (toDisplayHizb).
  const topPageGroups = displayPageGroups ?? rangeGroups;
  const topChipTitle =
    isRangeMode && rangeTarget !== null
      ? topPageGroups && topPageGroups.length > 0
        ? topPageGroups[0].surahNameAr
        : rangeTitle ?? listTitle
      : isRangeMode
        ? listTitle
        : surah.nameAr;
  const pageHizb = toDisplayHizb(pageMeta.hizb);

  // 3D page turn (user 2026-11-22, confirmed): the same real flip as
  // the hifz study page, in the general section — the inline page
  // views (page / juz / hizb / ayah) and the reading overlay.
  // The turning leaf is a FRESH QuranMushafPage: its async state
  // (SVG file, V4/DK layout) starts empty, so it must render from
  // the snapshot's ready text (exactLines/groups) — never wait on
  // the SVG, or the leaf is a blank sliver for the whole turn
  // (verified 2026-11-22: 13×107px, page gone). So: no svgPage and
  // the standard renderer (the V4/DK branches would show their
  // blank loading shells instead of text). The one exception is a
  // snapshot with no text at all (non-Hafs page: groups [] and
  // exactLines null) — there the SVG is the only content, so it
  // keeps svgPage.
  const renderReaderFlipPage = useCallback(
    (snap: ReaderFlipSnap) => {
      const renderOne = (
        s: Omit<ReaderFlipSnap, 'facing'>,
        side: 'single' | 'right' | 'left',
      ) => (
        <QuranMushafPage
          groups={s.groups}
          exactLines={s.exactLines}
          pageNumber={s.page}
          juz={s.juz}
          hizb={s.hizb}
          headerSurah={s.headerSurah}
          headerSurahTemplate={labels.mushafHeaderSurah}
          pageCurrent={labels.pageCurrent}
          juzCurrent={labels.juzCurrent}
          hizbCurrent={labels.hizbCurrent}
          bismillah={labels.bismillah}
          scriptClass={scriptClass}
          playingKey={s.playingKey}
          highlightKey={s.highlightKey}
          hideText={s.hideText}
          hideMeta={s.hideMeta}
          spreadSide={side}
          onPlayAyah={() => {}}
          svgPage={s.groups.length === 0 && s.exactLines === null}
          pageRenderer="standard"
          mushafKey={mushafKey}
          resolveSurahName={surahNameAr}
          svgFallbackNote={labels.svgFallbackNote}
          svgUnavailableNote={labels.svgUnavailableNote}
        />
      );
      if (snap.facing) {
        return (
          <div className="mushaf-book-spread" lang="ar" dir="rtl">
            <div className="quran-reading-spread">
              {renderOne(snap, 'right')}
              {renderOne(snap.facing, 'left')}
            </div>
          </div>
        );
      }
      return renderOne(snap, 'single');
    },
    [labels, scriptClass, mushafKey, surahNameAr],
  );

  // The inline page's display props, for the flip snapshot. Mirrors
  // the three QuranMushafPage sites (page / juz+hizb / ayah): the
  // non-Hafs page branch renders its own SVG with empty groups.
  const inlineSnap: ReaderFlipSnap | null = (() => {
    if (displayPage === null) return null;
    if (viewMode === 'ayah' && mushafKey !== DEFAULT_SVG_MUSHAF) return null;
    if (viewMode === 'page' && mushafKey !== DEFAULT_SVG_MUSHAF) {
      if (rangeTarget === null) return null;
      return {
        page: rangeTarget,
        view: viewMode,
        groups: [],
        exactLines: null,
        juz: null,
        hizb: null,
        headerSurah: '',
        highlightKey: svgSelectedKey,
        playingKey: null,
        pageRenderer,
        hideText,
        hideMeta: false,
      };
    }
    const groups = displayPageGroups ?? rangeGroups;
    if (!groups || groups.length === 0) return null;
    return {
      page: displayPage,
      view: viewMode,
      groups,
      exactLines,
      juz: mushafKey !== DEFAULT_SVG_MUSHAF ? null : pageMeta.juz,
      hizb: mushafKey !== DEFAULT_SVG_MUSHAF ? null : pageHizb,
      headerSurah: groups[groups.length - 1]?.surahNameAr ?? '',
      highlightKey:
        viewMode === 'ayah' && focusedAyah
          ? `${surah.number}:${focusedAyah.standardNumber}`
          : mushafKey !== DEFAULT_SVG_MUSHAF
            ? svgSelectedKey
            : (svgSelectedKey ?? playingKey),
      playingKey: mushafKey !== DEFAULT_SVG_MUSHAF ? null : playingKey,
      pageRenderer,
      hideText,
      hideMeta: false,
    };
  })();

  // The overlay page's display props, for its flip snapshot (including facing page when spread is on).
  const overlaySnap: ReaderFlipSnap | null =
    readingOpen && readingPage !== null && readingGroups
      ? {
          page: readingPage,
          view: 'overlay',
          groups: readingGroups,
          exactLines: readingLines,
          juz: readingMeta.juz,
          hizb: readingHizb,
          headerSurah: readingSurahName,
          highlightKey: mushafKey === DEFAULT_SVG_MUSHAF ? playingKey : svgSelectedKey,
          playingKey,
          pageRenderer,
          hideText,
          hideMeta: true,
          facing:
            spreadOn && facingPage !== null && facingGroups
              ? {
                  page: facingPage,
                  view: 'overlay',
                  groups: facingGroups,
                  exactLines: facingLines,
                  juz: facingMeta.juz,
                  hizb: facingHizb,
                  headerSurah: facingSurahName,
                  highlightKey: mushafKey === DEFAULT_SVG_MUSHAF ? playingKey : svgSelectedKey,
                  playingKey,
                  pageRenderer,
                  hideText,
                  hideMeta: true,
                }
              : null,
        }
      : null;

  // Inline page navigation for a drag commit, per view: the page view
  // jumps by page number, juz/hizb step inside their page list, and
  // the ayah view moves the focus to the target page's first ayah of
  // this surah (a cross-surah target springs back instead).
  const navigateInlinePage = (delta: 1 | -1) => {
    if (displayPage === null) return;
    if (viewMode === 'page') {
      if (rangeTarget === null) return;
      const t = rangeTarget + delta;
      if (t >= 1 && t <= RANGE_COUNTS.page) setRangeTarget(t);
      return;
    }
    if (viewMode === 'juz') {
      const i = juzPagesList.indexOf(displayPage);
      const t = juzPagesList[i + delta];
      if (t !== undefined) setJuzPage(t);
      return;
    }
    if (viewMode === 'hizb') {
      const i = hizbPagesList.indexOf(displayPage);
      const t = hizbPagesList[i + delta];
      if (t !== undefined) setHizbPage(t);
      return;
    }
    if (viewMode === 'ayah') {
      const target = displayPage + delta;
      if (target < 1 || target > RANGE_COUNTS.page || !boundaries) return;
      const span = rangeSpan(boundaries, 'page', target);
      if (!span || span.start.surah !== surah.number) return;
      const idx = visible.findIndex((d) => d.standardNumber === span.start.ayah);
      if (idx >= 0) setFocusedDisplayIdx(idx);
    }
  };
  const canTurnInlinePage = (delta: 1 | -1): boolean => {
    if (displayPage === null) return false;
    if (viewMode === 'page')
      return rangeTarget !== null && rangeTarget + delta >= 1 && rangeTarget + delta <= RANGE_COUNTS.page;
    if (viewMode === 'juz') {
      const i = juzPagesList.indexOf(displayPage);
      return i + delta >= 0 && i + delta < juzPagesList.length;
    }
    if (viewMode === 'hizb') {
      const i = hizbPagesList.indexOf(displayPage);
      return i + delta >= 0 && i + delta < hizbPagesList.length;
    }
    if (viewMode === 'ayah') {
      const target = displayPage + delta;
      if (target < 1 || target > RANGE_COUNTS.page || !boundaries) return false;
      const span = rangeSpan(boundaries, 'page', target);
      return (
        !!span &&
        span.start.surah === surah.number &&
        visible.some((d) => d.standardNumber === span.start.ayah)
      );
    }
    return false;
  };

  const inlineFlip = useReaderPageFlip({
    page: displayPage,
    view: viewMode,
    enabled: showsMushafPage && !(viewMode === 'ayah' && mushafKey !== DEFAULT_SVG_MUSHAF),
    snapshot: inlineSnap,
    onCommit: navigateInlinePage,
    canTurn: canTurnInlinePage,
  });
  const overlayFlip = useReaderPageFlip({
    page: readingPage,
    step: pageStep,
    view: 'overlay',
    enabled: readingOpen,
    snapshot: overlaySnap,
    onCommit: (delta) => {
      if (readingPage === null) return;
      setReadingPage(Math.min(RANGE_COUNTS.page, Math.max(1, readingPage + delta * pageStep)));
    },
    canTurn: (delta) =>
      readingPage !== null &&
      readingPage + delta * pageStep >= 1 &&
      readingPage + delta * pageStep <= RANGE_COUNTS.page,
  });
  const inlineZoneProps = {
    flip: inlineFlip.flip,
    renderFrom: renderReaderFlipPage,
    onTransitionEnd: inlineFlip.onTransitionEnd,
    handlers: inlineFlip.handlers,
  };
  const overlayZoneProps = {
    flip: overlayFlip.flip,
    renderFrom: renderReaderFlipPage,
    onTransitionEnd: overlayFlip.onTransitionEnd,
    handlers: overlayFlip.handlers,
  };
  const topChipMeta =
    isRangeMode && rangeTarget !== null
      ? [
          labels.pageCurrent.replace(
            '%n%',
            toArabicIndicDigits(displayPage ?? rangeTarget),
          ),
          pageMeta.juz !== null
            ? labels.juzCurrent.replace('%n%', toArabicIndicDigits(pageMeta.juz))
            : null,
          pageHizb !== null
            ? labels.hizbCurrent.replace('%n%', toArabicIndicDigits(pageHizb))
            : null,
        ]
          .filter((x): x is string => x !== null)
          .join(' · ')
      : isRangeMode
        ? ''
        : `${labels.surahOf} ${toArabicIndicDigits(surah.number)} · ${toArabicIndicDigits(surah.ayahCount)} · ${surah.revelationType}`;
  const hideTextLabel = labels.hideTextLabel ?? 'پنهان‌کردن متن';
  const showTextLabel = labels.showTextLabel ?? 'نمایش متن';



  // Round 4: edition navigation (same reload pattern as the reciter
  // select — the page already honors ?translation= / ?tafsir=).
  const navigateWithParam = (param: string, value: string | null): void => {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(param, value);
    else url.searchParams.delete(param);
    window.location.href = url.toString();
  };
  const translationOptions = editionOptions(
    PERSIAN_TRANSLATIONS,
    [
      ...(translationEditions ?? []),
      ...(settings.defaultTranslation ? [settings.defaultTranslation] : []),
    ],
    locale,
  );
  const tafsirOptions = editionOptions(
    ARABIC_TAFSIRS,
    [...(tafsirEditions ?? []), ...(settings.defaultTafsir ? [settings.defaultTafsir] : [])],
    locale,
  );

  // Round 5 sheets, rendered once: inside the reading overlay when
  // it is open, at the reader root otherwise (never both).
  const sheetNodes = (
    <>
      {sheet === 'picker' ? (
        <QuranPickerSheet
          locale={locale}
          surahList={surahList}
          currentSurah={surah.number}
          currentView={viewMode}
          currentTarget={rangeTarget}
          onSelectRange={selectRangeFromPicker}
          onClose={() => setSheet(null)}
          labels={pickerLabels}
        />
      ) : null}
      {sheet === 'mushaf' ? (
        <QuranMushafPicker
          onClose={() => setSheet(null)}
          labels={mushafLabels}
          currentMushaf={mushafKey}
          onSelect={selectMushaf}
          currentRenderer={pageRenderer}
          onSelectDigitalKhatt={selectDigitalKhatt}
          onSelectDigitalKhattIndoPak={selectDigitalKhattIndoPak}
          onSelectQpcV4={selectQpcV4}
        />
      ) : null}
      {sheet === 'settings' ? (
        <QuranSheetShell
          title={labels.readingSettingsLabel}
          closeLabel={labels.pickerCloseLabel}
          onClose={() => setSheet(null)}
        >
          <div className="quran-reading-settings">
            <label className="quran-reading-setting">
              <span>{labels.displayFontLabel}</span>
              <select
                value={prefs.font}
                onChange={(e) => updatePrefs({ font: e.target.value as DisplayPrefs['font'] })}
              >
                <option value="system">{labels.fontSystem}</option>
                <option value="amiri">{labels.fontAmiri}</option>
                <option value="scheherazade">{labels.fontScheherazade}</option>
              </select>
            </label>
            <label className="quran-reading-setting">
              <span>
                {labels.fontSizeLabel} ({prefs.fontSize}px)
              </span>
              <input
                type="range"
                min={12}
                max={40}
                step={1}
                value={prefs.fontSize}
                onChange={(e) => updatePrefs({ fontSize: Number(e.target.value) })}
                aria-label={labels.fontSizeLabel}
              />
            </label>
            <label className="quran-reading-setting">
              <span>{labels.displayThemeLabel}</span>
              <select
                value={prefs.theme}
                onChange={(e) => updatePrefs({ theme: e.target.value as DisplayPrefs['theme'] })}
              >
                <option value="dark">{labels.themeDark}</option>
                <option value="sepia">{labels.themeSepia}</option>
                <option value="light">{labels.themeLight}</option>
                <option value="green">{labels.themeGreen}</option>
              </select>
            </label>
            <label className="quran-reading-setting quran-toggle">
              <input
                type="checkbox"
                checked={prefs.autoScroll}
                onChange={(e) => updatePrefs({ autoScroll: e.target.checked })}
              />
              {labels.autoScrollLabel}
            </label>
            <button
              type="button"
              className="quran-nav-btn quran-reading-btn"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen();
                else void requestFs(readingRef.current, () => {});
              }}
            >
              {isFullscreen ? labels.exitFullscreenLabel : labels.fullscreenLabel}
            </button>
          </div>
        </QuranSheetShell>
      ) : null}
      {sheet === 'bookmarks' ? (
        <QuranSheetShell
          title={labels.bookmarksTitle}
          closeLabel={labels.pickerCloseLabel}
          onClose={() => setSheet(null)}
        >
          {lastRead ? (
            <p className="quran-resume">
              <span>{labels.lastReadLabel}: </span>
              <Link href={lastReadHref(lastRead, locale)}>{labels.resumeReading}</Link>
            </p>
          ) : null}
          {bookmarks.length === 0 ? (
            <p className="quran-sheet-empty">{labels.bookmarksEmpty}</p>
          ) : (
            <ul className="quran-bookmark-list">
              {bookmarks.map((b) => (
                <li key={b.id} className="quran-bookmark-row">
                  <Link href={bookmarkHref(b, locale)} lang="ar" dir="rtl">
                    {b.label}
                  </Link>
                  <button
                    type="button"
                    className="quran-bookmark-star"
                    onClick={() => setFavorite(b.id, !b.favorite)}
                    aria-label={b.favorite ? labels.bookmarkUnfavorite : labels.bookmarkFavorite}
                    title={b.favorite ? labels.bookmarkUnfavorite : labels.bookmarkFavorite}
                  >
                    {b.favorite ? '★' : '☆'}
                  </button>
                  <button
                    type="button"
                    className="quran-bookmark-remove"
                    onClick={() => removeBookmark(b.id)}
                    aria-label={labels.bookmarkRemoveBtn}
                  >
                    {labels.bookmarkRemoveBtn}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </QuranSheetShell>
      ) : null}
    </>
  );

  return (
    <div
      ref={readerRef}
      className={`quran-reader quran-reader--rebuild${isPrintedPageView ? ' quran-reader--paper' : ''} ${scriptClass} ${displayFontClass(prefs.font)} ${displayThemeClass(prefs.theme)} quran-mushaf-${mushafKey.replace('/', '-')}${fallbackFs ? ' quran-fallback-fullscreen' : ''}`}
      style={{ '--quran-ayah-size': `${prefs.fontSize}px` } as React.CSSProperties}
    >
      {/* Reader rebuild (2026-11-08): component-level layout CSS —
          see READER_REBUILD_CSS above. globals.css is untouched. */}
      <style>{READER_REBUILD_CSS}</style>
      {fallbackFs ? (
        <button
          type="button"
          className="quran-fallback-exit"
          onClick={() => setFallbackFs(false)}
          aria-label={labels.exitFullscreenLabel}
        >
          ✕ {labels.exitFullscreenLabel}
        </button>
      ) : null}
      {/* Reader rebuild (2026-11-08): the big surah head (H1 32px
          mobile / 48px desktop) is gone — replaced by one compact
          sticky top bar (picker + surah steps + surah/page/juz/hizb
          chip + settings), like Tarteel's top bar. The settings
          button moved INTO the bar; the settings sheet itself is
          unchanged (same controls, same handlers). The fawasil note
          moved to a footnote below the content; the Latin surah name
          lives in the picker rows. */}
      <div className="quran-reader-topbar">
        <button
          type="button"
          className="quran-reader-topbar-btn"
          onClick={() => setSheet('picker')}
          aria-haspopup="dialog"
        >
          ☰ <span className="quran-reader-topbar-btn-text">{labels.pickerLabel}</span>
        </button>
        {!isRangeMode ? (
          <span className="quran-reader-topbar-steps">
            {surah.number > 1 ? (
              <Link
                href={`/${locale}/quran/${surah.number - 1}`}
                aria-label={labels.prevSurah}
              >
                ›
              </Link>
            ) : null}
            {surah.number < 114 ? (
              <Link
                href={`/${locale}/quran/${surah.number + 1}`}
                aria-label={labels.nextSurah}
              >
                ‹
              </Link>
            ) : null}
          </span>
        ) : null}
        <span className="quran-reader-topbar-chip">
          <span className="quran-reader-topbar-chip-title" lang="ar" dir="rtl">
            {topChipTitle}
          </span>
          {topChipMeta ? (
            <span className="quran-reader-topbar-chip-meta">{topChipMeta}</span>
          ) : null}
        </span>
        <button
          type="button"
          className="quran-settings-open-btn"
          onClick={() => setSettingsSheetOpen(true)}
          aria-expanded={settingsSheetOpen}
          aria-haspopup="dialog"
        >
          ⚙ <span className="quran-reader-topbar-btn-text">{labels.settingsSheetTitle}</span>
        </button>
      </div>
      {/* Round 7: the settings panel is ONE button + bottom sheet on
          ALL widths now (the rebuild CSS turns the wrapper into a
          sheet on desktop too — the three toolbars no longer sit
          above the mushaf). Same controls, same handlers. */}
      {settingsSheetOpen ? (
        <button
          type="button"
          className="quran-settings-backdrop"
          onClick={() => setSettingsSheetOpen(false)}
          aria-label={labels.settingsSheetClose}
        />
      ) : null}
      <div
        className={
          settingsSheetOpen
            ? 'quran-mobile-settings quran-mobile-settings-open'
            : 'quran-mobile-settings'
        }
      >
        <button
          type="button"
          className="quran-settings-close-btn"
          onClick={() => setSettingsSheetOpen(false)}
        >
          × {labels.settingsSheetClose}
        </button>
        <p className="quran-settings-group-title">{labels.settingsGroupAudio}</p>
      <div className="quran-toolbar" role="toolbar" aria-label={surah.name}>
        {reciters.length > 0 ? (
          <label className="quran-reciter">
            <span>{labels.reciterLabel}</span>
            <select
              value={reciterId}
              onChange={(e) => {
                const id = e.target.value;
                setReciterId(id);
                // Refetch the surah with the new reciter's audio.
                const url = new URL(window.location.href);
                if (id) url.searchParams.set('reciter', id);
                else url.searchParams.delete('reciter');
                window.location.href = url.toString();
              }}
            >
              {reciters.map((r) => (
                <option key={r.id} value={r.id}>
                  {reciterOptionName(r)}
                  {r.rewaya ? ` — ${r.rewaya}` : ''}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className="quran-madhhab">
          <span>{labels.madhhabLabel}</span>
          <select value={madhhab} onChange={(e) => setMadhhab(e.target.value as MadhhabId)}>
            {MADHHAB_OPTIONS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </label>

        <label className="quran-toggle">
          <input
            type="checkbox"
            checked={showTranslation}
            onChange={(e) => setShowTranslation(e.target.checked)}
          />
          {labels.showTranslation}
        </label>
        <label className="quran-toggle">
          <input
            type="checkbox"
            checked={showTafsir}
            onChange={(e) => setShowTafsir(e.target.checked)}
          />
          {labels.showTafsir}
        </label>

        <label className="quran-script">
          <span>{labels.scriptLabel}</span>
          <select value={script} onChange={(e) => setScript(e.target.value as ScriptId)}>
            <option value="uthmani">{labels.scriptUthmani}</option>
            <option value="indopak">{labels.scriptIndopak}</option>
          </select>
          <span className="quran-script-note">{labels.scriptTypefaceNote}</span>
        </label>
      </div>

      {/* Round 4 display toolbar: font / size / theme / fullscreen /
          auto-scroll — per-device localStorage over CRM defaults. */}
      <p className="quran-settings-group-title">{labels.settingsGroupDisplay}</p>
      <div className="quran-toolbar quran-display-toolbar" role="toolbar">
        <label className="quran-reciter">
          <span>{labels.displayFontLabel}</span>
          <select
            value={prefs.font}
            onChange={(e) => updatePrefs({ font: e.target.value as DisplayPrefs['font'] })}
          >
            <option value="system">{labels.fontSystem}</option>
            <option value="amiri">{labels.fontAmiri}</option>
            <option value="scheherazade">{labels.fontScheherazade}</option>
          </select>
        </label>
        <label className="quran-reciter">
          <span>
            {labels.fontSizeLabel} ({prefs.fontSize}px)
          </span>
          <input
            type="range"
            min={12}
            max={40}
            step={1}
            value={prefs.fontSize}
            onChange={(e) => updatePrefs({ fontSize: Number(e.target.value) })}
            aria-label={labels.fontSizeLabel}
          />
        </label>
        <label className="quran-reciter">
          <span>{labels.displayThemeLabel}</span>
          <select
            value={prefs.theme}
            onChange={(e) => updatePrefs({ theme: e.target.value as DisplayPrefs['theme'] })}
          >
            <option value="dark">{labels.themeDark}</option>
            <option value="sepia">{labels.themeSepia}</option>
            <option value="light">{labels.themeLight}</option>
            <option value="green">{labels.themeGreen}</option>
          </select>
        </label>
        <button type="button" className="quran-nav-btn" onClick={toggleFullscreen}>
          {isFullscreen ? labels.exitFullscreenLabel : labels.fullscreenLabel}
        </button>
        <label className="quran-toggle">
          <input
            type="checkbox"
            checked={prefs.autoScroll}
            onChange={(e) => updatePrefs({ autoScroll: e.target.checked })}
          />
          {labels.autoScrollLabel}
        </label>
        {prefs.autoScroll ? (
          <label className="quran-reciter">
            <span>{labels.autoScrollSpeedLabel}</span>
            <select
              value={prefs.autoScrollSpeed}
              onChange={(e) => updatePrefs({ autoScrollSpeed: Number(e.target.value) })}
            >
              <option value={1}>1×</option>
              <option value={2}>2×</option>
              <option value={3}>3×</option>
            </select>
          </label>
        ) : null}
        <button
          type="button"
          className="quran-nav-btn"
          onClick={() => setBookmarksOpen((v) => !v)}
          aria-expanded={bookmarksOpen}
        >
          {labels.bookmarksLabel}
          {bookmarks.length > 0 ? ` (${bookmarks.length})` : ''}
        </button>
        {/* Round 5: reading view + picker + mushaf, from the main view. */}
        <button type="button" className="quran-nav-btn quran-reading-btn" onClick={openReading}>
          {labels.readingLabel}
        </button>
        <button
          type="button"
          className="quran-nav-btn quran-reading-btn"
          onClick={() => setSheet('picker')}
          aria-haspopup="dialog"
        >
          {labels.pickerLabel}
        </button>
        <button
          type="button"
          className="quran-nav-btn quran-reading-btn"
          onClick={() => setSheet('mushaf')}
          aria-haspopup="dialog"
        >
          {labels.mushafLabel}
        </button>
      </div>

      {/* Round 4 edition selectors: CRM-enabled lists first, then the
          verified AlQuran Cloud catalogs. Texts load live through the
          existing provider mechanism — nothing is bundled here. */}
      <p className="quran-settings-group-title">{labels.settingsGroupEditions}</p>
      <div className="quran-toolbar quran-edition-toolbar" role="toolbar">
        <label className="quran-reciter">
          <span>{labels.translationEditionLabel}</span>
          <select
            value={settings.defaultTranslation ?? ''}
            onChange={(e) => navigateWithParam('translation', e.target.value || null)}
          >
            {translationOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          {settings.defaultTranslation ? (
            <code className="quran-edition-id" dir="ltr">
              {settings.defaultTranslation}
            </code>
          ) : null}
        </label>
        <label className="quran-reciter">
          <span>{labels.tafsirEditionLabel}</span>
          <select
            value={settings.defaultTafsir ?? ''}
            onChange={(e) => navigateWithParam('tafsir', e.target.value || null)}
          >
            {tafsirOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          {settings.defaultTafsir ? (
            <code className="quran-edition-id" dir="ltr">
              {settings.defaultTafsir}
            </code>
          ) : null}
        </label>
      </div>

      {/* Round 4 bookmarks panel (local only) + last-read resume. */}
      {bookmarksOpen ? (
        <section className="quran-bookmarks" aria-label={labels.bookmarksTitle}>
          <h2>{labels.bookmarksTitle}</h2>
          {lastRead ? (
            <p className="quran-resume">
              <span>{labels.lastReadLabel}: </span>
              <Link href={lastReadHref(lastRead, locale)}>{labels.resumeReading}</Link>
            </p>
          ) : null}
          {bookmarks.length === 0 ? (
            <p className="quran-mode-note">{labels.bookmarksEmpty}</p>
          ) : (
            <ul className="quran-bookmark-list">
              {bookmarks.map((b) => (
                <li key={b.id} className="quran-bookmark-row">
                  <Link href={bookmarkHref(b, locale)} lang="ar" dir="rtl">
                    {b.label}
                  </Link>
                  <button
                    type="button"
                    className="quran-bookmark-star"
                    onClick={() => setFavorite(b.id, !b.favorite)}
                    aria-label={b.favorite ? labels.bookmarkUnfavorite : labels.bookmarkFavorite}
                    title={b.favorite ? labels.bookmarkUnfavorite : labels.bookmarkFavorite}
                  >
                    {b.favorite ? '★' : '☆'}
                  </button>
                  <button
                    type="button"
                    className="quran-bookmark-remove"
                    onClick={() => removeBookmark(b.id)}
                  >
                    {labels.bookmarkRemoveBtn}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
      </div>
      {/* End of the round-7 mobile settings wrapper (toolbars +
          bookmarks panel). Search + player stay outside it. */}

      {/* Reader rebuild (2026-11-08): the standalone «فهرست قرآن»
          button is gone — the top bar's picker button opens the same
          picker (setSheet('picker')). The index page's live search
          stays the search path (round 10, unchanged). */}

      {/* Audio player bar — the waveform lives INSIDE the progress bar
          (no separate waveform row). Hidden for range LISTS (navigation,
          not reading); shown for every reading view. */}
      {showPlayer ? (
        <>
          {/* Round 7 mobile mini bar (desktop: display:none): slim
              sticky bar — photo/♪ + reciter + title + status + prev /
              play / next + a thin progress line on the top edge.
              Tapping the bar (not the buttons) expands the full player
              sheet below; the expand button covers the bar so the
              whole bar is the tap target, while the control buttons
              sit above it. Rendered only when audio exists; without
              audio the plain note below stays in flow. */}
          {canPlay ? (
            <div
              className={
                playerExpanded
                  ? 'quran-player-mini quran-player-mini-hidden'
                  : 'quran-player-mini'
              }
              role="region"
              aria-label={labels.playSurah}
              data-status={statusKey}
            >
              <div className="quran-player-mini-progress" aria-hidden="true">
                <div
                  className="quran-player-mini-progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <button
                type="button"
                className="quran-player-mini-expand"
                onClick={() => setPlayerExpanded(true)}
                aria-label={labels.playerExpandLabel}
              />
              {settings.playerShowPhoto ? (
                currentReciter?.photoUrl ? (
                  <img
                    className="quran-player-mini-photo"
                    src={currentReciter.photoUrl}
                    alt={currentReciterName ?? currentReciter.name}
                  />
                ) : (
                  <span
                    className="quran-player-mini-photo quran-reciter-photo-empty"
                    aria-hidden="true"
                  >
                    ♪
                  </span>
                )
              ) : null}
              <span className="quran-player-mini-text">
                {currentReciterName ? (
                  <span className="quran-player-mini-reciter">{currentReciterName}</span>
                ) : null}
                <span className="quran-player-mini-title" lang="ar" dir="rtl">
                  {playerTitle}
                </span>
                <span className="quran-player-mini-status" role="status">
                  {statusText}
                </span>
              </span>
              <span className="quran-player-mini-controls">
                <button
                  type="button"
                  className="quran-mini-btn"
                  onClick={() => playCurrent(-1)}
                  aria-label={labels.prevAyah}
                  disabled={!canPlay}
                >
                  ⏮
                </button>
                <button
                  type="button"
                  className="quran-mini-btn quran-mini-play"
                  onClick={readingPlayToggle}
                  aria-label={
                    statusKey === 'playing' || statusKey === 'loading'
                      ? labels.pause
                      : statusKey === 'paused'
                        ? labels.resume
                        : labels.playSurah
                  }
                >
                  {statusKey === 'playing' || statusKey === 'loading' ? '❚❚' : '▶'}
                </button>
                <button
                  type="button"
                  className="quran-mini-btn"
                  onClick={() => playCurrent(1)}
                  aria-label={labels.nextAyah}
                  disabled={!canPlay}
                >
                  ⏭
                </button>
                {/* Reader rebuild (2026-11-08): hide-text eye toggle —
                    visible in the bottom bar, not buried in settings.
                    Shown only where a mushaf page is on screen. The
                    eye is struck through while the text is hidden. */}
                {showsMushafPage ? (
                  <button
                    type="button"
                    className="quran-mini-btn"
                    onClick={() => setHideText((v) => !v)}
                    aria-pressed={hideText}
                    aria-label={hideText ? showTextLabel : hideTextLabel}
                    title={hideText ? showTextLabel : hideTextLabel}
                    style={hideText ? { textDecoration: 'line-through' } : undefined}
                  >
                    👁
                  </button>
                ) : null}
              </span>
            </div>
          ) : null}
          <div
            className={
              playerExpanded ? 'quran-player quran-player-expanded' : 'quran-player'
            }
            role="region"
            aria-label={labels.playSurah}
            data-status={statusKey}
          >
            {/* Round 7: collapse button for the mobile expanded sheet
                (desktop: display:none). */}
            <button
              type="button"
              className="quran-player-collapse-btn"
              onClick={() => setPlayerExpanded(false)}
            >
              × {labels.playerCollapseLabel}
            </button>
          {!canPlay ? (
            <p className="quran-player-note">{labels.audioUnavailable}</p>
          ) : (
            <>
              <div className="quran-player-meta">
                {settings.playerShowPhoto ? (
                  currentReciter?.photoUrl ? (
                    <img
                      className="quran-reciter-photo"
                      src={currentReciter.photoUrl}
                      alt={currentReciterName ?? currentReciter.name}
                    />
                  ) : (
                    <span className="quran-reciter-photo quran-reciter-photo-empty" aria-hidden="true">
                      ♪
                    </span>
                  )
                ) : null}
                {currentReciterName ? (
                  <span className="quran-player-reciter">{currentReciterName}</span>
                ) : null}
                <span className="quran-player-surah" lang="ar" dir="rtl">
                  {playerTitle}
                </span>
              </div>
              <div className="quran-player-controls">
                <button
                  type="button"
                  className="quran-step-btn"
                  onClick={() => playCurrent(-1)}
                  aria-label={labels.prevAyah}
                  disabled={!canPlay}
                >
                  ⏮
                </button>
                {statusKey === 'playing' || statusKey === 'loading' ? (
                  <button type="button" className="quran-play-btn" onClick={pause} aria-label={labels.pause}>
                    ❚❚
                  </button>
                ) : statusKey === 'paused' ? (
                  <button type="button" className="quran-play-btn" onClick={resume} aria-label={labels.resume}>
                    ▶
                  </button>
                ) : (
                  <button
                    type="button"
                    className="quran-play-btn"
                    onClick={() => {
                      if (isRangeMode) playIndex(0);
                      else playIndex(highlightAyah ? highlightAyah - 1 : 0);
                    }}
                    aria-label={labels.playSurah}
                  >
                    ▶
                  </button>
                )}
                <button
                  type="button"
                  className="quran-step-btn"
                  onClick={() => playCurrent(1)}
                  aria-label={labels.nextAyah}
                  disabled={!canPlay}
                >
                  ⏭
                </button>
                <button type="button" className="quran-stop-btn" onClick={stop} aria-label={labels.stop}>
                  ■
                </button>
                <div
                  className="quran-progress"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progressPct)}
                  onClick={onSeekBarClick}
                >
                  <QuranWaveform
                    getAudioElement={getAudioElement}
                    getAudioContext={getAudioContext}
                    ctxState={ctxState}
                    playing={playing}
                    progressPct={progressPct}
                    label={labels.waveformLabel}
                    style={settings.waveformStyle}
                  />
                </div>
              </div>
              <div className="quran-player-times" dir="ltr">
                {/* Round 7: visible status (mobile; desktop keeps the
                    old times row exactly — see CSS). */}
                <span className="quran-player-status" role="status" dir="auto">
                  {statusText}
                </span>
                <span>
                  {formatTime(state.currentTime)} /{' '}
                  {state.duration > 0
                    ? formatTime(state.duration)
                    : surahDuration !== null
                      ? formatTime(surahDuration)
                      : '–'}
                </span>
                {surahDuration !== null ? (
                  // Round 7: the total is the SECTION total, labelled
                  // with the section itself — a page total must never
                  // read as a surah total. Ground truth 2026-11-02
                  // (ffprobe on the real Alafasy files): page 566's
                  // 18 ayahs sum to 173.57s = 2:53, so the shown 2:53
                  // was CORRECT; only the display misled (0:00 / –).
                  <span dir="auto">
                    {totalLabel}
                    {rangeTitle ? ` (${rangeTitle})` : ''}: {formatTime(surahDuration)}
                  </span>
                ) : null}
              </div>
              <div className="quran-player-settings">
                <label className="quran-speed">
                  <span>{labels.speedLabel}</span>
                  <select
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    aria-label={labels.speedLabel}
                  >
                    {PLAYBACK_SPEEDS.map((s) => (
                      <option key={s} value={s}>
                        {s}×
                      </option>
                    ))}
                  </select>
                </label>
                <label className="quran-speed">
                  <span>{labels.repeatLabel}</span>
                  <select
                    value={repeatMode}
                    onChange={(e) => {
                      const m = e.target.value as 'off' | 'ayah' | 'surah';
                      setRepeatMode(m);
                      updatePrefs({ repeat: m });
                    }}
                    aria-label={labels.repeatLabel}
                  >
                    <option value="off">{labels.repeatOff}</option>
                    <option value="ayah">{labels.repeatAyah}</option>
                    <option value="surah">{labels.repeatSurah}</option>
                  </select>
                </label>
                <label className="quran-volume">
                  <span>{labels.volumeLabel}</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label={labels.volumeLabel}
                  />
                </label>
              </div>
              {state.status === 'error' ? (
                <p className="quran-player-note" role="alert">
                  {state.error === 'audio_missing' ? labels.audioUnavailable : labels.audioFailed}
                </p>
              ) : null}
            </>
          )}
        </div>
        </>
      ) : null}

      {/* Round 10: the main-view Bismillah header and the
          mode-switcher pills are removed (user-locked 2026-11-03).
          The range-group Bismillah inside the reading view below is
          untouched, as is the strip logic — ayah texts are unchanged. */}

      {/* ---- Range LISTS (target null) ---- */}
      {isRangeMode && rangeTarget === null ? (
        <>
          <h2 className="quran-range-list-title">{listTitle}</h2>
          {rangeKind === 'page' ? (
            <form
              className="quran-page-jump"
              onSubmit={(e) => {
                e.preventDefault();
                submitPageJump();
              }}
            >
              <label>
                <span>{labels.pageJumpLabel}</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={pageJump}
                  onChange={(e) => {
                    setPageJump(e.target.value);
                    setPageJumpError(false);
                  }}
                  aria-label={labels.pageJumpLabel}
                />
              </label>
              <button type="submit">{labels.pageJumpButton}</button>
              {pageJumpError ? (
                <p className="quran-page-jump-error" role="alert">
                  {labels.pageJumpOutOfRange.replace('%max%', '604')}
                </p>
              ) : null}
            </form>
          ) : null}
          {!listEntries ? (
            <p className="quran-mode-note">{labels.rangeLoading}</p>
          ) : (
            <>
              <div className="quran-list-tools" role="toolbar">
                <label>
                  <span>{labels.listFilterLabel}</span>
                  <input
                    type="search"
                    value={listQuery}
                    onChange={(e) => setListQuery(e.target.value)}
                    placeholder={labels.listFilterPlaceholder}
                    aria-label={labels.listFilterLabel}
                  />
                </label>
                <label>
                  <span>{labels.listSortLabel}</span>
                  <select
                    value={listSort}
                    onChange={(e) => setListSort(e.target.value as 'asc' | 'desc')}
                    aria-label={labels.listSortLabel}
                  >
                    <option value="asc">{labels.listSortAsc}</option>
                    <option value="desc">{labels.listSortDesc}</option>
                  </select>
                </label>
              </div>
              {filteredListEntries && filteredListEntries.length === 0 ? (
                <p className="quran-mode-note">{searchLabels.noResults}</p>
              ) : null}
            <ol className="quran-range-list">
              {(filteredListEntries ?? []).map((entry) => (
                <li key={entry.n}>
                  <button
                    type="button"
                    className="quran-range-row"
                    onClick={() => setRangeTarget(entry.n)}
                  >
                    <span className="quran-range-row-num">
                      {rangeNavLabel.replace('%n%', String(entry.n))}
                    </span>
                    <span className="quran-range-row-ref" lang="ar" dir="rtl">
                      {surahNameAr(entry.surah)} · {entry.ayah}
                    </span>
                    <span className="quran-range-row-text" lang="ar" dir="rtl">
                      {entry.text}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            </>
          )}
        </>
      ) : null}

      {/* ---- Range READING (target set) ---- */}
      {isRangeMode && rangeTarget !== null ? (
        <>
          {/* Reader rebuild (2026-11-08): the range nav moved BELOW
              the mushaf (see below) — nothing above the page except
              the compact top bar, so the first line starts high and
              the fixed player cannot cover it on plain pages. */}
          {viewMode === 'page' && mushafKey !== DEFAULT_SVG_MUSHAF ? (
            <>
              {/* Round 6, non-Hafs page: the page is its OWN mushaf's
              SVG — the Hafs pipeline (boundaries, exact lines, API
              text) is never consulted for it, so no Hafs content can
              leak under another key. The header's surah comes from
              the page's own ayah list; juz/hizb are omitted (this
              mushaf's per-page juz/hizb is not in the data used). */}
              <ReaderPageFlipZone {...inlineZoneProps}>
              <QuranMushafPage
                groups={[]}
                exactLines={null}
                pageNumber={rangeTarget}
                juz={null}
                hizb={null}
                headerSurah=""
                headerSurahTemplate={labels.mushafHeaderSurah}
                pageCurrent={labels.pageCurrent}
                juzCurrent={labels.juzCurrent}
                hizbCurrent={labels.hizbCurrent}
                bismillah={labels.bismillah}
                scriptClass={scriptClass}
                playingKey={null}
                highlightKey={svgSelectedKey}
                hideText={hideText}
                onPlayAyah={() => {}}
                svgPage
                pageRenderer={pageRenderer}
                mushafKey={mushafKey}
                resolveSurahName={surahNameAr}
                onSelectAyah={handleNonHafsTap}
                svgFallbackNote={labels.svgFallbackNote}
                svgUnavailableNote={labels.svgUnavailableNote}
              />
              </ReaderPageFlipZone>
            </>
          ) : rangeLoading ||
            !rangeGroups ||
            ((viewMode === 'juz' || viewMode === 'hizb') &&
              (displayPage === null || !displayPageGroups)) ? (
            <p className="quran-mode-note">{rangeError ? labels.rangeFailed : labels.rangeLoading}</p>
          ) : viewMode === 'page' || viewMode === 'juz' || viewMode === 'hizb' ? (
            <>
              {viewMode === 'juz' && displayPage !== null && juzPagesList.length > 0 ? (
                <div className="quran-mode-nav">
                  <button
                    type="button"
                    onClick={() => {
                      const i = juzPagesList.indexOf(displayPage);
                      if (i > 0) setJuzPage(juzPagesList[i - 1]);
                    }}
                    disabled={juzPagesList.indexOf(displayPage) <= 0}
                    aria-label={labels.prevPage}
                  >
                    {labels.prevPage}
                  </button>
                  <span>
                    {labels.juzPageOf
                      .replace('%current%', String(juzPagesList.indexOf(displayPage) + 1))
                      .replace('%total%', String(juzPagesList.length))}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const i = juzPagesList.indexOf(displayPage);
                      if (i >= 0 && i < juzPagesList.length - 1) setJuzPage(juzPagesList[i + 1]);
                    }}
                    disabled={juzPagesList.indexOf(displayPage) >= juzPagesList.length - 1}
                    aria-label={labels.nextPage}
                  >
                    {labels.nextPage}
                  </button>
                </div>
              ) : null}
              {viewMode === 'hizb' && displayPage !== null && hizbPagesList.length > 0 ? (
                <div className="quran-mode-nav">
                  <button
                    type="button"
                    onClick={() => {
                      const i = hizbPagesList.indexOf(displayPage);
                      if (i > 0) setHizbPage(hizbPagesList[i - 1]);
                    }}
                    disabled={hizbPagesList.indexOf(displayPage) <= 0}
                    aria-label={labels.prevPage}
                  >
                    {labels.prevPage}
                  </button>
                  <span>
                    {labels.readingPageOf
                      .replace('%current%', String(hizbPagesList.indexOf(displayPage) + 1))
                      .replace('%total%', String(hizbPagesList.length))}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const i = hizbPagesList.indexOf(displayPage);
                      if (i >= 0 && i < hizbPagesList.length - 1) setHizbPage(hizbPagesList[i + 1]);
                    }}
                    disabled={hizbPagesList.indexOf(displayPage) >= hizbPagesList.length - 1}
                    aria-label={labels.nextPage}
                  >
                    {labels.nextPage}
                  </button>
                </div>
              ) : null}
              <ReaderPageFlipZone {...inlineZoneProps}>
              <QuranMushafPage
                groups={displayPageGroups ?? rangeGroups}
                exactLines={exactLines}
                pageNumber={displayPage ?? rangeTarget}
                // Round 11: under a non-Hafs key the header's juz/hizb
                // come from the Hafs boundaries, so they are omitted
                // (same rule as the non-Hafs page branch); the surah
                // part already comes from the page's own ayah list.
                juz={mushafKey !== DEFAULT_SVG_MUSHAF ? null : pageMeta.juz}
                hizb={mushafKey !== DEFAULT_SVG_MUSHAF ? null : pageHizb}
                headerSurah={(displayPageGroups ?? rangeGroups)[
                  (displayPageGroups ?? rangeGroups).length - 1
                ]?.surahNameAr ?? ''}
                headerSurahTemplate={labels.mushafHeaderSurah}
                pageCurrent={labels.pageCurrent}
                juzCurrent={labels.juzCurrent}
                hizbCurrent={labels.hizbCurrent}
                bismillah={labels.bismillah}
                scriptClass={scriptClass}
                // Round 11: under a non-Hafs key no Hafs audio plays
                // from this page (taps only highlight + show the
                // ayah's own edition text, like the page branch).
                playingKey={mushafKey !== DEFAULT_SVG_MUSHAF ? null : playingKey}
                onPlayAyah={
                  mushafKey !== DEFAULT_SVG_MUSHAF
                    ? () => {}
                    : (sn, d) => {
                        const idx = playMap.get(`${sn}:${d.standardNumber}`);
                        if (idx !== undefined) playIndex(idx);
                      }
                }
                onPlayLine={(sn, an) => {
                  const idx = playMap.get(`${sn}:${an}`);
                  if (idx !== undefined) playIndex(idx);
                }}
                // Round 11: page, juz AND hizb all show the real
                // printed SVG page, one page at a time — so the old
                // "20 scrolling SVG pages" trap does not apply here
                // (that warning was about rendering a whole juz of
                // pages at once; the juz/hizb views page through
                // one SVG at a time, exactly like page view).
                svgPage
                pageRenderer={pageRenderer}
                mushafKey={mushafKey}
                // Phase 3 (hifz redesign): the V2 text page's own
                // prev/next/jump row navigates by page number, so it
                // is only wired in page view — in juz/hizb views the
                // reader's own range navigation owns paging.
                onNavigatePage={
                  viewMode === 'page' ? (p: number) => setRangeTarget(p) : undefined
                }
                hideText={hideText}
                resolveSurahName={surahNameAr}
                highlightKey={
                  mushafKey !== DEFAULT_SVG_MUSHAF ? svgSelectedKey : (svgSelectedKey ?? playingKey)
                }
                onSelectAyah={mushafKey !== DEFAULT_SVG_MUSHAF ? handleNonHafsTap : playSvgAyah}
                svgFallbackNote={labels.svgFallbackNote}
                svgUnavailableNote={labels.svgUnavailableNote}
              />
              </ReaderPageFlipZone>
            </>
          ) : (
            <div className="ayah-list">
              {rangeGroups.map((group) => (
                <div key={group.surahNumber} className="quran-range-surah-block">
                  {group.bismillahHeader ? (
                    <p className="quran-bismillah" lang="ar" dir="rtl">
                      {labels.bismillah}
                    </p>
                  ) : null}
                  {group.items.map((d) => {
                    const key = `${group.surahNumber}:${d.standardNumber}`;
                    const isPlayingCard = playingKey === key;
                    return (
                      <div key={key} id={`range-${group.surahNumber}-${d.standardNumber}`}>
                        <AyahCard
                          ayah={d.ayah}
                          surahNumber={group.surahNumber}
                          highlighted={
                            isPlayingCard ||
                            (initialAyah !== null &&
                              group.surahNumber === surah.number &&
                              d.standardNumber === initialAyah)
                          }
                          wordIndex={
                            isPlayingCard ? wordIndexForCard(d, state.wordIndex) : -1
                          }
                          showTranslation={showTranslation}
                          showTafsir={showTafsir}
                          isCurrent={isPlayingCard && playing}
                          labels={labels}
                          ayahHref={ayahLink(group.surahNumber, d.standardNumber)}
                          sajdaTitle={
                            isSajda(group.surahNumber, d.standardNumber, madhhab)
                              ? sajdaTitle
                              : null
                          }
                          idPrefix={`r${group.surahNumber}-`}
                          notes={
                            <>
                              <AyahNotes
                                surah={group.surahNumber}
                                ayahNumber={d.standardNumber}
                                locale={locale}
                                labels={labels}
                                onPlayAyah={() => {
                                  const idx = playMap.get(key);
                                  if (idx !== undefined) playIndex(idx);
                                }}
                                canPlay={Boolean(d.ayah.audioUrl)}
                              />
                              <button
                                type="button"
                                className="quran-bookmark-btn"
                                onClick={() =>
                                  toggleBookmark({
                                    id: ayahBookmarkId(group.surahNumber, d.standardNumber),
                                    kind: 'ayah',
                                    surah: group.surahNumber,
                                    ayah: d.standardNumber,
                                    page: null,
                                    mushaf: DEFAULT_SVG_MUSHAF,
                                    label: `${group.surahNameAr} · ${d.standardNumber}`,
                                    favorite: false,
                                    createdAt: Date.now(),
                                  })
                                }
                                aria-label={
                                  bookmarkIds.has(ayahBookmarkId(group.surahNumber, d.standardNumber))
                                    ? labels.bookmarkRemove
                                    : labels.bookmarkAyah
                                }
                                title={
                                  bookmarkIds.has(ayahBookmarkId(group.surahNumber, d.standardNumber))
                                    ? labels.bookmarkRemove
                                    : labels.bookmarkAyah
                                }
                              >
                                {bookmarkIds.has(ayahBookmarkId(group.surahNumber, d.standardNumber))
                                  ? '★'
                                  : '☆'}
                              </button>
                            </>
                          }
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
          {/* Reader rebuild (2026-11-08): range nav lives here now,
              below the mushaf — same buttons, same handlers. */}
          <div className="quran-mode-nav">
            <button type="button" onClick={() => setRangeTarget(null)}>
              {labels.backToList}
            </button>
            <span>
              {rangeTarget !== null ? rangeNavLabel.replace('%n%', String(rangeTarget)) : ''}
            </span>
            {displayPage !== null ? (
              // Round 11: range page bookmarks record the displayed
              // mushaf — page, juz and hizb all show that mushaf's
              // SVG now, so DEFAULT_SVG_MUSHAF is no longer right
              // for juz/hizb. (For Hafs the key IS the default, so
              // Hafs bookmarks are unchanged.)
              <button
                type="button"
                className="quran-bookmark-btn"
                onClick={() =>
                  toggleBookmark({
                    id: pageBookmarkId(
                      displayPage,
                      mushafKey,
                    ),
                    kind: 'page',
                    surah: surah.number,
                    ayah: null,
                    page: displayPage,
                    mushaf: mushafKey,
                    label: labels.pageCurrent.replace('%n%', String(displayPage)),
                    favorite: false,
                    createdAt: Date.now(),
                  })
                }
                aria-label={
                  bookmarkIds.has(
                    pageBookmarkId(
                      displayPage,
                      mushafKey,
                    ),
                  )
                    ? labels.bookmarkRemove
                    : labels.bookmarkPage
                }
                title={
                  bookmarkIds.has(
                    pageBookmarkId(
                      displayPage,
                      mushafKey,
                    ),
                  )
                    ? labels.bookmarkRemove
                    : labels.bookmarkPage
                }
              >
                {bookmarkIds.has(
                  pageBookmarkId(
                    displayPage,
                    mushafKey,
                  ),
                )
                  ? '★'
                  : '☆'}
              </button>
            ) : null}
            <span className="quran-range-nav-steps">
              <button
                type="button"
                onClick={() => setRangeTarget(Math.max(1, rangeTarget - 1))}
                disabled={rangeTarget <= 1}
                aria-label={rangePrevLabel}
              >
                {rangePrevLabel}
              </button>
              <button
                type="button"
                onClick={() => setRangeTarget(Math.min(rangeCount, rangeTarget + 1))}
                disabled={rangeTarget >= rangeCount}
                aria-label={rangeNextLabel}
              >
                {rangeNextLabel}
              </button>
            </span>
          </div>
          {/* Round 11: the non-Hafs tap panel is shared by
             page, juz and hizb views — it used to live inside
             the page-only branch. It renders in the same spot
             (directly after the page) for every range mode. */}
          {nonHafsSelected ? (
            <div className="quran-svg-refpanel">
              <p className="quran-svg-refpanel-ref" lang="ar" dir="rtl">
                {mushafLabelFor(mushafKey)} · {surahNameAr(nonHafsSelected.surah)} ·{' '}
                {nonHafsSelected.ayah}
              </p>
              {nonHafsText === undefined ? (
                <p className="quran-mode-note">{labels.rangeLoading}</p>
              ) : nonHafsText ? (
                <div className="quran-svg-refpanel-text">
                  <span className="ayah-sub-label">{labels.svgEditionTextLabel}</span>
                  <p lang="ar" dir="rtl">
                    {nonHafsText}
                  </p>
                </div>
              ) : null}
          <p className="quran-svg-refpanel-note">{labels.svgRefPanelNote}</p>
              <button
                type="button"
                className="quran-bookmark-btn"
                onClick={() =>
                  toggleBookmark({
                    id: ayahBookmarkId(
                      nonHafsSelected.surah,
                      nonHafsSelected.ayah,
                      mushafKey,
                    ),
                    kind: 'ayah',
                    surah: nonHafsSelected.surah,
                    ayah: nonHafsSelected.ayah,
                    page: nonHafsSelected.page,
                    mushaf: mushafKey,
                    label: `${mushafLabelFor(mushafKey)} · ${surahNameAr(nonHafsSelected.surah)} · ${nonHafsSelected.ayah}`,
                    favorite: false,
                    createdAt: Date.now(),
                  })
                }
                aria-label={
                  bookmarkIds.has(
                    ayahBookmarkId(nonHafsSelected.surah, nonHafsSelected.ayah, mushafKey),
                  )
                    ? labels.bookmarkRemove
                    : labels.bookmarkAyah
                }
                title={
                  bookmarkIds.has(
                    ayahBookmarkId(nonHafsSelected.surah, nonHafsSelected.ayah, mushafKey),
                  )
                    ? labels.bookmarkRemove
                    : labels.bookmarkAyah
                }
              >
                {bookmarkIds.has(
                  ayahBookmarkId(nonHafsSelected.surah, nonHafsSelected.ayah, mushafKey),
                )
                  ? '★'
                  : '☆'}
              </button>
            </div>
          ) : null}
        </>
      ) : null}

      {/* ---- Surah / ayah modes ---- */}
      {!isRangeMode ? (
        <>
          {viewMode === 'ayah' && visible.length > 0 ? (
            <div className="quran-mode-nav">
              <button
                type="button"
                onClick={() => setFocusedDisplayIdx(clampedFocused - 1)}
                disabled={clampedFocused <= 0}
                aria-label={labels.prevAyah}
              >
                {labels.prevAyah}
              </button>
              <span>
                {labels.ayahOf
                  .replace('%current%', String(visible[clampedFocused].displayNumber))
                  .replace('%total%', String(visible.length))}
              </span>
              <button
                type="button"
                className="quran-bookmark-btn"
                onClick={() =>
                  toggleBookmark({
                    id: ayahBookmarkId(surah.number, visible[clampedFocused].standardNumber),
                    kind: 'ayah',
                    surah: surah.number,
                    ayah: visible[clampedFocused].standardNumber,
                    page: null,
                    mushaf: DEFAULT_SVG_MUSHAF,
                    label: `${surah.nameAr} · ${visible[clampedFocused].standardNumber}`,
                    favorite: false,
                    createdAt: Date.now(),
                  })
                }
                aria-label={
                  bookmarkIds.has(ayahBookmarkId(surah.number, visible[clampedFocused].standardNumber))
                    ? labels.bookmarkRemove
                    : labels.bookmarkAyah
                }
                title={
                  bookmarkIds.has(ayahBookmarkId(surah.number, visible[clampedFocused].standardNumber))
                    ? labels.bookmarkRemove
                    : labels.bookmarkAyah
                }
              >
                {bookmarkIds.has(ayahBookmarkId(surah.number, visible[clampedFocused].standardNumber))
                  ? '★'
                  : '☆'}
              </button>
              <button
                type="button"
                onClick={() => setFocusedDisplayIdx(clampedFocused + 1)}
                disabled={clampedFocused >= visible.length - 1}
                aria-label={labels.nextAyah}
              >
                {labels.nextAyah}
              </button>
            </div>
          ) : null}

          {viewMode === 'ayah' && focusedAyah ? (
            ayahPageLoading || displayPage === null || !displayPageGroups ? (
              <p className="quran-mode-note">
                {ayahPageError ? labels.rangeFailed : labels.rangeLoading}
              </p>
            ) : mushafKey !== DEFAULT_SVG_MUSHAF ? (
              // Round 6: the ayah view is a Hafs-text view (focused
              // ayah + its page). Under a non-Hafs key, the page
              // containing a Hafs ayah needs the ayah-number map,
              // which is not wired yet — so NO page is shown here
              // rather than a Hafs page under another key. The
              // printed-page views (page + reading) carry the key.
              <p className="quran-svg-fallback-note" role="note">
                {labels.svgNonHafsAyahNote}
              </p>
            ) : (
              <>
                <ReaderPageFlipZone {...inlineZoneProps}>
                <QuranMushafPage
                  groups={displayPageGroups}
                  exactLines={exactLines}
                  pageNumber={displayPage}
                  juz={pageMeta.juz}
                  hizb={pageHizb}
                  headerSurah={displayPageGroups[displayPageGroups.length - 1]?.surahNameAr ?? ''}
                  headerSurahTemplate={labels.mushafHeaderSurah}
                  pageCurrent={labels.pageCurrent}
                  juzCurrent={labels.juzCurrent}
                  hizbCurrent={labels.hizbCurrent}
                  bismillah={labels.bismillah}
                  scriptClass={scriptClass}
                  playingKey={playingKey}
                  highlightKey={`${surah.number}:${focusedAyah.standardNumber}`}
                  linesClickable={false}
                  hideText={hideText}
                  onPlayAyah={(sn, d) => {
                    const idx = playMap.get(`${sn}:${d.standardNumber}`);
                    if (idx !== undefined) playIndex(idx);
                  }}
                  onPlayLine={(sn, an) => {
                    const idx = playMap.get(`${sn}:${an}`);
                    if (idx !== undefined) playIndex(idx);
                  }}
                  // Round 6: the ayah view's page is the real printed
                  // SVG page; tapping a polygon moves the focus (and
                  // the translation/tafsir panel below) to that ayah
                  // when it belongs to the entry surah.
                  svgPage
                  mushafKey={mushafKey}
                  resolveSurahName={surahNameAr}
                  onSelectAyah={(sn, an) => {
                    if (sn !== surah.number) return;
                    const idx = visible.findIndex((d) => d.standardNumber === an);
                    if (idx >= 0) setFocusedDisplayIdx(idx);
                  }}
                  svgFallbackNote={labels.svgFallbackNote}
                  svgUnavailableNote={labels.svgUnavailableNote}
                />
                </ReaderPageFlipZone>
                {(() => {
                  const sajda = isSajda(surah.number, focusedAyah.standardNumber, madhhab)
                    ? sajdaTitle
                    : null;
                  const hasTr = showTranslation && focusedAyah.ayah.translation;
                  const hasTf = showTafsir && focusedAyah.ayah.tafsir;
                  if (!sajda && !hasTr && !hasTf) return null;
                  return (
                    <div className="quran-ayah-panel">
                      {sajda ? <p className="quran-ayah-sajda">{sajda}</p> : null}
                      {hasTr ? (
                        <div className="ayah-translation">
                          <span className="ayah-sub-label">{labels.translationLabel}</span>
                          <p dir="auto">{focusedAyah.ayah.translation}</p>
                        </div>
                      ) : null}
                      {hasTf ? (
                        <details className="ayah-tafsir">
                          <summary>{labels.tafsirLabel}</summary>
                          <p>{focusedAyah.ayah.tafsir}</p>
                        </details>
                      ) : null}
                    </div>
                  );
                })()}
              </>
            )
          ) : (
            <div className="ayah-list">
              {modeAyahs.map((d) => (
                <AyahCard
                  key={d.displayNumber}
                  ayah={d.ayah}
                  surahNumber={surah.number}
                  highlighted={state.ayahIndex === d.standardIndex || highlightAyah === d.standardNumber}
                  wordIndex={
                    state.ayahIndex === d.standardIndex ? wordIndexForCard(d, state.wordIndex) : -1
                  }
                  showTranslation={showTranslation}
                  showTafsir={showTafsir}
                  isCurrent={state.ayahIndex === d.standardIndex && playing}
                  labels={labels}
                  ayahHref={ayahLink(surah.number, d.standardNumber)}
                  sajdaTitle={isSajda(surah.number, d.standardNumber, madhhab) ? sajdaTitle : null}
                  notes={
                    <>
                      <AyahNotes
                        surah={surah.number}
                        ayahNumber={d.standardNumber}
                        locale={locale}
                        labels={labels}
                        onPlayAyah={() => playIndex(d.standardIndex)}
                        canPlay={Boolean(d.ayah.audioUrl)}
                      />
                      <button
                        type="button"
                        className="quran-bookmark-btn"
                        onClick={() =>
                          toggleBookmark({
                            id: ayahBookmarkId(surah.number, d.standardNumber),
                            kind: 'ayah',
                            surah: surah.number,
                            ayah: d.standardNumber,
                            page: null,
                            mushaf: DEFAULT_SVG_MUSHAF,
                            label: `${surah.nameAr} · ${d.standardNumber}`,
                            favorite: false,
                            createdAt: Date.now(),
                          })
                        }
                        aria-label={
                          bookmarkIds.has(ayahBookmarkId(surah.number, d.standardNumber))
                            ? labels.bookmarkRemove
                            : labels.bookmarkAyah
                        }
                        title={
                          bookmarkIds.has(ayahBookmarkId(surah.number, d.standardNumber))
                            ? labels.bookmarkRemove
                            : labels.bookmarkAyah
                        }
                      >
                        {bookmarkIds.has(ayahBookmarkId(surah.number, d.standardNumber)) ? '★' : '☆'}
                      </button>
                    </>
                  }
                />
              ))}
            </div>
          )}
        </>
      ) : null}

      {/* Reader rebuild (2026-11-08): the fawasil note moved out of
          the removed big head into this footnote (surah/ayah modes
          only — range views never showed it). */}
      {!isRangeMode ? (
        <p className="quran-reader-fawasil">
          {fawasilLine}
          {fawasilFallbackLine ? ` · ${fawasilFallbackLine}` : ''}
        </p>
      ) : null}

      {/* ---- Round 5: fullscreen reading view ---- */}
      {readingOpen
        ? createPortal(
            <div
              ref={readingRef}
              // Round 11: the portal lives on document.body, outside
              // the reader root, so it carries the mushaf class
              // itself — otherwise the fallback text lines would
              // miss the edition's font (see the round-6 rules).
              className={`quran-reading quran-mushaf-${mushafKey.replace('/', '-')}`}
              role="dialog"
              aria-modal="true"
              aria-label={labels.readingLabel}
            >
              <div className="quran-reading-top">
                <span className="quran-reading-top-page" lang="ar" dir="rtl">
                  {readingPage !== null
                    ? labels.pageCurrent.replace(
                        '%n%',
                        facingPage !== null
                          ? `${toArabicIndicDigits(readingPage)}–${toArabicIndicDigits(facingPage)}`
                          : toArabicIndicDigits(readingPage),
                      )
                    : ''}
                </span>
                <span className="quran-reading-top-surah" lang="ar" dir="rtl">
                  {readingFirstSurahName}
                </span>
                <span className="quran-reading-top-range">
                  <span lang="ar" dir="rtl">
                    {[
                      readingMeta.juz !== null
                        ? labels.juzCurrent.replace('%n%', toArabicIndicDigits(readingMeta.juz))
                        : null,
                      readingHizb !== null
                        ? labels.hizbCurrent.replace('%n%', toArabicIndicDigits(readingHizb))
                        : null,
                    ]
                      .filter((x): x is string => x !== null)
                      .join(' · ')}
                  </span>
                  <button
                    type="button"
                    className="quran-reading-exit"
                    onClick={closeReading}
                    aria-label={labels.exitReadingLabel}
                  >
                    ✕ <span className="quran-reading-exit-text">{labels.exitReadingLabel}</span>
                  </button>
                </span>
              </div>
              <div className="quran-reading-scroll">
                <div className="quran-reading-pagenav">
                  <button
                    type="button"
                    onClick={() =>
                      readingPage !== null &&
                      setReadingPage(Math.max(1, readingPage - pageStep))
                    }
                    disabled={readingPage === null || readingPage <= 1}
                    aria-label={labels.prevPage}
                  >
                    {labels.prevPage}
                  </button>
                  <span>
                    {readingPage !== null
                      ? labels.readingPageOf
                          .replace(
                            '%current%',
                            facingPage !== null
                              ? `${toArabicIndicDigits(readingPage)}–${toArabicIndicDigits(facingPage)}`
                              : toArabicIndicDigits(readingPage),
                          )
                          .replace('%total%', toArabicIndicDigits(RANGE_COUNTS.page))
                      : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSpreadOverride(!spreadOn)}
                    aria-pressed={spreadOn}
                    aria-label={labels.readingSpread}
                  >
                    {labels.readingSpread}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanelOpen((v) => !v)}
                    aria-pressed={panelOpen}
                    aria-label={labels.readingPanel}
                  >
                    {labels.readingPanel}
                  </button>
                  <span className="quran-reading-keys-hint">{labels.readingKeysHint}</span>
                  <button
                    type="button"
                    className="quran-reading-bookmark"
                    onClick={() => {
                      if (readingPage === null) return;
                      toggleBookmark({
                        id: pageBookmarkId(readingPage, mushafKey),
                        kind: 'page',
                        surah: surah.number,
                        ayah: null,
                        page: readingPage,
                        mushaf: mushafKey,
                        label: labels.pageCurrent.replace('%n%', String(readingPage)),
                        favorite: false,
                        createdAt: Date.now(),
                      });
                    }}
                    aria-label={
                      readingPage !== null && bookmarkIds.has(pageBookmarkId(readingPage, mushafKey))
                        ? labels.bookmarkRemove
                        : labels.bookmarkPage
                    }
                    title={
                      readingPage !== null && bookmarkIds.has(pageBookmarkId(readingPage, mushafKey))
                        ? labels.bookmarkRemove
                        : labels.bookmarkPage
                    }
                  >
                    {readingPage !== null && bookmarkIds.has(pageBookmarkId(readingPage, mushafKey))
                      ? '★'
                      : '☆'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      readingPage !== null &&
                      setReadingPage(Math.min(RANGE_COUNTS.page, readingPage + pageStep))
                    }
                    disabled={
                      readingPage === null ||
                      readingPage >= RANGE_COUNTS.page - (spreadOn && readingPage % 2 === 1 ? 1 : 0)
                    }
                    aria-label={labels.nextPage}
                  >
                    {labels.nextPage}
                  </button>
                </div>
                {readingLoading || !readingGroups ? (
                  <p className="quran-mode-note">
                    {readingError ? labels.rangeFailed : labels.rangeLoading}
                  </p>
                ) : (
                  <div className="quran-reading-body">
                    <div className="quran-reading-main">
                      {facingPageElement ? (
                        <ReaderPageFlipZone
                          {...overlayZoneProps}
                          sceneClassName="page-flip-scene--spread"
                        >
                          <div className="mushaf-book-spread" lang="ar" dir="rtl">
                            <div className="quran-reading-spread">
                              {readingPageElement}
                              {facingPageElement}
                            </div>
                          </div>
                        </ReaderPageFlipZone>
                      ) : (
                        <ReaderPageFlipZone {...overlayZoneProps}>
                          {readingPageElement}
                        </ReaderPageFlipZone>
                      )}
                    </div>
                    {panelOpen ? (
                      <aside
                        className="quran-reading-panel"
                        aria-label={labels.readingPanel}
                      >
                        <h4>{labels.readingPanel}</h4>
                        {readingGroups.flatMap((g) =>
                          g.items.map((d) =>
                            d.ayah.translation ? (
                              <p
                                key={`${g.surahNumber}:${d.standardNumber}`}
                                className="quran-reading-panel-ayah"
                                dir="auto"
                              >
                                <span className="quran-reading-panel-ref">
                                  {g.surahNumber}:{d.standardNumber}{' '}
                                </span>
                                {d.ayah.translation}
                              </p>
                            ) : null,
                          ),
                        )}
                      </aside>
                    ) : null}
                  </div>
                )}
              </div>
              <div className="quran-reading-bottom" role="toolbar" aria-label={labels.readingLabel}>
                <button
                  type="button"
                  className="quran-reading-bar-btn quran-reading-play"
                  onClick={readingPlayToggle}
                  disabled={!canPlay}
                  aria-label={
                    statusKey === 'playing' || statusKey === 'loading'
                      ? labels.pause
                      : statusKey === 'paused'
                        ? labels.resume
                        : labels.playSurah
                  }
                >
                  {statusKey === 'playing' || statusKey === 'loading' ? '❚❚' : '▶'}
                </button>
                <button
                  type="button"
                  className="quran-reading-bar-btn"
                  onClick={() => setSheet('picker')}
                  aria-haspopup="dialog"
                >
                  {labels.pickerLabel}
                </button>
                <button
                  type="button"
                  className="quran-reading-bar-btn"
                  onClick={() => setSheet('mushaf')}
                  aria-haspopup="dialog"
                >
                  {labels.mushafLabel}
                </button>
                <button
                  type="button"
                  className="quran-reading-bar-btn"
                  onClick={() => setSheet('bookmarks')}
                  aria-haspopup="dialog"
                >
                  {labels.bookmarksLabel}
                  {bookmarks.length > 0 ? ` (${bookmarks.length})` : ''}
                </button>
                <button
                  type="button"
                  className="quran-reading-bar-btn"
                  onClick={() => setSheet('settings')}
                  aria-haspopup="dialog"
                >
                  {labels.readingSettingsLabel}
                </button>
                {/* Reader rebuild (2026-11-08): hide-text eye toggle in
                    the bottom bar (same `hideText` state as the mini
                    player). The overlay only ever shows mushaf pages,
                    so the button is always shown here. */}
                <button
                  type="button"
                  className="quran-reading-bar-btn"
                  onClick={() => setHideText((v) => !v)}
                  aria-pressed={hideText}
                >
                  👁 {hideText ? showTextLabel : hideTextLabel}
                </button>
                <button
                  type="button"
                  className="quran-reading-bar-btn quran-reading-bar-exit"
                  onClick={closeReading}
                >
                  {labels.exitReadingLabel}
                </button>
              </div>
              {sheetNodes}
            </div>,
            document.body,
          )
        : null}
      {readingOpen || !sheet ? null : createPortal(sheetNodes, document.body)}
    </div>
  );
}
