'use client';

import type { ReactNode } from 'react';
import {
  formatMushafJuzTitle,
  formatMushafPageBadge,
  isOpeningIlluminatedPage,
} from '@/lib/quran-mushaf-decor';
import { toArabicIndic } from '@/lib/quran-print-lines';

export type MushafSpreadSide = 'single' | 'right' | 'left';

function MushafCornerRosette({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rotation =
    position === 'tr'
      ? '0'
      : position === 'br'
        ? '90'
        : position === 'bl'
          ? '180'
          : '270';
  return (
    <span
      className={`mushaf-book-corner mushaf-book-corner--${position}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" fill="none">
        <g transform={`rotate(${rotation} 18 18)`}>
          <path
            d="M4 4 H26 C20 10 14 14 4 26 Z"
            fill="currentColor"
            fillOpacity="0.10"
          />
          <path
            d="M3.5 3.5 H31 M3.5 3.5 V31"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7.5 7.5 H24 M7.5 7.5 V24"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
          <circle
            cx="12"
            cy="12"
            r="4.2"
            stroke="currentColor"
            strokeWidth="1.15"
            fill="#fcf6e4"
          />
          <circle cx="12" cy="12" r="1.7" fill="currentColor" />
          <path
            d="M12 5.5 L13.4 8.5 M18.5 12 L15.5 13.4 M12 18.5 L10.6 15.5 M5.5 12 L8.5 10.6"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </span>
  );
}

export interface MushafBookFrameProps {
  pageNumber: number;
  surahTitle?: string | null;
  juz?: number | null;
  hizb?: number | null;
  hasRub?: boolean;
  hasSajda?: boolean;
  spreadSide?: MushafSpreadSide;
  illuminated?: boolean;
  variant?: 'default' | 'hifz' | 'children';
  showHeadFoot?: boolean;
  children: ReactNode;
}

/**
 * Traditional Uthmani Mushaf page shell: aged ivory parchment paper,
 * illuminated geometric Tazhib border (with full Sarlawh enrichment on
 * opening pages 1-2), running Surah / Juz header, marginal Hizb/Sajda
 * badges, book spine crease, and octagonal bottom page-number medallion.
 */
export function MushafBookFrame({
  pageNumber,
  surahTitle,
  juz,
  hizb,
  hasRub = false,
  hasSajda = false,
  spreadSide = 'single',
  illuminated,
  variant = 'default',
  showHeadFoot = true,
  children,
}: MushafBookFrameProps) {
  const isIlluminated = illuminated ?? isOpeningIlluminatedPage(pageNumber);
  const juzLabel = formatMushafJuzTitle(juz);
  const pageBadge = formatMushafPageBadge(pageNumber);
  const hizbText = hizb && hizb > 0 ? `حِزْبُ ${toArabicIndic(hizb)}` : null;

  return (
    <div
      className={[
        'mushaf-book-shell',
        `mushaf-book-shell--${variant}`,
        `mushaf-book-shell--side-${spreadSide}`,
        isIlluminated ? 'mushaf-book-shell--illuminated' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mushaf-book-rim">
        <MushafCornerRosette position="tl" />
        <MushafCornerRosette position="tr" />
        <MushafCornerRosette position="bl" />
        <MushafCornerRosette position="br" />

        {showHeadFoot && (juzLabel || surahTitle || hizbText) ? (
          <header className="mushaf-book-head" lang="ar" dir="rtl">
            <span className="mushaf-book-head-juz">
              {juzLabel || (juz ? `الجزء ${toArabicIndic(juz)}` : '')}
            </span>
            <span className="mushaf-book-head-ornament" aria-hidden="true">
              ۞
            </span>
            <span className="mushaf-book-head-surah">
              {surahTitle ?? ''}
            </span>
          </header>
        ) : null}

        {(hasRub || hasSajda) ? (
          <div className="mushaf-book-margin-marks" lang="ar" dir="rtl">
            {hasRub ? (
              <span className="mushaf-book-margin-pill" title="ربع الحزب">
                ۞ {hizbText ?? ''}
              </span>
            ) : null}
            {hasSajda ? (
              <span className="mushaf-book-margin-pill mushaf-book-margin-pill--sajda" title="موضع سجدة">
                ۩ سجدة
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mushaf-book-inner">{children}</div>

        {showHeadFoot ? (
          <footer className="mushaf-book-foot" lang="ar" dir="rtl">
            <span className="mushaf-book-foot-line" aria-hidden="true" />
            <span className="mushaf-book-foot-badge">{pageBadge}</span>
            <span className="mushaf-book-foot-line" aria-hidden="true" />
          </footer>
        ) : null}
      </div>
    </div>
  );
}
