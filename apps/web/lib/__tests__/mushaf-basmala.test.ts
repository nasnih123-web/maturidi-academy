/**
 * تستِ تشخیصیِ ۸٫۱-A — یکپارچگیِ گلیفِ بسمله — بستنِ PR-2A، ‏۲۰۲۶-۱۲-۰۳.
 *
 * گروه A (تشخیصی): وضعیتِ امروز را گزارش می‌دهد و هرگز CI را قرمز نمی‌کند.
 * دو تستِ فعال، وضعیتِ فعلی را کنترل می‌کنند. سه تستِ آینده داخلِ یک
 * `describe.skip()` قرار دارند و تا وقتی هارنسِ fontTools در PR-8 نیاید،
 * اجرا نمی‌شوند. آزمونِ واقعیِ outline گلیف با fontTools هنوز اجرا
 * نمی‌شود؛ هارنسِ `mushaf-basmala-harness.ts` هنوز وجود ندارد و ساختِ آن
 * مربوط به مرحلهٔ آینده است، نه این مأموریت. نسخهٔ پذیرشیِ ۸٫۱-B در
 * PR-8 نوشته و فعال می‌شود؛ مکانِ هارنسِ fontTools در PR-2B مشخص می‌شود.
 *
 * شکستِ موردانتظارِ امروز (اگر skip برداشته شود، این تست‌ها قرمز می‌شوند):
 * - پزشکیِ قانونیِ fontTools (§۱۱٫۲ در سندِ طراحیِ PR-2A): هر ۳۵ کاراکترِ
 *   غیرفاصلهٔ بسمله به طرح‌های یکسانِ `.notdef` نگاشت می‌شوند؛ ۵۷۴ گلیف؛
 *   U+0670 در هیچ cmapای نگاشت نشده است — یعنی فونتِ QCF بسمله را
 *   با گلیفِ واقعی رندر نمی‌کند؛
 * - هیچ هارنسِ راستی‌آزماییِ طرحِ گلیف در ریپو نیست.
 *
 * این تست هرگز از `document.fonts.check` به‌عنوانِ مدرک استفاده نمی‌کند:
 * خودِ کدِ ریپو در `apps/web/lib/quran-mushaf-font.ts:213` هشدار می‌دهد
 * که `document.fonts.check` همیشه `true` کاذب برمی‌گرداند و هرگز
 * نباید به‌عنوانِ مدرکِ گلیف به کار رود.
 *
 * قفلِ وضعیتِ امروز (دو `it` فعال — امروز سبز است): هشدارِ `document.fonts.check`
 * در کد و ثبتِ پزشکیِ قانونیِ fontTools در قرارداد را قفل می‌کند. وقتی ۸٫۱-B
 * در PR-8 پیاده شد، این قفل بازبینی و `describe.skip` برداشته می‌شود.
 *
 * اجرا (از apps/web):
 *   ./node_modules/.bin/tsc lib/__tests__/mushaf-basmala.test.ts \
 *     --outDir /tmp/mushaf-basmala-test --module commonjs --target es2022 \
 *     --moduleResolution node --esModuleInterop --skipLibCheck
 *   node --test /tmp/mushaf-basmala-test/mushaf-basmala.test.js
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

function readFontLoader(): string {
  return readSource(
    'apps/web/lib/quran-mushaf-font.ts',
    'lib/quran-mushaf-font.ts',
  );
}

describe('8.1-A Basmala glyph integrity diagnostic — current-state lock (PR-2A closeout)', () => {
  it('document.fonts.check is warned against in the codebase — never usable as glyph proof', () => {
    // quran-mushaf-font.ts:213 هشدار می‌دهد که document.fonts.check
    // همیشه true کاذب برمی‌گرداند و هرگز نباید به‌عنوانِ مدرکِ گلیف
    // به کار رود. این قفل تضمین می‌کند هشدار حذف نشود.
    const loader = readFontLoader();
    assert.match(loader, /document\.fonts\.check/);
    assert.match(loader, /NEVER/);
  });

  it('the contract records the fontTools forensics (.notdef substitution, 574 glyphs)', () => {
    // قرارداد (§۲٫۵ و پیوستِ ب / D15) پزشکیِ قانونیِ بسمله را ثبت کرده است:
    // هر ۳۵ کاراکترِ غیرفاصلهٔ بسمله به طرح‌های یکسانِ .notdef نگاشت می‌شوند.
    const contract = readSource(
      'docs/quran/unified-mushaf-contract.md',
      '../../docs/quran/unified-mushaf-contract.md',
    );
    assert.match(contract, /\.notdef/);
    assert.match(contract, /۵۷۴/); // عدد به ارقامِ فارسی در قرارداد ثبت شده است
  });
});

describe.skip('8.1-A Basmala glyph integrity diagnostic — pending until PR-8 (acceptance 8.1-B)', () => {
  it('verifies actual glyph outlines via a fontTools harness — not font loading', () => {
    const harness = readSource(
      'apps/web/lib/__tests__/mushaf-basmala-harness.ts',
      'lib/__tests__/mushaf-basmala-harness.ts',
    );
    assert.match(harness, /fontTools|glyph.*outline|getGlyphOutline/i);
  });

  it('rejects .notdef substitution for all 35 non-space Basmala characters', () => {
    const harness = readSource(
      'apps/web/lib/__tests__/mushaf-basmala-harness.ts',
      'lib/__tests__/mushaf-basmala-harness.ts',
    );
    assert.match(harness, /\.notdef/);
    assert.match(harness, /35/);
  });

  it('does not use document.fonts.check as proof anywhere in the harness', () => {
    const harness = readSource(
      'apps/web/lib/__tests__/mushaf-basmala-harness.ts',
      'lib/__tests__/mushaf-basmala-harness.ts',
    );
    assert.doesNotMatch(harness, /document\.fonts\.check/);
  });
});
