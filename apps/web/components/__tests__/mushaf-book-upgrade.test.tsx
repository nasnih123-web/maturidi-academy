import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function readWebFile(relFromWeb: string): string {
  for (const candidate of [`apps/web/${relFromWeb}`, relFromWeb]) {
    try {
      return readFileSync(resolve(process.cwd(), candidate), 'utf8');
    } catch {
      /* try next */
    }
  }
  throw new Error(`File not found: ${relFromWeb}`);
}

describe('Unified Uthmani Mushaf & book PageFlip integration (Public, Hifz, Children)', () => {
  it('Mushaf V2 and DK renderers wrap in MushafBookFrame, frame Surah 1, and preload neighbors', () => {
    const v2 = readWebFile('components/QuranMushafV2Page.tsx');
    const dk = readWebFile('components/QuranMushafDKPage.tsx');
    for (const src of [v2, dk]) {
      assert.match(src, /<MushafBookFrame/);
      assert.match(src, /preloadMushafNeighbors\(/);
      assert.match(src, /سُورَةُ الْفَاتِحَةِ/);
      assert.match(src, /mushaf-surah-frame/);
    }
  });

  it('Public reader enables PageFlip on two-page spreads and snaps spread pairs to odd pages', () => {
    const reader = readWebFile('components/QuranReader.tsx');
    assert.match(reader, /readingPage % 2 === 0/);
    assert.match(reader, /enabled:\s*readingOpen,/);
    assert.match(reader, /sceneClassName="page-flip-scene--spread"/);
    assert.match(reader, /className="mushaf-book-spread"/);
    assert.match(reader, /spreadSide="left"/);
  });

  it('Hifz study wraps Mushaf view in MushafBookFrame, preloads V4 neighbors, and reveals translation cleanly', () => {
    const study = readWebFile('components/QuranHifzStudy.tsx');
    assert.match(study, /<MushafBookFrame/);
    assert.match(study, /preloadMushafNeighbors\(activePageIndex \+ 1, 'v4'\)/);
    assert.match(study, /variant="hifz"/);
    assert.match(study, /data-hifz-opening=/);
    assert.match(study, /hifz-tr-reveal-btn/);
    assert.match(study, /if \(m === 'translation'\) setEyeHidden\(false\)/);
  });

  it('PageFlip applies paper-bend transform, 330ms timing, and synchronous V2 cache peek', () => {
    const flip = readWebFile('components/PageFlip.tsx');
    const mushafPage = readWebFile('components/QuranMushafPage.tsx');
    const css = readWebFile('app/[locale]/globals.css');
    assert.match(flip, /FLIP_DURATION_MS = 330/);
    assert.match(flip, /page-flip-leaf-body/);
    assert.match(flip, /page-flip-curl-crest/);
    assert.match(mushafPage, /peekV2Page\(pageNumber\)/);
    assert.match(mushafPage, /mushaf !== DEFAULT_SVG_MUSHAF/);
    assert.match(css, /@keyframes mushaf-leaf-bend-rtl/);
    assert.match(css, /max-height: 52px;/);
  });

  it('Children section uses PageFlip with useBookPageFlip and children book frame', () => {
    const children = readWebFile('components/QuranChildren.tsx');
    assert.match(children, /useBookPageFlip\(/);
    assert.match(children, /<PageFlip/);
    assert.match(children, /bookVariant="children"/);
  });
});
