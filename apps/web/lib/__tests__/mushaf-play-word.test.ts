/**
 * تستِ تشخیصیِ ۶٫۱-A — پخشِ دقیقِ کلمه (playWord) — بستنِ PR-2A، ‏۲۰۲۶-۱۲-۰۳.
 *
 * گروه A (تشخیصی): وضعیتِ امروز را گزارش می‌دهد و هرگز CI را قرمز نمی‌کند.
 * دو تستِ وضعیتِ فعلی با `it()` فعال‌اند و رفتارِ امروز را قفل می‌کنند تا
 * تغییرِ ناخواسته دیده شود. چهار تستِ قابلیتِ آینده داخلِ یک
 * `describe.skip()` قرار دارند و تا وقتی پیاده‌سازی در PR-8 نیاید، اجرا
 * نمی‌شوند — پس CI به‌دلیلِ تست‌های پذیرشیِ آینده قرمز نمی‌شود.
 * نسخهٔ پذیرشیِ ۶٫۱-B در PR-8 نوشته و فعال می‌شود.
 *
 * شکستِ موردانتظارِ امروز (اگر skip برداشته شود، این تست‌ها قرمز می‌شوند):
 * - `playWord` در HEAD وجود ندارد؛ جست‌وجوی سراسریِ مستقلِ ممیزی روی
 *   `apps/web` صفر نتیجه در کدِ پروداکشن داد (۱۵ نتیجه فقط داخلِ خودِ
 *   این فایلِ تست)؛
 * - تپِ کلمه در کودکان امروز به `playFrom(ayah)` می‌رسد
 *   (`apps/web/components/QuranChildren.tsx:812-819` → `:645-654`) —
 *   یعنی پخشِ آیه از ابتدا، نه پخشِ همان کلمه؛
 * - هیچ کنترل‌کنندهٔ پخشِ کلمه‌ای (`WordAudioController`) در ریپو نیست؛
 *   قراردادِ آن فقط در `docs/quran/unified-mushaf-contract.md` §۲٫۱۳ ثبت شده است.
 *
 * قفلِ وضعیتِ امروز (دو `it` فعال — امروز سبز است): نبودِ `playWord` و رفتارِ
 * امروزِ کودکان را قفل می‌کند تا تغییرِ بی‌خبرِ آن دیده شود. وقتی ۶٫۱-B
 * در PR-8 پیاده شد، این قفل حذف و `describe.skip` برداشته می‌شود.
 *
 * اجرا (از apps/web):
 *   ./node_modules/.bin/tsc lib/__tests__/mushaf-play-word.test.ts \
 *     --outDir /tmp/mushaf-play-word-test --module commonjs --target es2022 \
 *     --moduleResolution node --esModuleInterop --skipLibCheck
 *   node --test /tmp/mushaf-play-word-test/mushaf-play-word.test.js
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function readSource(relFromRoot: string, relFromWeb: string): string {
  for (const rel of [relFromRoot, relFromWeb]) {
    try {
      return readFileSync(resolve(process.cwd(), rel), 'utf8');
    } catch {
      /* try the next candidate */
    }
  }
  throw new Error(`${relFromRoot} not found (tried from repo root and from apps/web)`);
}

function readChildren(): string {
  return readSource(
    'apps/web/components/QuranChildren.tsx',
    'components/QuranChildren.tsx',
  );
}

function readListen(): string {
  return readSource(
    'apps/web/lib/quran-listen.ts',
    'lib/quran-listen.ts',
  );
}

describe('6.1-A playWord diagnostic — current-state lock (PR-2A closeout)', () => {
  it('playWord and wordSegmentMs are absent from quran-listen.ts in the current HEAD', () => {
    // این assertion فقط `quran-listen.ts` را می‌خواند و نبودِ `playWord` و
    // `wordSegmentMs` را در همان فایل بررسی می‌کند؛ جست‌وجوی سراسری انجام
    // نمی‌دهد (یافتهٔ سراسریِ ممیزی — صفر نتیجه در کدِ پروداکشن — جداگانه
    // در سربرگِ بالا ثبت شده است). اگر این تست قرمز شد، یعنی playWord
    // پیاده شده و وقتِ برداشتنِ skip و فعال‌کردنِ ۶٫۱-B است.
    const listen = readListen();
    assert.doesNotMatch(listen, /playWord/);
    // تصحیحِ ثبت‌شده در بستنِ PR-2A: wordSegmentMs هم در HEAD وجود ندارد.
    assert.doesNotMatch(listen, /wordSegmentMs/);
  });

  it('today a word tap in Children routes to playFrom(ayah) — whole-ayah playback, not the word', () => {
    // رفتارِ امروزِ کودکان (ممنوع در قرارداد §۲٫۱۳ و §۶): تپِ کلمه →
    // پخشِ آیه از ابتدا. این قفل، رفتارِ امروز را ثبت می‌کند تا
    // وقتی به playWord(word) تغییر کرد، تستِ تشخیصیِ زیر فعال شود.
    const children = readChildren();
    assert.match(children, /playFrom\(ayah/);
  });
});

describe.skip('6.1-A playWord diagnostic — pending until PR-8 (acceptance 6.1-B)', () => {
  it('a word tap identifies the exact word and calls playWord(word) — never playFrom(ayah)', () => {
    const children = readChildren();
    assert.match(children, /playWord\(\s*\{\s*surah.*ayah.*word/s);
    assert.doesNotMatch(children, /playFrom\(ayah/);
  });

  it('playback starts at that word timing (ayahRange.fromMs + wordRange.startMs)', () => {
    const controller = readSource(
      'apps/web/lib/quran-word-audio.ts',
      'lib/quran-word-audio.ts',
    );
    assert.match(controller, /ayahRange\.fromMs\s*\+\s*wordRange\.startMs/);
  });

  it('playback stops at the word end — 150ms stop tolerance (LOCK-4)', () => {
    const controller = readSource(
      'apps/web/lib/quran-word-audio.ts',
      'lib/quran-word-audio.ts',
    );
    assert.match(controller, /WORD_STOP_TOLERANCE_MS\s*=\s*150/);
    assert.match(controller, /wordRange\.endMs/);
  });

  it('never silently falls back to playing the entire ayah', () => {
    // بدونِ تایمینگِ واقعی: { ok: false, reason } — نه پخشِ آیه.
    // پخشِ آیه فقط از راهِ playAyahExplicit و فقط با انتخابِ صریحِ کاربر است.
    const controller = readSource(
      'apps/web/lib/quran-word-audio.ts',
      'lib/quran-word-audio.ts',
    );
    assert.match(controller, /ok:\s*false/);
    assert.match(controller, /playAyahExplicit/);
    assert.doesNotMatch(controller, /playWord[\s\S]*?playAyah\(/);
  });
});
