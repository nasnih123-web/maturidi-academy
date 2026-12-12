'use client';

/**
 * QuranMushafV2Page — ONE real Madani (QPC V2, 1421H) mushaf page,
 * rendered word-by-word from public/quran-mushaf-v2.json.
 *
 * Phase-1 hifz fix (2026-11-07): when the expansion ran in glyph
 * mode (expansion.glyph === true), the words are the real QPC V2
 * glyph strings rendered in the CURRENT page's QCF2NNN family
 * (per-page font via the qcf-v2 provider), solid black like the
 * print — tajweed colours are NEVER applied to PUA glyph text
 * (colorizeTajweedWord cannot work on it). When the glyph map was
 * unavailable, the words fall back to licensed Tanzil text in the
 * licensed KFGQPC Uthmanic font, with tajweed colours where the
 * caller asked for them. The layout (15 lines, line breaks, word
 * order and positions) is V2-exact in both modes; the ayah-end
 * marker stays the painted V2Rosette until visual rendering proves
 * the ayah number sits inside the marker glyph. Surah headers use
 * the licensed CC BY 4.0 header SVGs (public/quran/surah-headers/);
 * surah 1 has no SVG in that set, so it falls back to the existing
 * code-drawn ornament with the surah name. The Basmalah line (the
 * layout gives the 'b' line no segments, so no glyph ids exist for
 * it) renders the fixed Uthmani constant in KFGQPC's dedicated
 * Basmala calligraphy font QCF_BSML — Tarteel-parity step 1a; see
 * lib/quran-basmala.ts.
 *
 * Phase 4 hooks (built here, behaviours in Phase 4): per-word
 * reveal/hide and colour states via `wordViews`, ayah visibility
 * via `hiddenAyahs`, word/ayah selection via onSelectWord /
 * onSelectAyah. The component never grades and never records.
 *
 * Font loading is gated: until the page font is ready (or the load
 * times out) the frame shows blank placeholder lines of the same
 * count and line-height, so the page never shifts layout when the
 * font arrives. Zoom and page width are local controls on the page.
 */
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

/** Isomorphic layout effect: the real one in the browser (measure
    before paint), plain useEffect during SSR (no DOM to measure). */
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
import type { V2Expansion, V2Page, MushafWordViews } from '@/lib/quran-mushaf-v2';
import { BASMALA_QCF_TEXT } from '@/lib/quran-basmala';
import { preloadMushafNeighbors } from '@/lib/quran-mushaf-decor';
import { MushafBookFrame, type MushafSpreadSide } from './MushafBookFrame';
import {
  getMushafFontProvider,
  useMushafFontReadyFor,
  type MushafFontProvider,
} from '@/lib/quran-mushaf-font';
import { toArabicIndic } from '@/lib/quran-print-lines';
import { colorizeTajweedWord } from '@/lib/quran-tajweed';

export interface MushafV2NavLabels {
  prev: string;
  next: string;
  jump: string;
  jumpPlaceholder: string;
  zoomIn: string;
  zoomOut: string;
  zoomReset: string;
  width: string;
}

const DEFAULT_NAV_LABELS: MushafV2NavLabels = {
  prev: 'صفحهٔ قبل',
  next: 'صفحهٔ بعد',
  jump: 'رفتن',
  jumpPlaceholder: 'شمارهٔ صفحه',
  zoomIn: 'بزرگ‌تر',
  zoomOut: 'کوچک‌تر',
  zoomReset: 'بازنشانی بزرگ‌نمایی',
  width: 'عرض صفحه',
};

/** Ayah-end rosette: thin dark double ring with the ayah number
    inside and eight small teeth around the outer ring (the printed
    mushaf / Tarteel manner — no fill, no gold, no top diamond).
    Reader rebuild 2026-11-08, area 2. */
function V2Rosette({ n, label }: { n: string; label?: string }) {
  return (
    <span className="mushaf-v2-rosette" aria-label={label ?? n}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="20" r="10" />
        <circle cx="35" cy="20" r="1.3" />
        <circle cx="30.6" cy="30.6" r="1.3" />
        <circle cx="20" cy="35" r="1.3" />
        <circle cx="9.4" cy="30.6" r="1.3" />
        <circle cx="5" cy="20" r="1.3" />
        <circle cx="9.4" cy="9.4" r="1.3" />
        <circle cx="20" cy="5" r="1.3" />
        <circle cx="30.6" cy="9.4" r="1.3" />
        <text x="20" y="20" textAnchor="middle" dominantBaseline="central">
          {n}
        </text>
      </svg>
    </span>
  );
}

function renderTajweed(text: string) {
  return colorizeTajweedWord(text).map((seg, i) =>
    seg.color ? (
      <span key={i} className={`hifz-tj-${seg.color}`}>
        {seg.text}
      </span>
    ) : (
      seg.text
    ),
  );
}

export function QuranMushafV2Page({
  page,
  expansion,
  bismillah,
  pageCurrent,
  juzCurrent,
  hizbCurrent,
  headerSurahTemplate,
  resolveSurahName,
  tajweed = false,
  hideText = false,
  wordViews,
  hiddenAyahs,
  selectedWord,
  selectedAyah,
  onSelectWord,
  onSelectAyah,
  onPlayLine,
  linesClickable = true,
  onNavigate,
  showNav = true,
  hideMeta = false,
  spreadSide = 'single',
  bookVariant = 'default',
  fontProvider,
  navLabels,
  expansionFailedNote,
}: {
  page: V2Page;
  /** Strict expansion of this page (see expandV2Page). When !ok the
      component shows a note and the caller falls back to the old
      exact-line rendering — never a wrong page. */
  expansion: V2Expansion;
  bismillah: string;
  pageCurrent?: string;
  juzCurrent?: string;
  hizbCurrent?: string;
  headerSurahTemplate?: string;
  resolveSurahName?: (surahNumber: number) => string;
  /** Tajweed letter colours (study page: true; reader: false). */
  tajweed?: boolean;
  /** Reader rebuild (2026-11-08, area 2): hide the mushaf text
      for hifz (eye toggle in the reader bottom bar, state
      `hideText` in QuranReader, threaded via QuranMushafPage).
      When true, every word renders `visibility: hidden` (layout
      preserved — same line count, tops and heights), while the
      surah header, Basmalah and ayah rosettes stay visible and
      each text line gets a faint guide rule (Tarteel p582 manner).
      Toggling back restores the text. */
  hideText?: boolean;
  /** Phase 4 hook: per-word hidden/state, keyed "surah:ayah:word". */
  wordViews?: MushafWordViews;
  /** Phase 4 hook: ayahs to hide entirely ("surah:ayah"). */
  hiddenAyahs?: ReadonlySet<string>;
  /** "surah:ayah:word" of the selected word, or null. */
  selectedWord?: string | null;
  /** "surah:ayah" of the selected ayah, or null. */
  selectedAyah?: string | null;
  onSelectWord?: (key: string) => void;
  onSelectAyah?: (surah: number, ayah: number) => void;
  /** Play from a line's first verse (line-tap). */
  onPlayLine?: (surah: number, ayah: number) => void;
  linesClickable?: boolean;
  onNavigate?: (pageNumber: number) => void;
  showNav?: boolean;
  hideMeta?: boolean;
  spreadSide?: MushafSpreadSide;
  bookVariant?: 'default' | 'hifz' | 'children';
  navLabels?: Partial<MushafV2NavLabels>;
  expansionFailedNote?: string;
  /** Step 2 (Tarteel parity): render this page with a different
      per-page font provider — the QPC V4 (1441) pages carry the
      same V2Page/expansion shape but their glyph codes belong to
      the QCF V4 page fonts. Default: the global QPC V2 provider,
      i.e. the existing behaviour, unchanged. */
  fontProvider?: MushafFontProvider;
}) {
  const labels: MushafV2NavLabels = { ...DEFAULT_NAV_LABELS, ...navLabels };
  const activeProvider = fontProvider ?? getMushafFontProvider();
  const fontReady = useMushafFontReadyFor(activeProvider, page.n);
  // Glyph mode: this page's own QCF2NNN family. Glyph codes are
  // page-relative — a page's glyph string must never render in
  // another page's family. In Tanzil fallback mode this is null and
  // the CSS KFGQPC stack applies instead.
  const pageFontFamily = expansion.glyph
    ? (activeProvider.familyForPage(page.n)?.family ?? null)
    : null;
  // Tajweed letter colours only exist for readable Arabic text.
  // In glyph mode the words are PUA glyph strings rendered solid
  // black (the printed-mushaf look); renderTajweed is never called
  // on them, and no tajweed mapping is invented.
  const useTajweed = tajweed && !expansion.glyph;
  const [scale, setScale] = useState(1);
  const [width, setWidth] = useState<'narrow' | 'standard' | 'wide'>('standard');
  const [jumpValue, setJumpValue] = useState('');
  const [failedHeaders, setFailedHeaders] = useState<ReadonlySet<number>>(new Set());
  const [basmalaSvgFailed, setBasmalaSvgFailed] = useState(false);

  // ── Tarteel-parity step 1a (agent-2 PR): Mihrab-style per-line
  // space solving. The documented defect (globals.css, above
  // .mushaf-v2-line): with frozen per-word glyphs the browser's CSS
  // justification drops ALL of a line's slack (~33% of the line)
  // into the inter-word gaps, uncontrolled. Following Mihrab's
  // proven QCF recipe instead: the page measure is the widest
  // line's natural width; each line's inter-word space is SOLVED so
  // the line fills exactly that measure, and the solved width is
  // applied as an explicit `word-spacing` with the browser's own
  // justification switched off (.mushaf-v2-line--solved). A line
  // whose solved added space per gap would exceed the fidelity
  // band (MAX_ADDED_SPACE_EM) is NOT stretched — it is centred at
  // natural width, exactly as the printed mushaf treats lines that
  // cannot reach the measure (e.g. surah-final lines). Measurement
  // sums the rendered word boxes (inline-block children), so word
  // padding, rosettes and pause/rub marks are all counted; it runs
  // only after the font gate opens, and hidden words keep their
  // boxes (visibility), so hide mode does not change the solution.
  const linesRef = useRef<HTMLDivElement | null>(null);
  const [lineSolve, setLineSolve] = useState<
    ReadonlyMap<number, number | 'center'>
  >(new Map());

  useIsoLayoutEffect(() => {
    if (!fontReady || !expansion.ok) {
      setLineSolve((prev) => (prev.size ? new Map() : prev));
      return;
    }
    const root = linesRef.current;
    if (!root) return;
    let cancelled = false;
    const MAX_ADDED_SPACE_EM = 0.85;
    const solve = () => {
      if (cancelled) return;
      const els = root.querySelectorAll<HTMLElement>('[data-v2-textline]');
      if (!els.length) return;
      const items: {
        li: number;
        natural: number;
        gaps: number;
        fontPx: number;
        centered: boolean;
      }[] = [];
      let maxNatural = 0;
      els.forEach((el) => {
        const li = Number(el.dataset.v2Textline);
        const line = expansion.lines[li];
        if (!line || line.kind !== 'text') return;
        let natural = 0;
        for (const child of Array.from(el.children)) {
          natural += (child as HTMLElement).offsetWidth;
        }
        items.push({
          li,
          natural,
          gaps: Math.max(0, line.words.length - 1),
          fontPx: parseFloat(getComputedStyle(el).fontSize) || 0,
          centered: line.centered,
        });
        if (natural > maxNatural) maxNatural = natural;
      });
      const measure = Math.max(root.clientWidth, maxNatural);
      if (!measure) return;
      const next = new Map<number, number | 'center'>();
      for (const it of items) {
        if (it.centered || it.gaps === 0) continue;
        const extra = measure - it.natural;
        if (extra <= 0.5) {
          next.set(it.li, 0);
        } else if (it.fontPx > 0 && extra / it.gaps / it.fontPx <= MAX_ADDED_SPACE_EM) {
          next.set(it.li, extra / it.gaps);
        } else {
          next.set(it.li, 'center');
        }
      }
      setLineSolve((prev) => {
        if (prev.size === next.size) {
          let same = true;
          for (const [k, v] of next) {
            if (prev.get(k) !== v) {
              same = false;
              break;
            }
          }
          if (same) return prev;
        }
        return next;
      });
    };
    solve();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => solve());
      ro.observe(root);
    }
    const fonts = typeof document !== 'undefined' ? document.fonts : undefined;
    const onFonts = () => solve();
    fonts?.addEventListener?.('loadingdone', onFonts);
    return () => {
      cancelled = true;
      ro?.disconnect();
      fonts?.removeEventListener?.('loadingdone', onFonts);
    };
  }, [fontReady, expansion, page.n]);

  const lastAyah = useMemo(() => {
    for (let i = page.lines.length - 1; i >= 0; i -= 1) {
      const line = page.lines[i];
      if (line.t === 'x' && line.seg.length > 0) {
        const seg = line.seg[line.seg.length - 1];
        return { surah: seg.s, ayah: seg.a };
      }
    }
    return null;
  }, [page]);
  const headerSurah =
    lastAyah && resolveSurahName ? resolveSurahName(lastAyah.surah) : '';

  const meta = [
    (pageCurrent ?? 'صفحهٔ %n%').replace('%n%', toArabicIndic(page.n)),
    page.juz !== null ? (juzCurrent ?? 'جزء %n%').replace('%n%', toArabicIndic(page.juz)) : null,
    page.hizb !== null ? (hizbCurrent ?? 'حزب %n%').replace('%n%', toArabicIndic(page.hizb)) : null,
    headerSurah
      ? (headerSurahTemplate ?? '(سورهٔ %s%)').replace('%s%', headerSurah)
      : null,
  ]
    .filter((x): x is string => x !== null)
    .join(' · ');

  // Word selection and line play cannot both own the click: when a
  // word-selection handler is present, words are buttons and lines
  // are plain divs; otherwise the whole line is the play button
  // (the reader's long-standing line-tap behaviour).
  const wordSelectable = onSelectWord !== undefined;
  const lineIsButton = !wordSelectable && linesClickable && onPlayLine !== undefined;

  const submitJump = () => {
    const n = Number(jumpValue);
    if (Number.isInteger(n) && n >= 1 && n <= 604) {
      onNavigate?.(n);
      setJumpValue('');
    }
  };

  const hasRub = useMemo(
    () => expansion.lines.some((l) => l.kind === 'text' && l.words.some((w) => w.rubBefore)),
    [expansion.lines],
  );
  const hasSajda = useMemo(
    () => expansion.lines.some((l) => l.kind === 'text' && l.words.some((w) => w.sajdaAfter)),
    [expansion.lines],
  );

  useEffect(() => {
    preloadMushafNeighbors(page.n, expansion.glyph ? 'v4' : 'v2', {
      spread: spreadSide !== 'single',
    });
  }, [page.n, expansion.glyph, spreadSide]);

  return (
    <div
      className={`mushaf-page mushaf-v2 mushaf-v2--w-${width}${expansion.glyph ? ' mushaf-v2--glyph' : ''}${hideText ? ' mushaf-v2--hide-text' : ''}`}
      style={
        {
          '--mushaf-v2-scale': String(scale),
          ...(pageFontFamily ? { '--mushaf-v2-page-font': `"${pageFontFamily}"` } : {}),
        } as CSSProperties
      }
    >
      <MushafBookFrame
        pageNumber={page.n}
        surahTitle={headerSurah}
        juz={page.juz}
        hizb={page.hizb}
        hasRub={hasRub}
        hasSajda={hasSajda}
        spreadSide={spreadSide}
        variant={bookVariant}
        showHeadFoot
      >
        <div className={`mushaf-frame mushaf-v2-frame${page.n <= 2 ? ' mushaf-v2-frame--opening' : ''}`}>
        {!expansion.ok ? (
          <p className="quran-svg-fallback-note" role="note">
            {expansionFailedNote ?? 'متن این صفحه بارگذاری نشد.'}
          </p>
        ) : !fontReady ? (
          <div aria-busy="true" aria-label={meta}>
            {page.lines.map((line, i) => (
              <div
                key={i}
                className="mushaf-v2-line mushaf-v2-placeholder-line"
                aria-hidden="true"
              >
                {'\u00a0'}
              </div>
            ))}
          </div>
        ) : (
          <div lang="ar" dir="rtl" ref={linesRef}>
            {expansion.lines.map((line, li) => {
              if (line.kind === 'header') {
                const padded = String(line.surah).padStart(3, '0');
                if (line.surah === 1) {
                  return (
                    <div key={li} className="mushaf-v2-surah-header mushaf-v2-surah-header--framed">
                      <span className="mushaf-surah-frame">
                        <span className="mushaf-surah-frame-name">سُورَةُ الْفَاتِحَةِ</span>
                      </span>
                    </div>
                  );
                }
                if (!failedHeaders.has(line.surah)) {
                  return (
                    <div key={li} className="mushaf-v2-surah-header mushaf-v2-surah-header--framed">
                      <span className="mushaf-surah-frame">
                        <img
                          src={`/quran/surah-headers/surah-${padded}.svg`}
                          alt={line.name}
                          onError={() =>
                            setFailedHeaders((prev) => new Set(prev).add(line.surah))
                          }
                        />
                      </span>
                    </div>
                  );
                }
                return (
                  <div key={li} className="mushaf-surah-ornament" lang="ar" dir="rtl">
                    {line.name}
                  </div>
                );
              }
              if (line.kind === 'basmala') {
                return (
                  <p
                    key={li}
                    className="mushaf-bismillah"
                    lang="ar"
                    dir="rtl"
                    aria-label={bismillah}
                  >
                    {!basmalaSvgFailed ? (
                      <img
                        className="mushaf-bismillah-svg"
                        src="/quran/surah-headers/basmalah.svg"
                        alt={bismillah}
                        onError={() => setBasmalaSvgFailed(true)}
                      />
                    ) : (
                      BASMALA_QCF_TEXT
                    )}
                  </p>
                );
              }
              const first = line.words[0];
              const lineContent = (
                <>
                  {line.leadAyah !== null ? (
                    <V2Rosette n={toArabicIndic(line.leadAyah)} />
                  ) : null}
                  {line.words.map((word, wi) => {
                    const view = wordViews?.[word.key];
                    const ayahHidden = hiddenAyahs?.has(`${word.surah}:${word.ayah}`) ?? false;
                    // hideText hides EVERY word (visibility keeps its
                    // slot, so line breaks and rosette positions do
                    // not move); the rosette is a sibling and stays.
                    const hidden = hideText || ayahHidden || view?.hidden === true;
                    const state = view?.state ?? null;
                    const isSelectedWord = selectedWord === word.key;
                    const isSelectedAyah =
                      selectedAyah === `${word.surah}:${word.ayah}`;
                    const classes = [
                      'mushaf-v2-word',
                      hidden ? 'mushaf-v2-word--hidden' : '',
                      state ? `mushaf-v2-word--${state}` : '',
                      isSelectedWord ? 'is-selected' : '',
                      isSelectedAyah ? 'is-ayah-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    const inner = (
                      <>
                        {word.rubBefore ? (
                          <span className="mushaf-v2-rub" aria-hidden="true">
                            {'۞'}
                          </span>
                        ) : null}
                        {useTajweed ? renderTajweed(word.text) : word.text}
                        {word.pauseAfter ? (
                          <span className="mushaf-v2-pause" aria-hidden="true">
                            {word.pauseAfter}
                          </span>
                        ) : null}
                        {word.sajdaAfter ? (
                          <span className="mushaf-v2-sajda" aria-label="سجده">
                            {'۩'}
                          </span>
                        ) : null}
                      </>
                    );
                    const rosette = word.endsAyah ? (
                      onSelectAyah && !lineIsButton ? (
                        <button
                          key={`r-${word.key}`}
                          type="button"
                          className="mushaf-v2-rosette-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectAyah(word.surah, word.ayah);
                          }}
                          aria-label={`${word.surah}:${word.ayah}`}
                        >
                          <V2Rosette n={toArabicIndic(word.ayah)} />
                        </button>
                      ) : (
                        <V2Rosette key={`r-${word.key}`} n={toArabicIndic(word.ayah)} />
                      )
                    ) : null;
                    const wordEl = wordSelectable ? (
                      <button
                        key={word.key}
                        type="button"
                        data-word-key={word.key}
                        data-qul-id={word.qulId}
                        className={classes}
                        aria-hidden={hidden || undefined}
                        onClick={() => onSelectWord?.(word.key)}
                      >
                        {inner}
                      </button>
                    ) : (
                      <span
                        key={word.key}
                        data-word-key={word.key}
                        data-qul-id={word.qulId}
                        className={classes}
                        aria-hidden={hidden || undefined}
                      >
                        {inner}
                      </span>
                    );
                    return (
                      <span key={word.key}>
                        {wordEl}
                        {rosette}
                        {wi < line.words.length - 1 ? ' ' : ''}
                      </span>
                    );
                  })}
                </>
              );
              // Step 1a solver output for this line: a number is the
              // solved added space per gap in px (applied as
              // word-spacing, browser justification off); 'center'
              // means the line fell outside the fidelity band and is
              // centred at natural width like the print.
              const solveVal = lineSolve.get(li);
              const solvedPx = typeof solveVal === 'number' ? solveVal : null;
              const centeredLine = line.centered || solveVal === 'center';
              const solveCls = `${centeredLine ? ' mushaf-v2-line--centered' : ''}${solvedPx !== null ? ' mushaf-v2-line--solved' : ''}`;
              const solveStyle: CSSProperties | undefined =
                solvedPx !== null ? { wordSpacing: `${solvedPx}px` } : undefined;
              if (lineIsButton && first) {
                return (
                  <button
                    key={li}
                    type="button"
                    data-v2-textline={li}
                    className={`mushaf-line-btn mushaf-v2-line${solveCls}`}
                    style={solveStyle}
                    onClick={() => onPlayLine?.(first.surah, first.ayah)}
                    aria-label={`${first.surah}:${first.ayah}`}
                  >
                    {lineContent}
                  </button>
                );
              }
              return (
                <div
                  key={li}
                  data-v2-textline={li}
                  className={`mushaf-line mushaf-v2-line${solveCls}`}
                  style={solveStyle}
                >
                  {lineContent}
                </div>
              );
            })}
          </div>
        )}
        </div>
      </MushafBookFrame>
      {showNav && onNavigate ? (
        <div className="mushaf-v2-nav" dir="rtl">
          <button
            type="button"
            disabled={page.n <= 1}
            onClick={() => onNavigate(page.n - 1)}
            aria-label={labels.prev}
          >
            {labels.prev}
          </button>
          <form
            className="mushaf-v2-jump"
            onSubmit={(e) => {
              e.preventDefault();
              submitJump();
            }}
          >
            <input
              type="number"
              min={1}
              max={604}
              value={jumpValue}
              placeholder={labels.jumpPlaceholder}
              aria-label={labels.jumpPlaceholder}
              onChange={(e) => setJumpValue(e.target.value)}
            />
            <button type="submit">{labels.jump}</button>
          </form>
          <button
            type="button"
            disabled={page.n >= 604}
            onClick={() => onNavigate(page.n + 1)}
            aria-label={labels.next}
          >
            {labels.next}
          </button>
          <span className="mushaf-v2-zoom" role="group" aria-label={labels.zoomReset}>
            <button
              type="button"
              onClick={() => setScale((s) => Math.max(0.8, +(s - 0.1).toFixed(2)))}
              aria-label={labels.zoomOut}
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setScale(1)}
              aria-label={labels.zoomReset}
            >
              {Math.round(scale * 100)}٪
            </button>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(1.6, +(s + 0.1).toFixed(2)))}
              aria-label={labels.zoomIn}
            >
              +
            </button>
            <button
              type="button"
              onClick={() =>
                setWidth((w) =>
                  w === 'narrow' ? 'standard' : w === 'standard' ? 'wide' : 'narrow',
                )
              }
              aria-label={labels.width}
            >
              {width === 'narrow' ? '▤' : width === 'standard' ? '▦' : '▧'}
            </button>
          </span>
        </div>
      ) : null}
    </div>
  );
}
