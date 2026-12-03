# قرارداد یکپارچهٔ مصحف واقعی — Unified Real Mushaf Contract

**وضعیت:** قراردادِ اجراییِ PR-2A — بستنِ رسمی (CLOSEOUT)، ‏۲۰۲۶-۱۲-۰۳

**مبنا:** سندِ طراحیِ PR-2A (نسخهٔ اصلاح‌شدهٔ سوم، ‏۲۰۲۶-۱۱-۲۸)، ‏`docs/quran/PR-2A-EXECUTIVE-DESIGN.md` — قراردادِ ۱۲ مدل در §۴ همان سند است؛ این فایل، همان قرارداد را به‌صورتِ سندِ مستقلِ قابلِ اجرا درمی‌آورد، بدونِ تغییرِ معنای آن. هر جا این فایل با §۴ تفاوتِ ظاهری داشت، §۴ ملاک است و تفاوت در گزارشِ بستن (`docs/quran/PR-2A-CLOSEOUT.md`) ثبت شده است.

**وضعیتِ HEAD:** شاخهٔ `pr-1/source-audit-golden-baseline`، ‏HEAD ‏`6a2edbd28d` (برابرِ راه‌دورِ `main`) — راستی‌آزمایی‌شده در ‏۲۰۲۶-۱۲-۰۳. هیچ کدِ محصولی برای این قرارداد تغییر نکرده است؛ این سند فقط طراحی است.

**جایگاهِ این قرارداد:** این سند، قراردادِ داده و معماریِ موتورِ یکپارچهٔ مصحف واقعی است — نه پیاده‌سازیِ موتورِ رندرِ پروداکشن. پیاده‌سازی فقط پس از تأییدِ مالک روی چک‌لیستِ §۱۲ سندِ طراحی و شروعِ PR-2B آغاز می‌شود. تا آن روز، همهٔ بخش‌ها (عمومی / حفظ / کودکان) روی رندررهای `legacy` می‌مانند.

---

## ۰. چگونه این قرارداد را بخوانیم

- **الزامی (normative):** همهٔ تعریف‌های TypeScript، ناورداها و قاعده‌های Fail-Closed در این سند الزامی‌اند. پیاده‌سازیِ آینده باید با آن‌ها بخواند؛ هر انحرافی، تغییرِ قرارداد است و تصویبِ جدا می‌خواهد.
- **مثال‌ها:** مثال‌های TypeScript واقعی‌اند ولی مقادیرِ میلی‌ثانیه و مختصاتِ جعبه در آن‌ها illustrative (فرضی)‌اند و فقط شکلِ زنجیره را نشان می‌دهند؛ هیچ‌یک دادهٔ واقعیِ ریپو نیست، مگر اینکه صریحاً «واقعی» برچسب خورده باشد. ساختار و شناسه‌های چاپ/صفحه/کلمه در مثال‌ها واقعی‌اند.
- **«نامشخص»:** هر چیزی که در ریپو نیست یا مجوزش روشن نیست، صریحاً «نامشخص» ثبت شده است، نه حدس. دادهٔ غایب هرگز با مقدارِ فرضی پر نمی‌شود.
- **Fail-Closed:** در هر تردیدِ مجوز، هندسه، تایمینگ یا منشأ، سیستم به حالتِ امن برمی‌گردد (مسدود + دلیل)، نه به حدس یا سقوطِ خاموش.
- **زبانِ کد:** همهٔ شناسه‌ها، نوع‌ها و ثابت‌ها به انگلیسی‌اند؛ توضیحات به فارسی‌اند. هیچ خطی فارسی و انگلیسی را قاطی نمی‌کند.

---

## ۱. تصمیم‌های قفل‌شده (Proposed PR-2A Baseline)

این شش تصمیم، خطِ مبنای پیشنهادیِ PR-2A برای PR-2B و بعد از آن‌اند. «قفل‌شده» یعنی در طراحیِ آینده قابلِ تغییرِ بی‌صدا نیستند؛ تغییرِ هر یک تصویبِ جدا می‌خواهد. تصمیم‌های ۲ تا ۴ در سندِ طراحی به‌عنوانِ «توصیه» ثبت شده‌اند و تأییدِ نهاییِ آن‌ها با مالک است (D2 / D3 / D4 در §۱۰٫۲ سندِ طراحی)؛ بستنِ PR-2A آن‌ها را به‌عنوانِ خطِ مبنای پیشنهادی قفل می‌کند، نه به‌عنوانِ تصمیمِ تأییدشدهٔ مالک.

### LOCK-1 — چهار کلیدِ flag (گلوبال + سه override بخشی)

| کلید | نوع در `SETTING_DEFS` | مقادیرِ مجاز | پیش‌فرض |
|---|---|---|---|
| `quran.mushaf_engine` | `json` (رشته) | `"legacy"` \| `"unified"` | `"legacy"` |
| `quran.mushaf_engine.general` | `json` (رشته) | `"legacy"` \| `"unified"` \| `null` (= ارث از کلیدِ اصلی) | `null` |
| `quran.mushaf_engine.hifz` | `json` (رشته) | `"legacy"` \| `"unified"` \| `null` | `null` |
| `quran.mushaf_engine.children` | `json` (رشته) | `"legacy"` \| `"unified"` \| `null` | `null` |

**قاعدهٔ حل (به ترتیب):** override بخشی (اگر غیر-`null`) ← کلیدِ اصلی ← `legacy`.

**پیامدها:**

- هر بخش مستقل فعال می‌شود (عرضهٔ مرحله‌ای: اول عمومی، بعد حفظ، بعد کودکان)؛ یک کلیدِ تکی نمی‌تواند «عمومی unified، حفظ legacy» را بیان کند، پس چهار کلید لازم است.
- مقدارِ flag هرگز از متغیرِ محیطی خوانده نمی‌شود — مقدارِ env در زمانِ build پخته می‌شود و rollback آن deploy می‌خواهد. flag روی لوله‌کشیِ موجودِ تنظیمات ساخته می‌شود (`SETTING_DEFS` در `apps/api/app/core/platform_settings.py:30`؛ نوشتن فقط از CRM با `PUT /api/v1/admin/settings` و مجوزِ `platform.settings`؛ خواندنِ وب از `GET /api/v1/settings/public` با سفیدلیستِ `_PUBLIC_SETTING_KEYS` در `apps/api/app/modules/meta/router.py:18`).
- flag «آنی» نیست: حداکثر TTL کشِ سروری (۶۰ ثانیه) + `revalidate: 120` وب. کاربرِ با صفحهٔ باز، تا رفرش موتورِ تازه را نمی‌گیرد — عمدی است.
- کلیدِ اصلی فقط وقتی به `"unified"` می‌رود که هر سه بخش جداگانه تأیید شده باشند — و حتی آن‌وقت هم overrideهای بخشیِ صریح بر کلیدِ اصلی تقدم دارند.
- جایگزینِ ردشده: یک دیکشنریِ تکی (`quran.mushaf_engine = {general, hifz, children}`) — رد شد چون اعتبارسنجِ هر فیلد و نوشتنِ جزئیِ یک بخش از CRM با الگوی موجود سخت‌تر می‌شود و خطای یک بخش، ذخیرهٔ بخشِ دیگر را خراب می‌کند.

### LOCK-2 — مقدارِ نامعتبرِ flag در لایهٔ API: ‏HTTP 400 (خطِ مبنای پیشنهادی؛ تأییدِ نهایی با D2)

- **لایهٔ API:** در `PUT /api/v1/admin/settings`، مقدارِ نامعتبرِ هر یک از چهار کلیدِ flag، **‏HTTP 400** با پیامِ روشنِ اعتبارسنجی برمی‌گرداند (الگوی موجودِ `_validate_*` در `platform_settings.py`)، چون سکوت در برابرِ مقدارِ نامعتبر، خطایِ تایپیِ CRM را پنهان می‌کند. هرگز ۵۰۰.
- **لایهٔ انتخابِ رندرر (سیاستِ داخلی، ثابت و مستقل از لایهٔ API):** اگر مقداری نامعتبر به هر دلیل به لایهٔ انتخاب برسد، انتخابِ امنِ `legacy` اعمال می‌شود و علتِ واداشتن به `legacy` در `SourceDiagnostics.flagForcedLegacy` ثبت می‌شود. رندررِ تازه با مقدارِ نامعتبر هرگز فعال نمی‌شود؛ هیچ تغییرِ بی‌صدای چاپ یا رندرر رخ نمی‌دهد؛ مقدارِ نامعتبر هرگز به حرکت به چاپِ دیگر منجر نمی‌شود.
- **پیامد:** ۴۰۰ِ لایهٔ API، سیاستِ داخلیِ انتخابِ رندرر را عوض نمی‌کند — دو لایه جدا هستند و هر دو باید این رفتار را داشته باشند. تصمیمِ نهاییِ رفتارِ لایهٔ API با مالک است (D2)؛ اگر مالک تصمیمِ دیگری گرفت، این بند با همان تصمیم عوض می‌شود.

### LOCK-3 — تلرانسِ هم‌پوشانیِ هندسهٔ کلمه: صفر (خطِ مبنای پیشنهادی؛ تأییدِ نهایی با D3)

- جعبه‌های دو کلمهٔ متفاوت (به‌جز کلماتِ ادغام‌شدهٔ ثبت‌شده، مثل ۳۷:۱۳۰) **هیچ هم‌پوشانی‌ای** ندارند؛ پاره‌های یک کلمه هم هم‌پوشانی ندارند.
- اعراب و علائم، بخشی از جعبهٔ کلمه نیستند؛ هم‌پوشانیِ ظاهریِ اعراب با جعبهٔ همسایه، هم‌پوشانیِ کلمه نیست.
- **پیامد:** این آستانه بدونِ بررسیِ اعراب/علائمِ عربی تصویبِ نهایی نمی‌شود؛ تصمیمِ نهایی با PR-2B است (D3). تا آن روز، صفر خطِ مبنای پیشنهادی است.

### LOCK-4 — تلرانسِ توقفِ پخشِ کلمه: ‏۱۵۰ میلی‌ثانیه (خطِ مبنای پیشنهادی؛ تأییدِ نهایی با D4)

- پخشِ کلمه باید حداکثر در `wordRange.endMs + ۱۵۰ms` متوقف شود؛ ورود به کلمهٔ بعد، FAIL است.
- تبدیلِ واحد صریح است: `audio.currentTime` بر حسبِ **ثانیه** است و `startMs`/`endMs` بر حسبِ **میلی‌ثانیه**؛ هیچ مقایسه‌ای میانِ ثانیه و میلی‌ثانیه بدونِ تقسیمِ بر ۱۰۰۰ مجاز نیست (`seekSeconds = startMs / 1000`؛ `stopSeconds = endMs / 1000`).
- **پیامد:** این آستانه بدونِ مدرکِ عملی تصویبِ نهایی نمی‌شود (دانه‌درشت‌بودنِ `timeupdate` مرورگر)؛ دقتِ زمانی باید به‌ازای مرورگر، دستگاه، `AudioAsset` و روشِ توقفِ صوت تعریف شود. تصمیمِ نهایی با PR-2B است (D4).

### LOCK-5 — حالتِ پیش‌فرضِ موتور: ‏`legacy`

- پیش‌فرض در همهٔ PRها `legacy` است؛ هیچ کاربری ناخواسته به موتورِ تازه نمی‌رود.
- رندررهای `legacy` هرگز حذف نمی‌شوند؛ موتورِ تازه موازیِ آن‌ها می‌ایستد و flag تصمیم می‌گیرد کدام مسیر رندر شود.
- `legacy` نسلِ رندرر است، نه نوعِ خروجی — رندررِ `legacy` می‌تواند `text-flow` یا `reconstructed-layout` یا `derived-vector` بدهد؛ اگر نوعِ خروجیِ رندررِ قدیمی اثبات نشد، نتیجه `unknown` است، نه `facsimile`.

### LOCK-6 — بدونِ فعال‌سازیِ سراسری پیش از تأییدِ مالک

- هیچ فعال‌سازی برای همهٔ کاربران، پیش از تأییدِ مالکِ پروژه نیست.
- عرضه فقط بخش‌به‌بخش و فقط پس از تأییدِ همان بخش است (رویهٔ §۷٫۴ سندِ طراحی).
- پیش‌نیازِ اولین فعال‌سازیِ `unified`: push شاخهٔ پشتیبان `backup/pre-unified-mushaf` + تگِ `pre-unified-mushaf-v1` (ساخته‌شده به‌صورتِ محلی روی `6a2edbd28d` در PR-1، هنوز push نشده) — بدونِ push، مسیرِ سومِ rollback در عمل وجود ندارد.
- بازگشت، یک عملیاتِ CRM است (`PUT` همان کلید به `"legacy"` یا `null`)، نه deploy؛ دادهٔ کاربر (بوکمارک، آخرین‌خوانده، تنظیماتِ حفظ) عوض نمی‌شود.

---

## ۲. مدل‌ها — تعریف‌های TypeScript، ناورداها، مثال‌ها

دوازده مدلِ اصلیِ قرارداد در §۲٫۱ تا §۲٫۱۲ آمده‌اند؛ §۲٫۱۳ (`WordAudioController`) مدلِ کمکی است که قراردادِ واقعیِ پخشِ تک‌کلمه را می‌دهد. همهٔ قطعه‌کدهای TypeScript این بخش، در کنارِ هم یک ماژولِ واحدِ معتبرند (راستی‌آزمایی‌شده با `tsc --noEmit --strict`؛ رجوع به گزارشِ بستن). ثابت‌های `declare const` در مثال‌ها، اتصال‌هایی‌اند که پیاده‌سازی‌شان در PR-2B و بعد می‌آید.

### فیxtureهای مشترکِ مثال‌ها

```typescript
/** هویتِ مدنی ۱۴۲۱ — چاپِ مرجعِ مثال‌های این قرارداد. */
export const madani1421: MushafIdentity = {
  editionId: 'madani-1421',
  riwaya: 'hafs',
  rasm: 'uthmani',
  layoutVersion: 'v2',
  pageNumbering: { totalPages: 604, firstPage: 1, lastPage: 604 },
  pageAssetId: 'qcf-v2',
  wordIdentityScheme: { canonical: 'surah:ayah:word-1-based', mapping: 'v2-tanzil-token-0-based' },
  audioReferenceScheme: 'quran_com_v4',
};

/** هویتِ مدنی ۱۴۴۱ — هویتِ مستقلِ خودش را دارد؛ `pageAssetId` آن `'elements-v4'` است، نه `'qcf-v2'` چاپِ ۱۴۲۱. */
export const madani1441: MushafIdentity = {
  editionId: 'madani-1441',
  riwaya: 'hafs',
  rasm: 'uthmani',
  layoutVersion: 'v4',
  pageNumbering: { totalPages: 604, firstPage: 1, lastPage: 604 },
  pageAssetId: 'elements-v4',
  wordIdentityScheme: { canonical: 'surah:ayah:word-1-based', mapping: 'v4-real-word-1-based' },
  audioReferenceScheme: 'quran_com_v4',
};
```

### ۲٫۱ `MushafIdentity` — هویت یکتای هر چاپ

```typescript
/** روشِ نگاشتِ یک چاپ به هویتِ معناییِ کانونی. هویتِ کانونی همیشه یکی است؛ روشِ نگاشت به‌ازای هر چاپ جداست. */
export type WordIdentityScheme =
  | { canonical: 'surah:ayah:word-1-based'; mapping: 'v2-tanzil-token-0-based' }
  | { canonical: 'surah:ayah:word-1-based'; mapping: 'v4-real-word-1-based' }
  | { canonical: 'surah:ayah:word-1-based'; mapping: 'dk-real-word-1-based' }
  | { canonical: 'surah:ayah:word-1-based'; mapping: 'qul-layout-token' };

/** هویت یکتای یک چاپ. بدون editionId هیچ داده‌ای معنا ندارد. */
export interface MushafIdentity {
  /** شناسهٔ یکتای چاپ، مثل 'madani-1421'. هرگز روی دو چاپ تکرار نمی‌شود. */
  editionId: string;
  /** روایت. مقادیر مجاز از کلیدهای SVG ریپو می‌آیند (پایین). */
  riwaya: 'hafs' | 'warsh' | 'qalon' | 'douri' | 'shubah';
  /** رسم. مقدار 'uthmani' از متن تنزیل ریپو؛ 'indopak' پیشنهادی جدید است. */
  rasm: 'uthmani' | 'indopak';
  /** نسخهٔ چیدمان همان چاپ، مثل 'v2' یا 'v4'. */
  layoutVersion: string;
  /** شماره‌گذاری صفحهٔ همان چاپ. */
  pageNumbering: { totalPages: number; firstPage: number; lastPage: number };
  /** شناسهٔ دارایی صفحه، مثل 'qcf-v2-p001'؛ مبنای ساخت URL چانک/فونت/تصویر. */
  pageAssetId: string;
  /**
   * طرح هویت کلمهٔ این چاپ: هویتِ معناییِ کانونی همیشه `surah:ayah:word` یک‌مبنا است؛
   * این فیلد فقط روشِ نگاشتِ دادهٔ همان چاپ به آن هویت را ثبت می‌کند.
   * هر چاپ روشِ خودش را دارد — یک مقدارِ ثابت برای همهٔ چاپ‌ها ممنوع است.
   */
  wordIdentityScheme: WordIdentityScheme;
  /** طرح مرجع صوتی: تایمینگ کلمه به کدام مرجع صوتی وصل است. */
  audioReferenceScheme: string;
}
```

**استناد ریپو:** پنج روایت از `SVG_MUSHAF_KEYS` در `apps/web/lib/quran-svg-page.ts:70-78`؛ پیش‌فرض `'hafs/kfqc'` در همان فایل سطر ۸۰. شمار آیات هر روایت در `SVG_MUSHAF_AYAH_COUNTS` در همان فایل سطرهای ۹۰–۹۶ (حفص ۶۲۳۶، ورش ۶۲۱۴، قالون ۶۲۱۴، دوری ۶۲۱۸، شعبه ۶۲۳۶). قانون «شمارهٔ صفحه همیشه با کلید مصحف سفر می‌کند» از کامنت همان فایل سطرهای ۶۰–۶۸.

**ناورداها:**

1. `editionId` یکتاست؛ دو چاپ هرگز یک `editionId` ندارند؛ برچسب نمایشی چاپ فقط از همین هویت می‌آید.
2. `pageNumbering.totalPages === lastPage - firstPage + 1`؛ برای مدنی ۶۰۴ و برای هندوپاک ۶۱۰ است.
3. `riwaya` و `rasm` هرگز از هم جدا حمل نمی‌شوند؛ شمارهٔ صفحهٔ یک روایت هرگز روی روایت دیگر به کار نمی‌رود (ورش ص ۴۲ ≠ حفص ص ۴۲).
4. `wordIdentityScheme.canonical` در همهٔ چاپ‌ها یکی است (`surah:ayah:word` یک‌مبنا)؛ آنچه میان چاپ‌ها فرق می‌کند `mapping` است. اگر روشِ نگاشتِ یک چاپ عوض شد، `editionId` جدید لازم است، نه تغییرِ بی‌صدای طرح؛ `qulId` هرگز هویتِ معنایی تلقی نمی‌شود (رجوع به §۲٫۵).

### ۲٫۲ `EditionManifest` — رکورد کامل یک چاپ

```typescript
export type LicenceStatus =
  | 'verified'      // مجوز مستقیم خوانده و تأیید شده
  | 'conditional'   // قابل‌استفاده فقط با شرطِ دقیق و قابل‌اثبات (شرط در licenceCondition + مدرک در evidence؛ عبارتِ مبهم مثل «مجوز هنوز بررسی نشده» conditional نیست، بلکه 'unverified' است)
  | 'unverified'   // تأییدنشده — وارد محصول نمی‌شود
  | 'unusable';     // غیرقابل‌استفاده (مثل CC BY-NC-ND)

/**
 * دستهٔ دارایی — مجوزِ هر دسته مستقل بررسی می‌شود؛ هیچ دسته‌ای مجوزِ دستهٔ دیگر را توجیه نمی‌کند.
 * یک `licenceStatus` و یک `dataSha256` برای کلِ Edition کافی نیست.
 */
export type EditionAssetKind =
  | 'quran-text'        // متن قرآن
  | 'page-layout'       // دادهٔ چیدمان صفحه
  | 'font'              // فونت
  | 'glyphs-tajweed'    // گلیف‌ها و دادهٔ تجوید
  | 'page-image'        // تصویر کامل صفحه
  | 'page-vector'       // اثر برداری صفحه
  | 'word-geometry'     // هندسهٔ کلمات
  | 'timing-audio'      // تایمینگ و دادهٔ صوت
  | 'derived-data';     // داده‌های تبدیل‌شده یا مشتق‌شده

/** رکوردِ منشأ و مجوزِ یک دارایی — هر دارایی شناسه، منبع، نسخه، هش، مجوز و مدرکِ خودش را دارد. */
export interface EditionAssetRecord {
  /** شناسهٔ پایدارِ دارایی در Manifest — یکتا در کلِ Manifest؛ شناسهٔ تکراری یا مبهم ممنوع است. */
  assetId: string;
  /**
   * شناسهٔ باندلِ نسخه‌دار، وقتی رکورد یک فایلِ درونِ یک مجموعهٔ چندفایلی است
   * (مثل باندلِ ۶۰۴ فونتِ صفحه‌ای)؛ null وقتی رکورد خودش باندل یا تک‌فایل است.
   * چند رکورد با یک `kind` مجازند، فقط وقتی `assetId` هر یک یکتا باشد —
   * مجموعهٔ چندفایلی هرگز با «دو رکورد برای یک kind» رد نمی‌شود.
   */
  bundleId: string | null;
  /**
   * شناسهٔ فایلِ داخلی درونِ باندل (مثل `'p001'` برای صفحهٔ ۱)؛ null وقتی دارایی تک‌فایل است
   * یا رکورد خودش کلِ باندل را نشان می‌دهد. `assetId` شناسهٔ پایدارِ Manifest است و
   * `resourceKey` شناسهٔ فایلِ صفحه درونِ آن دارایی — این دو هرگز با هم قاطی نمی‌شوند.
   */
  resourceKey: string | null;
  kind: EditionAssetKind;
  source: string;           // منبع اصلی، مثل 'QUL qpc_v2_layout'
  sourceUrl: string | null; // نشانی مستقیمِ منبع؛ null فقط وقتی منبع نشانیِ عمومی ندارد
  sourceVersion: string;
  /**
   * هش SHA-256 فایل واقعی؛ `null` یعنی هشِ واقعیِ همان فایل در دست نیست.
   * `null` به‌تنهایی نه به‌معنای «فایل وجود ندارد» است و نه به‌معنای «هش معتبر است»؛
   * وضعیتِ واقعی در `hashState` صریح ثبت می‌شود و هرگز حدس زده نمی‌شود.
   */
  sha256: string | null;
  /**
   * وضعیتِ صریحِ هش — سه حالتِ جدا، بدونِ ابهام:
   * (۱) `'verified'` — فایل در دست است و هشِ واقعیِ همان فایل محاسبه و ثبت شده؛
   * (۲) `'not-computed'` — فایل در دست است ولی هشِ آن در این مأموریت محاسبه نشده؛
   * (۳) `'unavailable'` — فایل در دسترس نیست (منبعی ندارد).
   * فقط `'verified'` اجازهٔ bundle/cache می‌دهد؛ در دو حالتِ دیگر، `bundleAllowed` باید `false` باشد.
   */
  hashState: 'verified' | 'not-computed' | 'unavailable';
  licence: string;          // نام مجوز، مثل 'SIL OFL 1.1' یا 'CC BY 4.0' یا 'unknown'
  licenceVersion: string | null;
  licenceUrl: string | null; // پیوند مستقیمِ متن/صفحهٔ مجوز؛ بدون آن، وضعیت نمی‌تواند 'verified' باشد
  /**
   * شرطِ دقیقِ حقوقی، فقط وقتی `reviewStatus === 'conditional'` است؛ وگرنه null.
   * شرط باید دقیق و قابل‌اثبات باشد (مثل «انتساب داخلِ محصول بخشوده شده است — LICENSE مخزن، بندِ …»)؛
   * عبارتِ مبهم مثل «مجوز هنوز بررسی نشده» یا «LICENSE باندل خوانده نشده» شرط نیست —
   * چنین رکوردی `'unverified'` است، نه `'conditional'`.
   */
  licenceCondition: string | null;
  rightsHolder: string | null;
  attribution: string | null;   // الزامات انتساب
  commercialLimits: string[];   // محدودیت تجاری و توزیع
  /**
   * جوازِ حقوقیِ مصرفِ دارایی با جوازِ شیوهٔ تحویل جدا است:
   * `bundleAllowed` فقط bundle (قرارگرفتن در بستهٔ محصول)؛ `cacheAllowed` فقط کش/ذخیرهٔ آفلاین؛
   * `remoteAllowed` فقط مصرفِ آنلاین/راه‌دور وقتی مجوز صریحاً آن را مجاز دانسته باشد.
   * جوازِ حقوقیِ مصرف، به‌تنهایی جوازِ bundle/cache/remote نیست؛ هر سه جدا بررسی می‌شوند
   * و دلیلِ هر `false` در `bundleNote` / `cacheNote` / `remoteNote` ثبت می‌شود.
   */
  bundleAllowed: boolean;
  bundleNote: string | null;
  cacheAllowed: boolean;
  cacheNote: string | null;
  remoteAllowed: boolean;
  remoteNote: string | null;
  reviewStatus: LicenceStatus;
  reviewedAt: string | null;
  evidence: string | null;      // مدرک رسمیِ تصمیمِ مجوز (صفحهٔ خوانده‌شده، ایمیل، شمارهٔ تیکت)
}

/** مانیفستِ دارایی‌های یک چاپ: منشأ و مجوزِ هر دارایی جدا ثبت می‌شود. */
export interface EditionAssetManifest {
  identity: MushafIdentity;
  assets: EditionAssetRecord[];
}

/**
 * محاسبهٔ محافظه‌کارانهٔ وضعیتِ مجوزِ کلِ چاپ از دارایی‌های ضروریِ یک نوعِ رندر — Fail Closed.
 * قوانینِ کامل (هر تخلف → `'unverified'`، مگر `'unusable'` که صریح است):
 * (۱) اگر `requiredKinds` خالی باشد، نتیجه هرگز `'verified'` نیست (خلأ به‌معنای تأیید نیست)؛
 * (۲) `reviewStatus` هر داراییِ ضروری باید دقیقاً یکی از چهار مقدارِ `LicenceStatus` باشد —
 *     مقدارِ ناشناخته، null یا غایب → `'unverified'`؛
 * (۳) ناوردای SHA-256: `hashState: 'verified'` فقط با `sha256` واقعی و معتبر (۶۴ کاراکترِ هگز)؛
 *     `hashState: 'not-computed'` باید `sha256: null` باشد (هشِ جعلی یا «تأییدشده» ممنوع)؛
 *     `hashState: 'unavailable'` یعنی فایل در دسترس نیست و `sha256` باید `null` باشد؛
 *     هر ناسازگاریِ `sha256` با `hashState` → `'unverified'`؛
 * (۴) `bundleAllowed: true` فقط وقتی معتبر است که `hashState === 'verified'` و `reviewStatus`
 *     برابر `'verified'` یا `'conditional'` باشد؛ `bundleAllowed: true` ناسازگار → `'unverified'`
 *     (تابع، `bundleAllowed` را مستقل راستی‌آزمایی می‌کند، نه اینکه به مقدارِ ثبت‌شده اعتماد کند)؛
 *     همین قاعده برای `cacheAllowed` برقرار است؛ `remoteAllowed: true` نیازمندِ جوازِ صریحِ
 *     مصرفِ آنلاین در مجوز/مدرک است — سکوتِ مجوز، جوازِ remote نیست؛
 * (۵) `'conditional'` فقط وقتی پذیرفته می‌شود که `licenceCondition` دقیق و غیرخالی باشد و
 *     `evidence` غیر-null باشد؛ شرطِ مبهم یا غایب → `'unverified'`؛
 *     عبارتِ «مجوز هنوز بررسی نشده» یا «LICENSE باندل خوانده نشده» conditional نیست؛
 * (۶) هر نوعِ ضروری دست‌کم یک رکورد در Manifest داشته باشد — غایب یعنی `'unverified'`؛
 *     چند رکورد با یک `kind` مجازند (مجموعهٔ چندفایلی، مثل ۶۰۴ فونت) فقط وقتی `assetId` هر یک
 *     یکتا باشد و هر رکورد `resourceKey` یا `bundleId` خودش را داشته باشد؛
 *     شناسهٔ تکراری (`assetId` دو بار) در کلِ Manifest یعنی `'unverified'`؛
 * (۷) اگر هر داراییِ ضروری `'unusable'` باشد → `'unusable'`؛ وگرنه اگر هر کدام `'unverified'` باشد
 *     → `'unverified'`؛ وگرنه اگر هر کدام `'conditional'` باشد → `'conditional'`؛ وگرنه `'verified'`.
 * بررسی‌های ساختاری (۲) تا (۵) روی **همهٔ** رکوردهای Manifest انجام می‌شوند — رکوردِ ناسازگار
 * در هر جای Manifest، کلِ محاسبه را Fail Closed می‌کند؛ تجمیعِ وضعیت (۷) فقط روی دارایی‌های ضروری است.
 * داراییِ غایب یا بررسی‌نشده هرگز به مسیرِ خروجیِ تأییدشده نمی‌رسد.
 * وضعیتِ کلِ چاپ هرگز مقدارِ دستیِ مبهم نیست.
 */
export function editionLicenceStatus(
  manifest: EditionAssetManifest,
  requiredKinds: EditionAssetKind[],
): LicenceStatus {
  if (requiredKinds.length === 0) return 'unverified'; // خلأ هرگز «تأییدشده» نیست
  const seenIds = new Set<string>();
  for (const a of manifest.assets) {
    if (seenIds.has(a.assetId)) return 'unverified'; // شناسهٔ مبهم — Fail Closed
    seenIds.add(a.assetId);
  }
  const VALID_STATUSES: LicenceStatus[] = ['verified', 'conditional', 'unverified', 'unusable'];
  const SHA256_RE = /^[0-9a-f]{64}$/;
  for (const a of manifest.assets) {
    // (۲) وضعیتِ بررسی باید دقیقاً یکی از چهار مقدارِ مجاز باشد.
    if (!VALID_STATUSES.includes(a.reviewStatus)) return 'unverified';
    // (۳) ناوردای SHA-256: وضعیتِ هش با مقدارِ هش باید بخواند.
    if (a.hashState === 'verified' && (a.sha256 === null || !SHA256_RE.test(a.sha256))) return 'unverified';
    if (a.hashState === 'not-computed' && a.sha256 !== null) return 'unverified'; // هشِ جعلی یا «تأییدشده» ممنوع
    if (a.hashState === 'unavailable' && a.sha256 !== null) return 'unverified';
    // (۴) bundle/cache فقط با هشِ تأییدشده + وضعیتِ بررسیِ روشن؛ remote فقط با جوازِ صریح.
    if (a.bundleAllowed && !(a.hashState === 'verified' && (a.reviewStatus === 'verified' || a.reviewStatus === 'conditional'))) return 'unverified';
    if (a.cacheAllowed && !(a.hashState === 'verified' && (a.reviewStatus === 'verified' || a.reviewStatus === 'conditional'))) return 'unverified';
    if (a.remoteAllowed && (a.reviewStatus === 'unverified' || a.reviewStatus === 'unusable')) return 'unverified';
    // (۵) conditional فقط با شرطِ دقیق + مدرک.
    if (a.reviewStatus === 'conditional' && (a.licenceCondition === null || a.licenceCondition.trim() === '' || a.evidence === null)) return 'unverified';
  }
  for (const kind of requiredKinds) {
    const found = manifest.assets.filter((a) => a.kind === kind);
    if (found.length === 0) return 'unverified'; // غایب — Fail Closed
    // چند رکورد برای یک kind فقط برای مجموعهٔ چندفایلی مجاز است؛ یکتاییِ assetId بالاتر چک شد.
  }
  const required = manifest.assets.filter((a) => requiredKinds.includes(a.kind));
  if (required.some((a) => a.reviewStatus === 'unusable')) return 'unusable';
  if (required.some((a) => a.reviewStatus === 'unverified')) return 'unverified';
  if (required.some((a) => a.reviewStatus === 'conditional')) return 'conditional';
  return 'verified';
}

/**
 * مجوزِ هر نوعِ رندر، جدا از وضعیتِ کلیِ چاپ محاسبه می‌شود.
 * وضعیتِ کلیِ چاپ (بدترین وضعیت میانِ **همهٔ** دارایی‌های ثبت‌شده) با مجوزِ یک نوعِ خروجیِ مشخص یکی نیست:
 * مثلاً متنِ تنزیل ممکن است برای Text Flow روشن باشد، در حالی که فونت یا چیدمان برای Reconstructed Layout
 * «تأییدنشده» است. هر نوعِ خروجی فقط از دارایی‌هایی که واقعاً مصرف می‌کند مجوز می‌گیرد — نه کمتر، نه بیشتر.
 */
/**
 * جوازِ تحویلِ یک نوعِ خروجی — جدا از جوازِ حقوقیِ مصرف (`allowed`).
 * `allowed: true` به‌تنهایی به‌معنای «قابلِ تولید» نیست: تا شیوهٔ واقعیِ تأمین/تحویلِ دارایی
 * (باندل، کش، یا مصرفِ آنلاین) مشخص و مجاز نباشد، خروجی واردِ تولید نمی‌شود.
 * - `bundle`: دارایی در بستهٔ محصول قرار می‌گیرد (نیازمندِ `bundleAllowed` + هشِ تأییدشده)؛
 * - `cache`: دارایی کش/آفلاین می‌شود (نیازمندِ `cacheAllowed` + هشِ تأییدشده)؛
 * - `remote`: دارایی آنلاین مصرف می‌شود (نیازمندِ جوازِ صریحِ مصرفِ آنلاین در مجوز)؛
 * - `method: 'none'`: هیچ شیوهٔ تحویلی مجاز نیست — خروجی، حتی با `allowed: true`، تولیدی نیست.
 */
export interface DeliveryEligibility {
  bundle: boolean;
  cache: boolean;
  remote: boolean;
  /** شیوهٔ واقعیِ تحویل که برای تولید انتخاب شده؛ `'none'` یعنی تولید مسدود است. */
  method: 'bundle' | 'cache' | 'remote' | 'none';
  methodNote: string | null;
}

export interface RenderEligibility {
  /** نوعِ خروجی (بدونِ `'unknown'` — برای `'unknown'` هیچ مجوزی محاسبه نمی‌شود). */
  kind: Exclude<PageRenderKind, 'unknown'>;
  /** آیا این نوعِ خروجی با دارایی‌های امروز مجاز است. */
  allowed: boolean;
  /** دارایی‌هایی که این نوعِ خروجی واقعاً مصرف می‌کند (از `REQUIRED_ASSETS`) — نه کمتر، نه بیشتر. */
  requiredAssets: EditionAssetKind[];
  /** وضعیتِ مجوزِ محاسبه‌شده از دقیقاً همان دارایی‌ها (`editionLicenceStatus`). */
  status: LicenceStatus;
  /** دلیلِ مجاز/غیرمجازبودن — نامِ داراییِ مسدودکننده، اگر هست. */
  reason: string;
  /** جوازِ تحویل (باندل/کش/راه‌دور) — جدا از جوازِ حقوقیِ `allowed`؛ `allowed: true` بدونِ شیوهٔ تحویلِ مجاز، تولیدی نیست. */
  delivery: DeliveryEligibility;
}

/**
 * دارایی‌های ضروریِ هر نوعِ رندر (تعریفِ کاملِ نوعِ رندر در §۲٫۴).
 * - `facsimile` فونتِ صفحه را لازم ندارد، چون متن داخلِ تصویر است؛
 * - `derived-vector` فقط دارایی‌هایی را لازم دارد که بردار واقعاً از آن‌ها ساخته شده است؛
 * - `reconstructed-layout` چیدمان و فونتِ واقعیِ مصرف‌شده را لازم دارد؛
 *   گلیف‌های تجوید (`glyphs-tajweed`) فقط وقتی ضروری‌اند که خروجی واقعاً آن‌ها را مصرف کند
 *   (رندرِ رنگِ تجوید) — بازسازیِ بدونِ تجوید آن‌ها را لازم ندارد (رجوع به `REQUIRED_ASSETS_TAJWEED`)؛
 * - `text-flow` فقط متن و مجوزِ همان متن را مصرف می‌کند؛
 * - هیچ نوعی `word-geometry` یا `timing-audio` را لازم ندارد — هندسه و تایمینگ،
 *   قابلیت‌های تعاملی‌اند، نه پیش‌نیازِ رندرِ لایهٔ پایه.
 * `'unknown'`: نوعِ خروجی اثبات‌نشده — هیچ داراییِ ضروری‌ای ندارد و
 * `editionLicenceStatus` برای آن (required خالی) `'unverified'` برمی‌گرداند؛
 * `'unknown'` هرگز به مسیرِ خروجیِ تأییدشده نمی‌رسد.
 */
export const REQUIRED_ASSETS: Record<PageRenderKind, EditionAssetKind[]> = {
  'facsimile': ['quran-text', 'page-image'],
  'derived-vector': ['quran-text', 'page-vector'],
  'reconstructed-layout': ['quran-text', 'page-layout', 'font'],
  'text-flow': ['quran-text'],
  'unknown': [],
};

/**
 * داراییِ افزودهٔ بازسازیِ مصرف‌کنندهٔ تجوید: گلیف‌های تجوید فقط وقتی ضروری‌اند که خروجی
 * واقعاً آن‌ها را مصرف کند (رندرِ رنگِ تجوید). بازسازیِ بدونِ تجوید، `glyphs-tajweed` لازم ندارد
 * و نبودِ آن، مجوزِ بازسازی را مسدود نمی‌کند. مجوزِ بازسازیِ تجویددار =
 * `editionLicenceStatus` روی `REQUIRED_ASSETS['reconstructed-layout'] + REQUIRED_ASSETS_TAJWEED`.
 */
export const REQUIRED_ASSETS_TAJWEED: EditionAssetKind[] = ['glyphs-tajweed'];

export interface EditionManifest {
  identity: MushafIdentity;
  /** نام نمایشی، مثل 'مصحف مدینه ۱۴۲۱'. */
  displayName: string;
  /** ناشر، اگر معلوم باشد؛ وگرنه null — نه حدس. */
  publisher: string | null;
  /** سال چاپ (هجری)، اگر معلوم باشد؛ وگرنه null. */
  printYearHijri: number | null;
  /** تعداد صفحات؛ از identity.pageNumbering مشتق می‌شود. */
  pageCount: number;
  /** تعداد خطوط در صفحه (مدنی ۱۵). برای هندوپاک در ریپو «نامشخص». */
  linesPerPage: number | null;
  /** مانیفستِ دارایی‌ها — منشأ و مجوزِ هر دارایی جدا. */
  assets: EditionAssetManifest;
  /**
   * وضعیتِ مجوزِ کلِ چاپ — مشتق‌شده از **همهٔ** دارایی‌های ثبت‌شدهٔ چاپ
   * (بدترین وضعیت میانِ آن‌ها، با قاعدهٔ `editionLicenceStatus` روی همهٔ kindهای موجود)،
   * نه مقدارِ دستی و مبهم و نه فقط از دارایی‌های یک نوعِ رندر.
   */
  licenceStatus: LicenceStatus;
  licenceNote: string;
  /** محدودیت‌های مصرف، مثل 'no-commercial-print' یا 'attribution-required'. */
  usageLimits: string[];
  /** وضعیت راستی‌آزمایی: چه چیزی، کی، با چه مرجعی چک شده است. */
  verification: { checkedAt: string | null; checkedAgainst: string | null; result: string };
  /**
   * مجوزِ هر نوعِ رندر، جدا و از دقیقاً همان دارایی‌هایی که آن نوع مصرف می‌کند
   * (`RenderEligibility` — `editionLicenceStatus` روی `REQUIRED_ASSETS` همان نوع).
   */
  renderEligibility: RenderEligibility[];
  /**
   * بالاترین نوعِ رندرِ مجاز — مشتق‌شده از `renderEligibility`: اولین نوعِ مجاز در ترتیبِ
   * `facsimile` → `derived-vector` → `reconstructed-layout` → `text-flow`؛
   * اگر هیچ نوعی مجاز نباشد، مقدار `'unknown'` است (نه `'text-flow'` فرضی).
   */
  allowedRender: PageRenderKind;
  /** منشأ فونت، مثل 'qcf-v2' یا 'digital-khatt' — خلاصهٔ خوانا؛ مرجعِ اصلی رکوردِ داراییِ 'font' است. */
  fontSource: string;
  /** منشأ هندسهٔ کلمه؛ امروز برای همهٔ چاپ‌ها 'none' است. */
  geometrySource: string | null;
  /** منشأ تصویر/بردار صفحه؛ امروز برای ۱۴۰۵/۱۴۲۱ قاب‌دار 'none' است. */
  pageSource: string | null;
}

/** قواعدِ غیرقابل‌مذاکرهٔ مجوز (در همهٔ بخش‌های این سند برقرارند): */
export const LICENCE_RULES = [
  'OFL بودن Digital Khatt به معنای مجوز QUL layout نیست.',
  'MIT بودن ابزار به معنای مجوز داده‌های ثالث نیست.',
  'CC BY بودن دادهٔ یک منبع، حقوق KFGQPC یا ناشر دیگری را تغییر نمی‌دهد.',
  'وجود فایل در مخزن به معنای تأیید حقوق استفادهٔ تجاری یا توزیع مجدد نیست.',
  'اگر مجوز یکی از اجزای ضروری بازسازی نامشخص است، آن بازسازی مجاز و تأییدشده معرفی نشود.',
  'allowedRender باید با وضعیت مجوز تمام دارایی‌های ضروری آن نوع رندر سازگار باشد.',
  'داراییِ ضروریِ غایب یا مبهم یا بررسی‌نشده، هرگز به «تأییدشده» نمی‌رسد — خلأ، تأیید نیست.',
  'وضعیتِ کلیِ چاپ (بدترینِ همهٔ دارایی‌ها) به همهٔ نوع‌های رندر تعمیم داده نمی‌شود؛ هر نوع فقط از دارایی‌های خودش مجوز می‌گیرد.',
  '`sha256: null` به‌تنهایی نه هشِ معتبر است و نه نشانهٔ نبودِ فایل؛ bundle/cache فقط با `hashState: \'verified\'` مجاز است.',
  '`conditional` فقط با شرطِ دقیق و قابل‌اثبات + مدرک است؛ «مجوز هنوز بررسی نشده» conditional نیست، بلکه `unverified` است.',
  'جوازِ حقوقیِ مصرف با جوازِ bundle/cache/remote یکی نیست؛ `RenderEligibility.allowed: true` بدونِ شیوهٔ تحویلِ مجاز (`delivery.method !== \'none\'`)، تولیدی نیست.',
  'گلیف‌های تجوید فقط وقتی ضروری‌اند که خروجی واقعاً آن‌ها را مصرف کند؛ بازسازیِ بدونِ تجوید آن‌ها را لازم ندارد.',
  'هشِ محاسبه‌نشده هرگز به‌عنوانِ هشِ تأییدشده ثبت نمی‌شود؛ `hashState: \'not-computed\'` باید `sha256: null` باشد.',
] as const;
```

**استناد ریپو:** تعداد صفحات ۶۰۴ از `V2MushafIndex.pageCount` (`apps/web/lib/quran-mushaf-v2.ts:146`) و ۶۱۰ صفحهٔ هندوپاک از `apps/web/public/quran-mushaf-dk-indopak.json`. چیدمان ۱۵خطی V2 از سربرگ `apps/web/lib/quran-mushaf-v2.ts:1-13`. وضعیت‌های مجوز از جدول §۵ گزارش PR-1B می‌آیند (DK ‏OFL 1.1 تأییدشده؛ QCF/QUL ‏«تأییدنشده»؛ مصحف التجويد و هندوپاک قدرة‌الله CC BY-NC-ND ‏«غیرقابل‌استفاده»).

**ناورداها:**

1. `licenceStatus` وضعیتِ کلیِ چاپ است (بدترینِ **همهٔ** دارایی‌های ثبت‌شده) و `renderEligibility` مجوزِ هر نوعِ رندر است (از دقیقاً دارایی‌های همان نوع)؛ `allowedRender` بالاترین نوعِ مجاز از `renderEligibility` مشتق می‌شود. مقدارِ دستی که با دارایی‌ها نخواند، خطای قرارداد است.
2. هر داراییِ ضروریِ یک نوعِ رندر باید `reviewStatus` برابر `verified` یا `conditional` داشته باشد؛ اگر حتی یکی `unverified` یا `unusable` باشد، آن نوعِ رندر مجاز نیست. `reviewStatus` فقط یکی از چهار مقدارِ مجاز است — مقدارِ ناشناخته، null یا غایب، Fail Closed به `'unverified'` می‌رسد. `'conditional'` فقط وقتی پذیرفته می‌شود که `licenceCondition` دقیق و قابل‌اثبات باشد و `evidence` غیر-null باشد.
3. ناوردای SHA-256: `hashState: 'verified'` فقط با `sha256` واقعی و معتبر (۶۴ کاراکترِ هگزِ همان فایل)؛ `hashState: 'not-computed'` باید `sha256: null` باشد؛ `hashState: 'unavailable'` یعنی فایل در دسترس نیست و `sha256` باید `null` باشد. `bundleAllowed` و `cacheAllowed` فقط وقتی `true`‌اند که `hashState === 'verified'` **و** `reviewStatus` برابر `verified` یا `conditional` باشد؛ `remoteAllowed` فقط وقتی `true` است که مجوز صریحاً مصرفِ آنلاین را مجاز دانسته باشد — سکوتِ مجوز، جوازِ remote نیست. `editionLicenceStatus` این سازگاری‌ها را مستقل راستی‌آزمایی می‌کند و به مقدارِ ثبت‌شده اعتماد نمی‌کند. تغییرِ داده بدون تغییرِ `sourceVersion` ممنوع است (همان قانون نسخه‌بندی URL در `apps/web/lib/quran-mushaf-v2.ts:38-44`).
4. `pageCount` باید با `identity.pageNumbering.totalPages` برابر باشد.
5. `geometrySource` تا وقتی `null` است، هیچ `WordGeometry`ای برای آن چاپ پذیرفته نمی‌شود.
6. ترکیبِ (`licenceStatus: 'unverified'` + ‏`allowedRender: 'licensed-rebuild'`) **ممنوع** است: بازسازی تا وقتی مجوزِ چیدمانِ QUL «تأییدنشده» است، مجاز نیست و `allowedRender` فقط `'text-flow'` است.
7. جوازِ حقوقی با جوازِ تحویل جدا است: `RenderEligibility.allowed: true` به‌تنهایی تولیدی نیست؛ تا شیوهٔ واقعیِ تأمین/تحویلِ دارایی در `delivery` مشخص و مجاز نباشد (`delivery.method !== 'none'`)، خروجی واردِ تولید نمی‌شود.
8. مجموعهٔ چندفایلی: یک چاپ می‌تواند ۶۰۴ فونت یا تصویرِ صفحه داشته باشد، بدونِ اینکه مدل آن را به‌اشتباه رد کند — چند رکورد با یک `kind` مجازند، فقط وقتی `assetId` هر یک یکتا باشد. رکوردِ دارایی می‌تواند در سطحِ باندلِ نسخه‌دار تعریف شود و فایلِ داخلیِ آن در `resourceKey` (مثل `'p001'`) ثبت شود؛ شناسهٔ تکراری یا مبهم همچنان ممنوع است و Fail Closed می‌شود.
9. گلیف‌های تجوید فقط وقتی در `requiredAssets` بازسازی می‌آیند که خروجی واقعاً آن‌ها را مصرف کند؛ بازسازیِ بدونِ تجوید فقط `quran-text` + `page-layout` + `font` لازم دارد و نبودِ `glyphs-tajweed` مجوزِ آن را مسدود نمی‌کند.

**مثال (مدنی ۱۴۲۱ — وضعیتِ واقعیِ امروز؛ نسخهٔ کامل در §۴٫۲ سندِ طراحی):**

```typescript
const manifest1421Assets: EditionAssetManifest = {
  identity: madani1421,
  assets: [
    { assetId: 'tanzil-uthmani-v1.1', bundleId: null, resourceKey: null, kind: 'quran-text', source: 'Tanzil Uthmani v1.1',
      sourceUrl: 'https://tanzil.net', sourceVersion: '1.1', sha256: null,
      hashState: 'not-computed',
      licence: 'CC BY 3.0', licenceVersion: '3.0', licenceUrl: 'https://tanzil.net',
      licenceCondition: null,
      rightsHolder: 'Tanzil', attribution: 'CC BY 3.0 attribution', commercialLimits: [],
      bundleAllowed: false, bundleNote: 'hash not recomputed in this revision (hashState: not-computed) — bundle forbidden until the real SHA-256 of this file is computed and recorded; the licence itself is verified, the hash is not',
      cacheAllowed: false, cacheNote: 'hash not computed — cache forbidden until the real SHA-256 is verified',
      remoteAllowed: true, remoteNote: 'CC BY 3.0 allows online consumption from tanzil.net',
      reviewStatus: 'verified',
      reviewedAt: '2026-11-24', evidence: 'THIRD_PARTY_NOTICES.md record (licence verified; hash not recomputed in this revision)' },
    { assetId: 'qul-qpc-v2-layout', bundleId: null, resourceKey: null, kind: 'page-layout', source: 'QUL qpc_v2_layout',
      sourceUrl: 'https://qul.tarteel.ai/resources/10/copyright', sourceVersion: '1',
      sha256: '73e4bcfe97e8786fa593cbf50457868e9c9448027c1e45bc399628ba55bfc845',
      hashState: 'verified',
      licence: 'unknown', licenceVersion: null,
      licenceUrl: 'https://qul.tarteel.ai/resources/10/copyright',
      licenceCondition: null,
      rightsHolder: null, attribution: null, commercialLimits: [],
      bundleAllowed: false, bundleNote: 'licence unverified — no bundle until written confirmation',
      cacheAllowed: false, cacheNote: 'licence unverified',
      remoteAllowed: false, remoteNote: 'licence unverified — no online consumption until written confirmation',
      reviewStatus: 'unverified', reviewedAt: '2026-11-24',
      evidence: 'QUL copyright page: "We don\'t have copyright information for this resource."; Issue #596 shows only the question' },
    { assetId: 'qcf-v2-page-fonts', bundleId: null, resourceKey: null, kind: 'font', source: 'QCF2 page fonts (604 WOFF2)',
      sourceUrl: null, sourceVersion: '2010-EULA', sha256: null,
      hashState: 'not-computed',
      licence: 'unknown', licenceVersion: null, licenceUrl: null,
      licenceCondition: null,
      rightsHolder: 'King Fahd Glorious Qur’an Printing Complex', attribution: null,
      commercialLimits: ['EULA 2010: cannot be Sold, Modified, Altered, Translated, Reverse Engineered'],
      bundleAllowed: false, bundleNote: 'EULA in repo; origin of Drive files unknown; KFGQPC copyright page not read',
      cacheAllowed: false, cacheNote: 'licence unverified',
      remoteAllowed: false, remoteNote: 'licence unverified',
      reviewStatus: 'unverified', reviewedAt: '2026-11-24', evidence: 'apps/web/public/fonts/qcf-v2/EULA.txt' },
  ],
};

const manifest1421: EditionManifest = {
  identity: madani1421,
  displayName: 'مصحف مدینه ۱۴۲۱',
  publisher: 'مجمع ملک فهد',
  printYearHijri: 1421,
  pageCount: 604,
  linesPerPage: 15,
  assets: manifest1421Assets,
  // مشتق‌شده — وضعیتِ کلیِ چاپ: بدترینِ همهٔ دارایی‌های ثبت‌شده ('unverified'، چون چیدمان و فونت 'unverified'‌اند).
  // مجوزِ هر نوع جدا: فقط 'text-flow' مجاز است (فقط متنِ تنزیلِ دارای مجوزِ verified)؛
  // بازسازی نیازمند page-layout + font است → مجاز نیست؛ facsimile و derived-vector هم داراییِ ضروری‌شان را ندارند → مجاز نیستند.
  licenceStatus: 'unverified',
  licenceNote: 'چیدمان QUL در PR-1B به «تأییدنشده» تنزل کرد (Issue #596 بازتأیید نشد)؛ فونت QCF2 هم «تأییدنشده» است. بازسازیِ ۱۴۲۱ تا تأییدِ کتبیِ هر دو، مجاز نیست.',
  usageLimits: [],
  verification: { checkedAt: '2026-11-24', checkedAgainst: 'QUL issue #596', result: 'unverified' },
  renderEligibility: [
    { kind: 'facsimile', allowed: false, requiredAssets: ['quran-text', 'page-image'], status: 'unverified',
      reason: 'page-image has no licensed source (asset recorded as source none, hashState unavailable)',
      delivery: { bundle: false, cache: false, remote: false, method: 'none', methodNote: 'page-image asset missing — no delivery method available' } },
    { kind: 'derived-vector', allowed: false, requiredAssets: ['quran-text', 'page-vector'], status: 'unverified',
      reason: 'page-vector asset missing from manifest',
      delivery: { bundle: false, cache: false, remote: false, method: 'none', methodNote: 'page-vector asset missing — no delivery method available' } },
    { kind: 'reconstructed-layout', allowed: false, requiredAssets: ['quran-text', 'page-layout', 'font'], status: 'unverified',
      reason: 'page-layout, font are unverified (glyphs-tajweed is required only when the reconstruction actually consumes tajweed glyphs; it is also unverified)',
      delivery: { bundle: false, cache: false, remote: false, method: 'none', methodNote: 'page-layout and font unverified — no delivery method available' } },
    { kind: 'text-flow', allowed: true, requiredAssets: ['quran-text'], status: 'verified',
      reason: 'quran-text (Tanzil CC BY 3.0) verified',
      delivery: { bundle: false, cache: false, remote: true, method: 'remote', methodNote: 'Tanzil text consumed online from tanzil.net under CC BY 3.0; bundle/cache forbidden until the real SHA-256 is computed (hashState: not-computed)' } },
  ],
  allowedRender: 'text-flow',
  fontSource: 'digital-khatt',
  geometrySource: null,
  pageSource: null,
};
```

### ۲٫۳ `PageLayout` — چیدمان یک صفحه در یک چاپ

```typescript
/**
 * نوعِ عنصرِ غیرکلمه روی صفحهٔ چاپی — هیچ‌یک از این‌ها کلمه نیستند و هرگز
 * با `WordIdentity` ثبت نمی‌شوند. هویتِ معنایی فقط برای کلماتِ واقعیِ قرآن است.
 */
export type PageElementKind =
  | 'ayah-end-marker'  // نشانِ پایانِ آیه (مثل ۝ یا عددِ آیه در دایره)
  | 'waqf-mark'        // نشانهٔ وقف (مثل ۜ یا ۛ)
  | 'sajda-marker'     // نشانهٔ سجده
  | 'juz-marker'       // نشانهٔ جزء
  | 'hizb-marker'      // نشانهٔ حزب
  | 'rub-marker'       // ربع/نشانِ چاپیِ دیگر (۞ و مانند آن)
  | 'surah-header'     // سربرگِ سوره (نام + شماره)
  | 'basmala-line'     // خطِ جدای بسمله (سوره‌های ۲ تا ۱۱۴) — عنصرِ بصری، نه کلمه
  | 'decoration'       // عناصرِ تزئینیِ چاپ
  | 'page-number'      // شمارهٔ چاپیِ صفحه
  | 'other';           // عنصرِ مستقلِ دیگرِ یک چاپِ مشخص (با توضیح در `label`)

/** یک عنصرِ غیرکلمه در یک خط — جایگاهِ چاپیِ آن با `positionInLine` حفظ می‌شود. */
export interface PageElement {
  /** شناسهٔ یکتای عنصر در چاپ، مثل `'1:1:end'` برای نشانِ پایانِ آیهٔ ۱:۱. */
  elementId: string;
  kind: PageElementKind;
  surah: number | null;
  ayah: number | null;
  /** جایگاه در خط، صفرمبنا در میانِ همهٔ آیتم‌های همان خط (کلمه + عنصر). */
  positionInLine: number;
  /** متنِ نمایشیِ عنصر، اگر دارد (مثل عددِ آیه)؛ وگرنه null. */
  label: string | null;
}

/** نگاشتِ عنصرِ غیرکلمه به شناسه‌های ذخیره‌شدهٔ یک چاپِ مشخص — جدا از `EditionWordMapping`. */
export interface EditionElementMapping {
  editionId: string;
  elementId: string;
  /** شناسهٔ عنصر در دادهٔ همان چاپ (مثل شناسهٔ QUL توکنِ نشان)؛ null وقتی نماینده ندارد. */
  sourceElementId: string | null;
  mappingStatus: MappingStatus;
  mappingEvidence: string | null;
}

export type PageLine =
  | { kind: 'header'; surah: number; name: string }
  | { kind: 'basmala' }
  | {
      kind: 'text';
      centered: boolean;
      leadAyah: number | null;
      leadSurah: number | null;
      /**
       * آیتم‌های خط، به ترتیبِ چاپ — کلمه و عنصرِ غیرکلمه در یک آرایهٔ واحد،
       * تا ترتیبِ چاپیِ مخلوطِ «کلمه + نشان» بدونِ ازدست‌رفتنِ ترتیب بازسازی شود.
       * نشانِ پایانِ آیه، وقف، سجده و مانند آن اینجا عنصر است، نه کلمه.
       * منبعِ واحدِ ترتیب، آرایه است و `positionInLine` هر آیتم (کلمه و عنصر) باید
       * دقیقاً با ایندکسِ آن آیتم در همین آرایه برابر باشد — دو منبعِ ترتیب که
       * بتوانند با هم اختلاف داشته باشند، وجود ندارد.
       */
      items: Array<{ kind: 'word'; word: WordIdentity; positionInLine: number } | { kind: 'element'; element: PageElement }>;
    };

export interface PageLayout {
  identity: MushafIdentity;
  /** شمارهٔ صفحهٔ چاپی (۱مبنا). */
  page: number;
  /** خطوط صفحه، به ترتیب از بالا به پایین. */
  lines: PageLine[];
  /** جزء صفحه = جزء آخرین آیهٔ صفحه. */
  juz: number | null;
  /** حزب صفحه = حزب آخرین آیهٔ صفحه. */
  hizb: number | null;
  /** مرزهای آیه/سوره روی این صفحه: «surah:ayah»های یکتا، به ترتیب. */
  ayahRefs: string[];
  /** آیا صفحه با شروع سوره آغاز می‌شود / با پایان سوره تمام می‌شود. */
  startsSurah: boolean;
  endsSurah: boolean;
  /**
   * اطلاعات بسمله — این فیلد فقط **جایگاهِ بصریِ** بسمله روی صفحه را می‌گوید، نه جایگاهِ معناییِ آن را:
   * - `'separate-line'`: بسمله خطِ جدا دارد (سوره‌های ۲ تا ۱۱۴) — عنصرِ بصریِ `basmala-line` است، هویتِ کلمه ندارد؛
   * - `'ayah-1-prefix'`: بسمله خودِ آیهٔ ۱ است (فقط فاتحه) — کلماتِ آن `1:1:1` تا `1:1:4`‌اند و در خطِ متنِ آیهٔ ۱ می‌آیند، نه خطِ جدا؛
   * - `'absent'`: سوره بسمله ندارد (سورهٔ ۹).
   * جایگاهِ معناییِ بسمله در §۲٫۵ ثبت شده است؛ اگر چیدمانِ یک چاپ رفتارِ بصریِ متفاوتی داشت،
   * همان تفاوت در `PageLayout` همان چاپ ثبت می‌شود، نه در قانونِ کلی.
   */
  basmala: { kind: 'separate-line' | 'ayah-1-prefix' | 'absent' };
  /** آیا خط اول صفحه سربرگ سوره است (نام سوره + شماره). */
  hasSurahHeader: boolean;
}
```

**استناد ریپو:** شکل خطوط عیناً از `V2Line` در `apps/web/lib/quran-mushaf-v2.ts:73-89` می‌آید (`t: 'h' | 'b' | 'x'`، `f/l/c/seg/lead`) و شکل خط رندرشده از `V2RenderLine` در همان فایل سطرهای ۴۴۴–۴۵۸. `V2Page` در همان فایل سطرهای ۹۱–۹۷ (`n/juz/hizb/lines`) با قانون «جزء/حزب صفحه = جزء/حزب آخرین آیه». `v2PageAyahs` در همان فایل سطرهای ۴۰۰–۴۱۴ فهرست `"surah:ayah"`های یکتا به ترتیب است. خط بسمله بدون سگمنت چیدمان است (همان فایل سطرهای ۲۴–۲۷). مرزهای جزء/حزب مستقل از چیدمان‌اند و ۳۰ جزء و ۱۲۰ حزب (مقیاس نیم‌حزب) در سربرگ `apps/web/lib/quran-mushaf-v2-boundaries.ts:1-20` ثبت شده‌اند.

**ناورداها:**

1. `lines` فقط «ترتیب و مرز» می‌دهد، نه پیکسل؛ هیچ مختصاتی در `PageLayout` نیست.
2. هر کلمهٔ آیتم‌های `items` باید دقیقاً یک‌بار در صفحه بیاید و ترتیب آن با ترتیب چاپ یکی باشد؛ عناصرِ غیرکلمه در همان آرایه و با `positionInLine` خودشان می‌آیند، پس ترتیبِ مخلوطِ «کلمه + نشان» در یک خط بدونِ ازدست‌رفتن بازسازی می‌شود. **منبعِ واحدِ ترتیب:** `positionInLine` هر آیتم — چه کلمه (`items[i].positionInLine`) و چه عنصر (`items[i].element.positionInLine`) — باید دقیقاً برابرِ ایندکسِ آن آیتم در آرایهٔ `items` باشد؛ هر ناهماهنگیِ `positionInLine` با ترتیبِ آرایه، خطای قرارداد است. پوشش سگمنت‌ها باید دقیق باشد، وگرنه expansion ناموفق است (`ok:false` در `V2Expansion`، ‏`apps/web/lib/quran-mushaf-v2.ts:460-468` — fail-closed، هرگز صفحهٔ اشتباه نمایش داده نمی‌شود).
3. `juz`/`hizb` صفحه فقط از آخرین آیهٔ صفحه خوانده می‌شود، نه از اولین آیه.
4. بسمله — تفکیکِ جایگاهِ بصری از جایگاهِ معنایی: **از نظرِ معنایی** بسملهٔ فاتحه خودِ آیهٔ ۱ است (کلمات `1:1:1` تا `1:1:4`) و بسملهٔ مستقلِ سوره‌های ۲ تا ۱۱۴ هویتِ کلمه ندارد؛ **از نظرِ بصری** در چاپِ مدنی، بسملهٔ فاتحه در خطِ متنِ آیهٔ ۱ می‌آید (نه خطِ جدا) و بسملهٔ مستقلِ سوره‌های ۲ تا ۱۱۴ خطِ جدا دارد (`PageLine` از نوعِ `basmala`). سورهٔ ۹ بسمله ندارد (`absent`). هیچ نمونه‌ای در این سند نباید برای یک موردِ واحد، دو قانونِ متفاوت بگوید.
5. هیچ عنصرِ غیرکلمه‌ای (نشانِ پایانِ آیه، وقف، سجده، جزء/حزب، ربع، سربرگ، تزئین) با `WordIdentity` ثبت نمی‌شود؛ نگاشتِ آن‌ها فقط در `EditionElementMapping` است.

**مثال (ص ۱، مدنی ۱۴۲۱ — خلاصه‌شده از `p1.json`):**

```typescript
const page1Layout: PageLayout = {
  identity: madani1421,
  page: 1,
  lines: [
    { kind: 'header', surah: 1, name: 'سورة الفاتحة' },
    { kind: 'text', centered: true, leadAyah: null, leadSurah: null,
      items: [
        { kind: 'word', word: { surah: 1, ayah: 1, word: 1, key: '1:1:1' }, positionInLine: 0 },
        { kind: 'word', word: { surah: 1, ayah: 1, word: 2, key: '1:1:2' }, positionInLine: 1 },
        { kind: 'word', word: { surah: 1, ayah: 1, word: 3, key: '1:1:3' }, positionInLine: 2 },
        { kind: 'word', word: { surah: 1, ayah: 1, word: 4, key: '1:1:4' }, positionInLine: 3 },
        // نشانِ پایانِ آیهٔ ۱:۱ — عنصر است، نه کلمه؛ جایگاهِ چاپی‌اش با positionInLine حفظ می‌شود.
        { kind: 'element', element: { elementId: '1:1:end', kind: 'ayah-end-marker', surah: 1, ayah: 1, positionInLine: 4, label: '١' } },
      ] },
    // … پنج خط متنی دیگر تا پایان آیهٔ ۷
  ],
  juz: 1, hizb: 1,
  ayahRefs: ['1:1', '1:2', '1:3', '1:4', '1:5', '1:6', '1:7'],
  startsSurah: true, endsSurah: true,
  basmala: { kind: 'ayah-1-prefix' }, // در فاتحه بسمله خودِ آیهٔ ۱ است (جایگاهِ معنایی) و در خطِ متنِ آیهٔ ۱ می‌آید (جایگاهِ بصری) — نه خطِ جدا
  hasSurahHeader: true,
};
```

### ۲٫۴ `PageRenderer` — رندر لایهٔ پایه (چهار نوعِ صریحِ خروجی، بدون Boolean آزاد)

```typescript
/**
 * نوعِ صریحِ خروجیِ رندر — جایگزینِ Boolean آزادِ `isRealPrintedPage` در نسخهٔ پیشین.
 * یک Boolean آزاد روی هر نوعِ رندری می‌توانست `true` شود، پس هیچ تضمینی نمی‌داد؛
 * این نوعِ جداگانه، «صفحهٔ واقعیِ چاپی» را فقط برای Facsimile دارای منبع و مجوزِ معتبر نگه می‌دارد.
 * این نوع فقط **نوعِ خروجی** را می‌گوید، نه نسلِ رندرر را (رجوع به `RendererGeneration`):
 * رندررِ `legacy` می‌تواند هر یک از این نوع‌ها را بدهد و `legacy` هرگز نوعِ خروجی نیست.
 * `'unknown'` یعنی نوعِ خروجی اثبات نشده است — نه حدس، نه پیش‌فرضِ «واقعی».
 */
export type PageRenderKind =
  | 'facsimile'            // تصویرِ کاملِ قاب‌دارِ یک صفحه از یک چاپِ مشخصِ چاپی
  | 'derived-vector'       // اثرِ برداریِ مشتق‌شده از چاپ، با محدودیت‌های اعلام‌شده (قاب یا اجزا حذف‌شده)
  | 'reconstructed-layout' // صفحهٔ بازسازی‌شده از دادهٔ چیدمان + فونت
  | 'text-flow'            // نمایشِ متنی با شکستِ خطِ عمومی یا قالب‌بندی
  | 'unknown';             // نوعِ خروجی اثبات‌نشده — هرگز به‌عنوانِ نوعِ واقعی معرفی نمی‌شود

/**
 * نسلِ رندرر — مفهومی جدا از نوعِ خروجی.
 * `legacy` یعنی رندررهای امروز (V2/V4/DK/QPC1/متن تنزیل)؛ `unified` یعنی موتورِ یکپارچهٔ تازه.
 * نسل، نوعِ خروجی را تعیین نمی‌کند: رندررِ legacy می‌تواند SVG، بازسازی، خطوط یا متن بدهد،
 * و موتورِ unified هم می‌تواند هر نوعِ خروجی‌ای بدهد — نوعِ خروجی فقط از داده و مجوزِ همان خروجی خوانده می‌شود.
 */
export type RendererGeneration = 'legacy' | 'unified';

export interface RenderResult {
  /** نوعِ رندرِ واقعی — هرگز دروغ نمی‌گوید. */
  renderKind: PageRenderKind;
  /** نسلِ رندرری که این خروجی را ساخته (`legacy` / `unified`) — جدا از نوعِ خروجی. */
  rendererGeneration: RendererGeneration;
  /** هویتِ چاپی که کاربر درخواست کرده بود (هرگز عوض نمی‌شود، حتی اگر fallback رخ دهد). */
  requestedIdentity: MushafIdentity;
  /**
   * هویت چاپی که واقعاً رندر شد — دادهٔ همان چاپ.
   * برای Text Flow عمومیِ بدونِ چاپِ چاپی، مقدار `null` است: متنِ تنزیل هویتِ چاپِ مدنی را جعل نمی‌کند.
   * برای `qpc1-lines` هم هویت فقط وقتی ثبت می‌شود که چاپِ واقعیِ خطوط معلوم باشد؛ وگرنه `null`.
   */
  renderedIdentity: MushafIdentity | null;
  /** آیا fallback رخ داده و به چه چیزی سقوط کرده است. */
  fellBack: boolean;
  /** دلیل fallback، برای نمایش صادقانه به کاربر و ثبت در Diagnostics. */
  fallbackReason: string | null;
  /**
   * قابلیتِ ردیابیِ هر خروجی: چاپ، شمارهٔ صفحه، نوعِ منبع، شناسهٔ دارایی،
   * ناشر/دارندهٔ حقوق، منشأ داده، وضعیت مجوز، نسلِ رندرر، محدودیت‌های بصری و محتوایی.
   */
  trace: {
    /** چاپِ درخواستی (از `requestedIdentity`). */
    requestedEditionId: string;
    /** چاپِ واقعاً رندرشده؛ `null` وقتی خروجی هویتِ چاپی ندارد (Text Flow عمومی). */
    editionId: string | null;
    page: number;
    sourceKind: SourceKind;
    assetId: string | null;
    /** شناسهٔ فایلِ صفحه درونِ دارایی (مثل `'p001'`)؛ null وقتی دارایی تک‌فایل است یا خروجی هویتِ چاپی ندارد. */
    resourceKey: string | null;
    publisher: string | null;
    dataOrigin: string;
    licenceStatus: LicenceStatus;
    rendererGeneration: RendererGeneration;
    visualLimits: string[];
    contentLimits: string[];
  };
  /** برچسبِ صادقانه برای UI — 'صفحهٔ واقعیِ چاپی' فقط برای facsimile است. */
  uiLabel: 'صفحهٔ واقعیِ چاپی' | 'برداریِ مشتق‌شده' | 'بازسازی‌شده' | 'متن' | 'نمایشِ قدیمی';
}

/**
 * خروجیِ یکپارچهٔ رندرر — قراردادِ واحدی که خروجیِ رندرر و Diagnostics را به همان داده وصل می‌کند.
 * `PageRenderer.render()` همین را برمی‌گرداند، نه فقط `RenderResult`:
 * - دادهٔ صفحه و Provenance همان داده جدایی‌ناپذیرند (`data` + `provenance` + `assetProvenances` در یک پاکت)؛
 * - `diagnostics` از همان پاکتِ Provider گرفته می‌شود (`diagnostics.provenance` همان `provenance` است)؛
 * - Provenance همهٔ دارایی‌های مؤثر در `assetProvenances` ثبت می‌شود؛
 * - Provenance یک fetch یا کشِ دیگر، جای Provenance دادهٔ واقعی را نمی‌گیرد؛
 * - صفحه‌ای بدونِ Provenance معتبر، خروجیِ تأییدشده منتشر نمی‌شود (`ok: false` با `errorKind: 'unverified'`).
 */
export interface RenderedPage {
  /** نتیجهٔ رندرِ لایهٔ پایه. */
  render: RenderResult;
  /** ثبتِ منشأ واقعیِ همان صفحه — از همان پاکتِ Provider، نه از فراخوانیِ مستقل. */
  diagnostics: SourceDiagnostics;
}

export type RenderOutput = ProviderResult<RenderedPage>;

export interface PageRenderer {
  readonly identity: MushafIdentity;
  /** نسلِ این رندرر (`legacy` یا `unified`) — جدا از نوعِ خروجی‌ای که می‌دهد. */
  readonly generation: RendererGeneration;
  /**
   * رندر یک صفحه — خروجیِ یکپارچه (`RenderOutput` = `ProviderResult<RenderedPage>`)، نه فقط `RenderResult`:
   * دادهٔ صفحه، Provenance همان داده، و Diagnostics همان رندر در یک پاکتِ واحد.
   * هرگز متن چاپ دیگر را نمی‌سازد؛ صفحهٔ بدونِ Provenance معتبر، `ok: false` برمی‌گرداند، نه خروجیِ تأییدشده.
   */
  render(page: number): Promise<RenderOutput>;
  /** نوع رندری که این رندرر برای این چاپ می‌تواند بدهد. */
  supportedKinds(): PageRenderKind[];
}
```

**استناد ریپو:** چهار رندرر امروز از توزیع‌کنندهٔ `QuranMushafPage` در `docs/quran/pr1-current-state.md` §۱٫۱ می‌آیند: `pageRenderer = 'standard' | 'digital-khatt' | 'qpc-v4' | 'digital-khatt-indopak'` با تقدم SVG → V2 → خطوط QPC1 → متن تنزیل، و قانون «برای کلید غیرحفص فقط SVG همان مصحف، و در شکست فقط یادداشت — هیچ متن حفصی جایگزین نمی‌شود». خانواده‌های فونت از `apps/web/lib/quran-mushaf-font.ts` می‌آیند (`qcfV2Provider` در سطر ۹۸، خانوادهٔ `DigitalKhatt V2` در سطر ۱۴۴، binding ماژول در سطر ۱۷۲، سقف کش ۱۲ خانواده در سطر ۱۹۱).

**قوانین رندر (در نوع کدگذاری شده):**

1. فقط **Facsimile** دارای منبع و مجوزِ معتبر، «تصویرِ کاملِ صفحهٔ چاپی» نامیده می‌شود (`uiLabel: 'صفحهٔ واقعیِ چاپی'` فقط وقتی `renderKind === 'facsimile'` و `trace.licenceStatus` برابر `'verified'` یا `'conditional'` باشد). هیچ نوعِ دیگری این برچسب را نمی‌گیرد.
2. **Derived Vector** اثرِ برداریِ مشتق‌شده از چاپ است ولی هرگز «تصویرِ کاملِ قاب‌دار» نامیده نمی‌شود؛ محدودیت‌ها (قاب/سربرگ/شمارهٔ چاپیِ حذف‌شده) در `trace.visualLimits` ثبت می‌شوند. نمونه: بردارِ `quran-svg-elements` برای V4 ‏۱۴۴۱ قاب ندارد → `derived-vector` است، نه `facsimile`.
3. **Reconstructed Layout** بازسازی است، حتی اگر بصری بسیار نزدیک به چاپ باشد؛ `uiLabel` آن همیشه `'بازسازی‌شده'` است.
4. اگر تصویرِ چاپ در دسترس نباشد، رندرر به `reconstructed-layout` سقوط می‌کند — فقط وقتی دارایی‌های ضروریِ آن (`REQUIRED_ASSETS` در §۲٫۲) ‏`verified` یا `conditional` باشند — و `fellBack: true` + `fallbackReason` را برمی‌گرداند؛ UI باید این سقوط را صادقانه نشان دهد («بازسازی‌شده، نه تصویر چاپی»).
5. رندرر هرگز متن را با دادهٔ چاپ دیگر نمی‌سازد؛ `renderedIdentity` همیشه چاپی است که واقعاً رندر شد — و برای Text Flow عمومیِ بدونِ چاپِ چاپی، `null` است، نه هویتِ درخواستی. نامِ چاپ در UI هرگز از `requestedIdentity` به‌عنوانِ هویتِ خروجی ساخته نمی‌شود؛ برچسبِ Text Flow همیشه `'متن'` است.
6. رندررهای legacy هرگز حذف نمی‌شوند؛ flag جدید پیش‌فرض `legacy` است. `legacy` نسلِ رندرر است، نه نوعِ خروجی: رندررِ legacy می‌تواند `text-flow` یا `reconstructed-layout` یا `derived-vector` بدهد؛ اگر نوعِ خروجیِ رندررِ قدیمی اثبات نشد، نتیجه `unknown` است، نه `facsimile`.
7. خروجیِ رندرر یکپارچه است (`RenderOutput`): `RenderResult` به‌تنهایی منتشر نمی‌شود — همیشه همراهِ `SourceDiagnostics` همان رندر و `Provenance` همان داده در پاکتِ `ProviderResult<RenderedPage>` می‌آید. `diagnostics.provenance` و `diagnostics.assetProvenances` باید همانِ `provenance` و `assetProvenances` پاکت باشند؛ Provenance همهٔ دارایی‌های مؤثر (چیدمان، بردار/تصویر، فونتِ مصرف‌شده، متن) در `assetProvenances` ثبت می‌شود؛ Provenance یک fetch یا کشِ دیگر، جای Provenance دادهٔ واقعی را نمی‌گیرد (کش فقط وقتی معتبر است که Provenance آن با رکوردِ Manifest همان دارایی بخواند)؛ صفحه‌ای بدونِ Provenance معتبر، خروجیِ تأییدشده نیست (`ok: false` با `errorKind: 'unverified'`).

**مثال (چاپ ۱۴۲۱، صفحهٔ ۱ — مسیرِ واقعیِ امروز: text-flow):**

```typescript
// چاپ ۱۴۲۱، صفحهٔ ۱ — امروز تصویر قاب‌دار ندارد؛ بازسازی هم مجاز نیست (QUL «تأییدنشده»)، پس text-flow.
// خروجی، متنِ عمومیِ تنزیل است و هویتِ چاپی ندارد: `renderedIdentity: null` —
// هویتِ درخواستی (`requestedIdentity: madani1421`) هرگز به‌عنوانِ هویتِ خروجی جعل نمی‌شود؛
// ناشرِ متنِ تنزیل، «مجمع ملک فهد» نیست، پس `publisher: null` است (منشأِ داده Tanzil است).
const r1: RenderResult = {
  renderKind: 'text-flow',
  rendererGeneration: 'legacy',
  requestedIdentity: madani1421,
  renderedIdentity: null,
  fellBack: true,
  fallbackReason: 'no licensed framed image for madani-1421; QUL layout unverified, so no licensed rebuild; fell back to Tanzil text',
  trace: {
    requestedEditionId: 'madani-1421', editionId: null, page: 1, sourceKind: 'qpc1-lines', assetId: 'tanzil-uthmani-v1.1', resourceKey: null,
    publisher: null, dataOrigin: 'Tanzil Uthmani v1.1', licenceStatus: 'verified',
    rendererGeneration: 'legacy', visualLimits: ['بدون قاب', 'بدون چیدمانِ چاپی'], contentLimits: ['متنِ تنزیل، نه چیدمانِ ۱۴۲۱'],
  },
  uiLabel: 'متن',
};
```

### ۲٫۵ `WordIdentity` — هویت معنایی کلمه، مستقل از چاپ و مستقل از Provider

```typescript
export interface WordIdentity {
  surah: number; // 1..114
  ayah: number;  // 1..ayatsInSurah
  /**
   * شمارهٔ کلمهٔ واقعی در آیه، ۱مبنا — همان معنای `word` در کلید V4.
   * نشانه‌های وقفِ مستقل و پیشوند بسملهٔ آیهٔ ۱ (سوره‌های ۲ تا ۱۱۴)
   * کلمه شمرده نمی‌شوند؛ نشانهٔ پایان آیه هم کلمه نیست.
   */
  word: number;
  /** کلید کانونی: `surah:ayah:word`. */
  key: string;
}
```

**این مدل هیچ شناسهٔ مخصوصِ Providerای ندارد.** فیلدهای `tanzilTokenIndex` و `qulId` که در نسخهٔ پیشینِ این گزارش در `WordIdentity` بودند، به مدلِ نگاشتِ چاپ منتقل شده‌اند — هویتِ معنایی نباید به شناسه‌های QUL، تنزیل یا V2 وابسته باشد.

```typescript
export type MappingStatus =
  | 'exact'       // نگاشت یک‌به‌یک و راستی‌آزمایی‌شده
  | 'merged'      // چند توکنِ منبع به یک هویتِ معنایی می‌رسند (مثل ۳۷:۱۳۰)
  | 'split'       // یک توکنِ منبع به چند هویتِ معنایی می‌رسد
  | 'no-source'   // هویتِ معنایی در دادهٔ این چاپ نماینده ندارد (کلمهٔ واقعی هست ولی توکنِ متناظر در دادهٔ چاپ نیست)
  | 'unverified'; // نگاشت ثبت شده ولی راستی‌آزمایی نشده

/** یک توکنِ منبع در دادهٔ یک چاپ — عضوِ آرایهٔ `sourceTokens` در `EditionWordMapping`. */
export interface SourceTokenRef {
  /** ایندکسِ توکنِ منبع در دادهٔ همان چاپ (۰مبنا برای تنزیل/V2). */
  sourceTokenIndex: number;
  /** شناسهٔ کلمه در دادهٔ همان چاپ (مثل شناسهٔ QUL؛ null وقتی شناسهٔ جدا ندارد). */
  sourceWordId: number | null;
  /** شناسهٔ QUL همان چاپ (موقعیت در چاپ)؛ در چاپ دیگر معنا ندارد. */
  qulId: number | null;
}

/**
 * نگاشتِ هویتِ معنایی به شناسه‌های ذخیره‌شدهٔ یک چاپِ مشخص.
 * رابطه، چندبه‌چند است و با آرایه ثبت می‌شود تا هیچ توکنی بی‌صدا گم نشود:
 * - ادغام (`merged`): چند توکنِ منبع در `sourceTokens` یک رکورد به یک هویتِ معنایی می‌رسند؛
 * - تقسیم (`split`): یک توکنِ منبع در `sourceTokens` چند رکوردِ جدا (به‌ازای هر هویتِ معنایی) می‌آید؛
 *   همان توکن باید در دقیقاً همان رکوردهایی باشد که هویت‌های معناییِ آن‌اند — نه کمتر، نه بیشتر.
 * تک‌فیلدِ `sourceTokenIndex` نمی‌توانست ادغام/تقسیم را نشان دهد، پس حذف شد.
 */
export interface EditionWordMapping {
  editionId: string;
  /** کلیدِ معناییِ کانونی (`surah:ayah:word`). */
  semanticKey: string;
  /**
   * همهٔ توکن‌های منبعی که به این هویتِ معنایی می‌رسند — دست‌کم یکی،
   * مگر وقتی `mappingStatus` برابر `'no-source'` است (آن‌وقت آرایه خالی است).
   */
  sourceTokens: SourceTokenRef[];
  mappingStatus: MappingStatus;
  /** مدرکِ نگاشت: فایل/اسکریپت/تستِ راستی‌آزمایی — نه حدس. */
  mappingEvidence: string | null;
}
```

**استناد ریپو:** معنای `word` یک‌مبنا در میان کلمات واقعی از `apps/web/lib/quran-mushaf-v4.ts:14-31` و `v4RealWordNumbers` در همان فایل سطرهای ۸۲–۱۰۱ می‌آید (نشانه‌های وقف و علامت سجده کلمه نیستند؛ پیشوند بسملهٔ آیهٔ ۱ در V4 نیست؛ استثنا: فاتحه ۱:۱ که بسمله خودِ آیه است، کلیدهای `1:1:1–4` + نشانهٔ `1:1:5`). کلید V2 (`surah:ayah:tanzil-token-index` صفرمبنا) از `apps/web/lib/quran-mushaf-v2.ts:120` و فیلدهای `V2Word` در همان فایل سطرهای ۴۱۸–۴۴۳ می‌آید. عددِ ۸۳٬۶۶۸ شمارِ کلِ توکن‌های چیدمانِ QUL است شاملِ ۶٬۲۳۶ نشانِ پایانِ آیه (`generate-quran-mushaf-v2.py:39`؛ ‏`TOTAL_QUL_WORDS = 83668`)؛ کلماتِ معنایی ۷۷٬۴۳۲ (corpus ‏`quran-svg-elements`، سند PR-1) در برابر ۷۷٬۴۳۳ اسلاتِ V2 در خودِ ریپو (`apps/web/lib/quran-mushaf-v4.ts:15`، ‏`apps/web/lib/hifz-page-render.ts:244`) است — اختلافِ یک‌واحدی حل‌نشده و در §۱۰٫۳ سندِ طراحی ثبت شده است (D14).

**تصمیم‌های صریحِ ثبت‌شده:**

- **بسملهٔ مستقل:** بسملهٔ خطِ جدا (سوره‌های ۲ تا ۱۱۴) هویتِ کلمه ندارد؛ در `PageLayout` از نوعِ `basmala` است (عنصرِ بصریِ `basmala-line` در §۲٫۳) و **هیچ `EditionWordMapping`ای برای آن ساخته نمی‌شود** — بسملهٔ پیشوند هویتِ معنایی ندارد، پس نگاشتِ کلمه هم ندارد؛ اگر توکنِ متناظر در دادهٔ منبع بود، نگاشتِ آن فقط در `EditionElementMapping` (§۲٫۳) ثبت می‌شود.
- **بسملهٔ واقع در آیهٔ ۱ فاتحه:** بسمله خودِ آیهٔ ۱ است؛ کلماتِ آن `1:1:1` تا `1:1:4`‌اند و نشانهٔ پایانِ آیه `1:1:5` است (کلمه نیست — عنصرِ `ayah-end-marker` با `elementId: '1:1:end'`).
- **سورهٔ ۹ بدون بسمله:** هیچ بسمله‌ای ندارد؛ `PageLayout.basmala.kind === 'absent'` و هیچ نگاشتی ساخته نمی‌شود.
- **نشانهٔ پایانِ آیه:** کلمه نیست؛ در دادهٔ V2 یک توکنِ چیدمان با `qulId` جدا دارد (مثل `1:1:5`) و نگاشتِ آن **فقط در `EditionElementMapping`** با `kind: 'ayah-end-marker'` ثبت می‌شود — هرگز در `EditionWordMapping` و هرگز به‌عنوان کلمهٔ جعلی با `WordIdentity`.
- **کلماتِ ادغام‌شده:** استثنای ۳۷:۱۳۰ یک موردِ نگاشتِ چاپی است، نه تغییرِ هویتِ معنایی: دو توکنِ تنزیل (ایندکس‌های ۲ و ۳، صفرمبنا — `MERGED_SECOND_WORD = '37:130:3'` در `apps/web/lib/quran-mushaf-v2.ts:113` توکنِ دوم است) یک `qulId` مشترک دارند (QUL id ‏۶۱۹۵۸)؛ در V4 هر دو اسلاتِ `37:130:2` و `37:130:3` در `V4_MERGED_PAIR_SLOT_KEYS`‌اند (`apps/web/lib/quran-mushaf-v4.ts:107-109`) و ورودیِ V4 ‏`37:130:3` رشتهٔ دوکاراکتریِ هر دو نیمه را دارد و کلیدِ `37:130:4` نشانِ پایانِ آیه است (همان فایل سطرهای ۱۰۰–۱۰۲). پس نگاشتِ ۳۷:۱۳۰ یک رکورد با `mappingStatus: 'merged'` است که **هر دو توکن** را در `sourceTokens` دارد (ایندکسِ ۲ و ایندکسِ ۳، هر دو با `qulId: 61958`) — نه اینکه فقط یکی در تک‌فیلد بیاید و دیگری بی‌صدا گم شود. کلیدِ معناییِ کلمهٔ ادغام‌شده، اسلاتِ حاملِ رشتهٔ کامل (`37:130:3`) است.
- **تفاوت token و word:** ‏`sourceTokens[].sourceTokenIndex` صفرمبناست و پیشوندِ بسمله و نشانه‌های وقف را می‌شمرد؛ `word` یک‌مبناست و فقط کلماتِ واقعی را می‌شمرد. هیچ‌یک از دیگری ساخته نمی‌شود؛ نگاشت فقط از راه `EditionWordMapping` انجام می‌شود.
- **اختلافِ ترتیب یا شمارش بین چاپ‌ها:** ترتیبِ `(surah, ayah, word)` در V4 و V2 در هر ۶۰۴ صفحه یکسان است؛ ولی شمارشِ توکنِ چیدمان با شمارشِ کلمهٔ معنایی فرق می‌کند (۸۳٬۶۶۸ در برابر ۷۷٬۴۳۲/۷۷٬۴۳۳) و هر چاپ نگاشتِ خودش را دارد.

**ناورداها:**

1. `key` همیشه دقیقاً برابر `` `${surah}:${ayah}:${word}` `` است و با `sourceTokens` یا `qulId` ساخته نمی‌شود.
2. `word` در آیهٔ ۱ سوره‌های ۲ تا ۱۱۴ از اولین کلمهٔ واقعی پس از بسمله شروع می‌شود (بسمله کلیدِ معنایی ندارد).
3. هویتِ معنایی بدون `editionId` کامل است؛ `qulId` فقط موقعیت در یک چاپ است و هرگز جای هویتِ معنایی را نمی‌گیرد.
4. هیچ شناسه‌ای صرفاً بر اساس ترتیبِ ظاهری یا حدس تولید نمی‌شود؛ هر نگاشت باید `mappingEvidence` داشته باشد یا `mappingStatus: 'unverified'` بگیرد.
5. ادغام کامل است: `mappingStatus: 'merged'` فقط وقتی مجاز است که `sourceTokens` دست‌کم دو عضو داشته باشد و همهٔ آن‌ها به همان هویتِ معنایی برسند؛ توکنی که در `sourceTokens` نیست، گم‌شده تلقی می‌شود — هیچ توکنی ضمنی حذف نمی‌شود. تقسیم کامل است: `mappingStatus: 'split'` یعنی همان توکنِ منبع در `sourceTokens` چند رکوردِ جدا (به‌ازای هر هویتِ معناییِ آن) می‌آید و مجموعهٔ آن رکوردها دقیقاً همهٔ هویت‌های آن توکن را می‌پوشاند.
6. هر توکنِ منبعِ یک چاپ یا در `sourceTokens` یک `EditionWordMapping` می‌آید، یا در `EditionElementMapping` (نشانِ چاپی) ثبت می‌شود، یا صریحاً «بدونِ نماینده» اعلام می‌شود؛ توکنِ ثبت‌نشده و اعلام‌نشده، خطای قرارداد است.

**مثال:**

```typescript
const w: WordIdentity = {
  surah: 1, ayah: 1, word: 2,       // «اللَّهِ» — دومین کلمهٔ واقعی فاتحه ۱:۱
  key: '1:1:2',
};
// همان کلمه در کلید V2: '1:1:1' (صفرمبنا)؛ در کلید V4: '1:1:2' (یک‌مبنا).
const m1421: EditionWordMapping = {
  editionId: 'madani-1421',
  semanticKey: '1:1:2',
  sourceTokens: [
    { sourceTokenIndex: 1, sourceWordId: 2, qulId: 2 }, // ایندکسِ توکنِ تنزیل، صفرمبنا؛ شناسهٔ QUL در چیدمانِ V2
  ],
  mappingStatus: 'exact',
  mappingEvidence: 'quran-mushaf-v2.ts:120 (v2WordKey) + quran-mushaf-v2-glyphs/p1.json',
};
// ادغامِ ۳۷:۱۳۰ — هر دو توکن ثبت می‌شوند، نه فقط یکی:
const mMerged: EditionWordMapping = {
  editionId: 'madani-1421',
  semanticKey: '37:130:3', // اسلاتِ حاملِ رشتهٔ کاملِ دو نیمه
  sourceTokens: [
    { sourceTokenIndex: 2, sourceWordId: 61958, qulId: 61958 },
    { sourceTokenIndex: 3, sourceWordId: 61958, qulId: 61958 },
  ],
  mappingStatus: 'merged',
  mappingEvidence: 'quran-mushaf-v2.ts:113 (MERGED_SECOND_WORD) + quran-mushaf-v4.ts:107-109 (V4_MERGED_PAIR_SLOT_KEYS) + QUL id 61958',
};
```

### ۲٫۶ `WordGeometry` — مختصات کلمه در یک چاپ (دادهٔ مفقود امروز)

```typescript
/** دستگاهِ مختصات — مبنا باید صریح باشد؛ هیچ دو دستگاهی بدون تبدیلِ صریح با هم قاطی نمی‌شوند. */
export type CoordinateSystem =
  | 'px'           // پیکسلِ واقعیِ تصویر/بردارِ مرجع (نه پیکسلِ CSS)
  | 'css-px'       // پیکسلِ CSS در viewport مرورگر — فقط پس از تبدیلِ صریحِ viewBox با viewBox/display
  | 'percent'      // درصد نسبت به صفحه (۰ تا ۱۰۰)
  | 'svg-viewbox'  // مختصاتِ داخلیِ viewBox ‏SVG (واحدِ viewBox، نه CSS px — مثل `0 0 345 550` در quran-svg-elements)
  | 'normalized';  // نرمال‌شده (۰ تا ۱)

/** یک پارهٔ هندسیِ مستقل: کلمه‌ای که در دو خط یا دو تکه شکسته شده، به‌ازای هر پاره یک Fragment دارد. */
export interface WordFragment {
  fragmentIndex: number; // ۰مبنا، به ترتیبِ خواندن
  line: number;          // شمارهٔ خط در صفحه (۱مبنا)
  box: { x: number; y: number; w: number; h: number };
}

export interface WordGeometry {
  identity: MushafIdentity;
  page: number;
  word: WordIdentity;
  /** مجموعهٔ پاره‌ها — دست‌کم یک پاره؛ هر پاره هندسهٔ مستقل و قابلِ تعاملِ خودش را دارد. */
  fragments: WordFragment[];
  /** دستگاهِ مختصاتِ همهٔ پاره‌ها. */
  coordinateSystem: CoordinateSystem;
  /**
   * ابعادِ viewBox در واحدهای داخلیِ SVG — فقط وقتی `coordinateSystem === 'svg-viewbox'` است؛
   * وگرنه null. واحدِ viewBox با پیکسلِ CSS یکی نیست؛ `minX/minY/width/height` واقعیِ viewBox
   * (مثل `0 0 345 550` در quran-svg-elements) باید صریح ثبت شود، نه اینکه فرض شود.
   */
  viewBox: { minX: number; minY: number; width: number; height: number } | null;
  /**
   * نمایشِ واقعیِ صفحه در مرورگر — فقط وقتی تبدیل به CSS px لازم است؛ وگرنه null.
   * `viewportWidthCssPx` / `viewportHeightCssPx` ابعادِ واقعیِ عنصرِ نمایشی (CSS px)‌اند؛
   * `preserveAspectRatio` رفتارِ مقیاس‌دهیِ SVG است؛ `letterboxOffsetXCssPx` /
   * `letterboxOffsetYCssPx` جابه‌جاییِ ناشی از letterboxing (وقتی نسبتِ ابعادِ عنصر با viewBox نمی‌خواند).
   * بدونِ `display`، هیچ تبدیلی به CSS px وجود ندارد و hit-test با مختصاتِ CSS ناممکن است (Fail Closed).
   */
  display: {
    viewportWidthCssPx: number;
    viewportHeightCssPx: number;
    preserveAspectRatio: string;
    letterboxOffsetXCssPx: number;
    letterboxOffsetYCssPx: number;
  } | null;
  /**
   * مبنای تبدیل: ابعادِ مرجعِ صفحه که مختصات نسبت به آن‌اند + جهتِ صفحه.
   * `unit` واحدِ همان دستگاهِ مختصات است و باید با `coordinateSystem` بخواند:
   * `'svg-viewbox'` → `'viewbox-unit'`؛ `'px'` → `'px'`؛ `'percent'` → `'percent'`؛ `'normalized'` → `'normalized'`؛
   * `'css-px'` → `'css-px'`. واحدِ viewBox هرگز `'px'` (پیکسلِ CSS یا پیکسلِ تصویر) نیست.
   */
  basis: { width: number; height: number; unit: 'viewbox-unit' | 'px' | 'css-px' | 'percent' | 'normalized'; orientation: 'portrait' | 'landscape' };
  /**
   * تبدیلِ مختصات به دستگاهِ نمایشی — صریح و وارون‌پذیر (مثلاً percent → px در اندازهٔ رندر).
   * تبدیلِ `'svg-viewbox'` به `'css-px'` فقط از راه `viewBox` + `display` (با `preserveAspectRatio`
   * و letterboxing) انجام می‌شود؛ فرضِ `scaleX = scaleY = 1` یا «۱ واحدِ viewBox = ۱ پیکسلِ CSS»
   * ممنوع است و چنین تبدیلی، تبدیلِ بدونِ مدرک است.
   */
  transform: { from: CoordinateSystem; to: CoordinateSystem; scaleX: number; scaleY: number; offsetX: number; offsetY: number };
  /** منشأ هندسه: 'elements-v4' | 'manual' | 'measured' | … — هرگز حدس. */
  source: string;
  /** نسخهٔ هندسه (نسخهٔ دیتاستِ جعبه). */
  geometryVersion: string;
  /**
   * سطحِ اطمینان یا وضعیتِ تأیید — `'missing'` ندارد: نبودِ هندسه با `WordGeometryResult`
   * (حالتِ `'missing'`) یا با `ProviderResult` با `ok: false` نشان داده می‌شود،
   * نه با `WordGeometry`ای که `fragments` الزامی دارد.
   */
  verificationStatus: 'verified' | 'measured' | 'unverified';
  /** شناسهٔ داراییِ صفحهٔ متناظر (از EditionAssetManifest) — شناسهٔ پایدارِ Manifest، نه شناسهٔ فایلِ صفحه. */
  pageAssetId: string;
  /** شناسهٔ فایلِ صفحه درونِ دارایی (مثل `'p001'`)؛ null وقتی دارایی تک‌فایل است. */
  resourceKey: string | null;
}

/**
 * نتیجهٔ هندسهٔ یک کلمه — Union صریح برای دو حالت:
 * - `'present'`: هندسه با دست‌کم یک پاره هست؛
 * - `'missing'`: هیچ هندسه‌ای نیست — هیچ `fragments`ای ساخته نمی‌شود و دلیلِ غیبت ثبت می‌شود.
 * `WordGeometry` هیچ‌وقت `verificationStatus: 'missing'` با `fragments` الزامی ندارد —
 * این دو با هم تناقض داشتند و تناقض با Union رفع شد.
 */
export type WordGeometryResult =
  | { state: 'present'; geometry: WordGeometry }
  | { state: 'missing'; identity: MushafIdentity; page: number; word: WordIdentity; reason: string };
```

**استناد ریپو:** هیچ‌یک از این فیلدها در ریپو نیست — تنها منبع جعبهٔ کلمهٔ واقعی (`quran-svg-elements`) فقط چاپ V4 ‏۱۴۴۱ حفص است و مستنداتش می‌گوید جعبه‌ها «به چاپ دیگر قابل انتقال نیستند»؛ جعبه‌ها در viewBox ‏`0 0 345 550` با `box: [x0, y0, x1, y1]` (دو رقم اعشار)‌اند. واحد درصدی و جعبهٔ چندپاره از الگوی نمونهٔ `~/workspace/mushaf-real-pages/sample/index.html` (جعبه‌های `position:absolute` درصدی + هایلایت طلایی `rgba(214,173,100,.35)`) می‌آید. فیلد `line` از شمارهٔ خط در `V2Line` (`apps/web/lib/quran-mushaf-v2.ts:73-89`) الهام گرفته شده، ولی مختصات در آن نیست.

**ناورداها:**

1. هر `WordGeometry` بدون `identity.editionId` بی‌معناست؛ جعبهٔ یک چاپ هرگز روی چاپ دیگر استفاده نمی‌شود — حتی اگر دو چاپ صفحهٔ ۱ یکسان باشند (`quran-mushaf-v4-pages/p1.json` بایت‌به‌بایت با V2 یکی است، ولی این مجوز انتقال جعبه نیست).
2. `fragments` دست‌کم یک عضو دارد؛ هر پاره در همان صفحه است و `w > 0` و `h > 0`؛ پاره‌های یک کلمه هم‌پوشانی ندارند (LOCK-3: تلرانسِ هم‌پوشانی صفر). اگر کلمه در دو خط شکسته شده باشد، هر قسمت پارهٔ جدا با `line` خودش دارد و اجتماعِ پاره‌ها = محدودهٔ کلمه.
3. مختصات فقط در دستگاهِ اعلام‌شده (`coordinateSystem`) معنا دارند؛ تبدیلِ دستگاه فقط از راه `transform` صریح انجام می‌شود. مختصاتِ percent در بازهٔ [۰، ۱۰۰] و normalized در بازهٔ [۰، ۱]‌اند؛ جعبه‌ها نباید از قاب صفحه بیرون بزنند. **واحدِ viewBox با پیکسلِ CSS یکی نیست:** وقتی `coordinateSystem === 'svg-viewbox'` است، `basis.unit` باید `'viewbox-unit'` باشد و `viewBox` با `minX/minY/width/height` واقعی ثبت شود؛ تبدیل به CSS px فقط وقتی معتبر است که `display` (ابعادِ واقعیِ viewport + `preserveAspectRatio` + آفستِ letterboxing) معلوم باشد و `transform` از همان‌ها محاسبه شده باشد — فرضِ «۱ واحدِ viewBox = ۱ پیکسلِ CSS» یا `scaleX = scaleY = 1` بدونِ مدرک، ممنوع است.
4. چندضلعیِ آیه در SVG هندسهٔ کلمه نیست؛ جایی که جعبهٔ کلمه نیست، hit-test سطحِ کلمه `null` برمی‌گرداند (سقوط به سطحِ آیه فقط با برچسبِ «سطحِ کلمه ندارد»).
5. جعبهٔ دستی نمونه (۱۳ جعبهٔ تقریبی ص ۵۷۴) فقط نمونه است، نه دادهٔ محصول؛ `source: 'manual-sample'` هرگز وارد محصول نمی‌شود.
6. **«نامشخص»:** مبنای تبدیل دقیق (ابعاد مرجع اسکن/بردار هر چاپ) تا وقتی منبع تصویر مشخص نشود «نامشخص» است؛ اگر مختصاتِ واقعی در مخزن نیست، هندسه با `WordGeometryResult` از نوعِ `{ state: 'missing', reason }` نشان داده می‌شود، نه با `verificationStatus: 'missing'` و نه با حدس.
7. `pageAssetId` باید شناسهٔ داراییِ ثبت‌شده در `EditionAssetManifest` باشد؛ فایلِ صفحه درونِ داراییِ چندفایلی با `resourceKey` (مثل `'p001'`) جدا می‌شود — یک فایلِ صفحه هرگز دو `assetId` متفاوت ندارد.

**مثال (ص ۱، V4 ‏۱۴۴۱ — مختصاتِ جعبه illustrative است؛ viewBox واقعیِ V4 برابر `0 0 345 550` است و viewport واقعی در این مثال 390×622 CSS px با `preserveAspectRatio: 'xMidYMid meet'` فرض شده):**

```typescript
const g1441: WordGeometry = {
  identity: madani1441,
  page: 1,
  word: { surah: 1, ayah: 1, word: 1, key: '1:1:1' },
  fragments: [{ fragmentIndex: 0, line: 2, box: { x: 180, y: 88, w: 44, h: 12 } }],
  coordinateSystem: 'svg-viewbox',
  viewBox: { minX: 0, minY: 0, width: 345, height: 550 },
  display: {
    viewportWidthCssPx: 390, viewportHeightCssPx: 622,
    preserveAspectRatio: 'xMidYMid meet',
    letterboxOffsetXCssPx: 0, letterboxOffsetYCssPx: 0.13,
  },
  basis: { width: 345, height: 550, unit: 'viewbox-unit', orientation: 'portrait' },
  transform: { from: 'svg-viewbox', to: 'css-px', scaleX: 1.1304, scaleY: 1.1304, offsetX: 0, offsetY: 0.13 },
  source: 'quran-svg-elements',
  geometryVersion: 'v2.0.0',
  verificationStatus: 'unverified',
  pageAssetId: 'elements-v4-page-vector',
  resourceKey: 'p001',
};
```

### ۲٫۷ `WordTiming` و `AudioAsset` — تایمینگ کلمه، مستقل به‌ازای هر قاری و فایل صوتی

```typescript
/** نوعِ تایمینگ — در قرارداد استفاده می‌شود، نه فقط تعریف. `'none'` ندارد: نبودِ تایمینگ با `WordTimingResult` نشان داده می‌شود، نه با بازهٔ جعلی. */
export type TimingKind = 'real' | 'estimated';

/** نوعِ منبعِ تایمینگ — ساختارِ کنترل‌شده، نه رشتهٔ آزاد. */
export type TimingSourceKind =
  | 'quran_com_v4'      // سگمنتِ واقعی از Quran.com v4
  | 'interpolated'      // درون‌یابی از سگمنتِ آیه
  | 'manual';           // اندازه‌گیریِ دستیِ ثبت‌شده

export interface WordPlaybackBlockReason {
  code: 'no-real-timing' | 'no-audio-asset' | 'reciter-mismatch' | 'mapping-missing' | 'audio-error' | 'alignment-unverified';
  message: string;
}

/**
 * نتیجهٔ تایمینگِ یک کلمه — Union صریح برای سه حالت:
 * - `'real'`: تایمینگِ واقعی با بازهٔ معتبر هست؛
 * - `'estimated'`: فقط تایمینگِ تخمینی هست (با برچسبِ «تقریبی»؛ هرگز پخشِ دقیق نیست)؛
 * - `'absent'`: هیچ تایمینگی نیست — هیچ `startMs`/`endMs`ای ساخته نمی‌شود و دلیلِ غیبت ثبت می‌شود.
 * `WordTiming` فقط حالت‌هایی را نگه می‌دارد که بازهٔ زمانیِ معتبر دارند.
 */
export type WordTimingResult =
  | { state: 'real'; timing: WordTiming }
  | { state: 'estimated'; timing: WordTiming; label: 'تقریبی' }
  | { state: 'absent'; reason: string; blockReason: WordPlaybackBlockReason };

/** داراییِ صوت: یک فایلِ صوتیِ مشخص با قاری و محدودهٔ آیهٔ مشخص. */
export interface AudioAsset {
  audioAssetId: string;   // شناسهٔ یکتای فایل، مثل 'alafasy-surah-001'
  reciter: string;        // شناسهٔ داخلیِ قاری (رجوع به جدولِ نگاشتِ قاری در پایین)
  reciterName: string;
  scope: 'surah' | 'ayah'; // فایلِ کلِ سوره است یا تک‌آیه
  surah: number;
  ayah: number | null;    // فقط وقتی scope === 'ayah'
  audioUrl: string;
  source: string;         // منبع فایل، مثل 'everyayah.com' یا 'cdn.islamic.network'
  durationMs: number | null;
  /**
   * مجوزِ این فایلِ صوتی — جدا از مجوزِ تایمینگ و جدا از Provenance؛
   * `licenceStatus: 'unverified'` یعنی پخشِ آن مسدود است تا مدرک بیاید.
   * مجوزِ صوت با مجوزِ متن/چیدمان قاطی نمی‌شود.
   */
  licence: string;
  licenceUrl: string | null;
  licenceStatus: LicenceStatus;
  /** هشِ SHA-256 همان فایلِ صوتی؛ `null` یعنی هش محاسبه نشده (وضعیت در `hashState`). */
  sha256: string | null;
  /** وضعیتِ صریحِ هش — همان سه حالتِ §۲٫۲: `'verified'` / `'not-computed'` / `'unavailable'`. */
  hashState: 'verified' | 'not-computed' | 'unavailable';
}

export interface WordTiming {
  identity: MushafIdentity;
  audioAsset: AudioAsset;
  word: WordIdentity;
  /**
   * محدودهٔ آیه در فایلِ صوت (میلی‌ثانیه، نسبت به شروعِ فایل):
   * اگر فایل کلِ سوره است، `ayahRange` آفستِ آیه در فایلِ سوره است؛
   * اگر فایل تک‌آیه است، `ayahRange.fromMs` برابر ۰ است.
   */
  ayahRange: { fromMs: number; toMs: number };
  /**
   * محدودهٔ کلمه نسبت به شروعِ آیه (میلی‌ثانیه) — نه نسبت به شروعِ فایل.
   * زمانِ مطلقِ کلمه در فایل = `ayahRange.fromMs + wordRange.startMs`.
   */
  wordRange: { startMs: number; endMs: number };
  /** نوعِ تایمینگ — در قرارداد استفاده می‌شود. */
  timingKind: TimingKind;
  /** منشأ تایمینگ — ساختارِ کنترل‌شده (به‌جای رشتهٔ آزادِ نسخهٔ پیشین). */
  timingSource: TimingSourceKind;
  /**
   * شناسهٔ رکوردِ تایمینگ در منبعِ خودش (مثل `'quran_com_v4/recitation/7/1'` برای قاریِ ۷، سورهٔ ۱) —
   * با `audioAsset.audioAssetId` دقیقاً قابلِ تطبیق است: برای `alignment.kind === 'same-file'`،
   * این شناسه باید همان فایلِ صوتی را نشان دهد (همان قاری + همان سوره + همان فایل)؛
   * صرفِ یکی‌بودنِ قاری و سوره، تطبیق نیست — مرزهای فایل و آفست‌ها می‌توانند فرق کنند.
   */
  timingRefId: string;
  /**
   * اطمینانِ تایمینگ؛ بدونِ سنجشِ اندازه‌گیری‌شده، همیشه null.
   * عددِ بدونِ مدرک ممنوع است (نمونهٔ پیشینِ این گزارش `confidence: 0.92` داشت که نادرست بود).
   */
  confidence: number | null;
  /**
   * تطبیقِ تایمینگ با فایلِ صوتیِ مشخص (`audioAsset`):
   * - `'same-file'`: تایمینگ از همان فایلِ صوتی استخراج شده است؛
   * - `'verified-alignment'`: تایمینگ از فایلِ دیگری است ولی یک Alignmentِ مستقل و راستی‌آزمایی‌شده
   *   میانِ آن فایل و این فایل وجود دارد (مدرک در `evidence`)؛
   * - `'unverified'`: تطبیق اثبات نشده — تایمینگ هرگز برای پخشِ کلمه روی این فایل استفاده نمی‌شود.
   * صرفِ یکی‌بودنِ قاری و سوره در دو منبع، تطبیق نیست؛ مرزهای فایل و آفست‌ها می‌توانند فرق کنند.
   */
  alignment: { kind: 'same-file' | 'verified-alignment' | 'unverified'; evidence: string | null };
}
```

**استناد ریپو (در بازبینیِ ۲۰۲۶-۱۱-۲۸ روی remote main ‏`6a2edbd2` راستی‌آزمایی شد):** شکل سگمنت عیناً از `RecitationWordTiming` در `apps/web/lib/quran-recitation-timing.ts:23-31` می‌آید (`word: number` یک‌مبنا، `startMs/endMs` نسبی به آیه) و سطح آیه از `RecitationAyahTiming` در همان فایل سطرهای ۳۲–۴۱ و سطح سوره از `RecitationTiming` در همان فایل سطرهای ۴۲–۵۰. نوع منشأ از `TimingSource = 'segments' | 'interpolated'` در همان فایل سطر ۵۱ می‌آید. قانون «کلمهٔ جاری = سگمنتی که `[startMs, endMs)` شامل `t` است؛ پیش از اول و پس از آخر، هیچ کلمه‌ای هایلایت نمی‌شود» از `wordIndexAtTimeMs` در همان فایل سطرهای ۱۳۷–۱۴۵ می‌آید. تخمین با تقسیم مدت آیه به نسبت طول کلمات از `interpolateWordTimings` در همان فایل سطرهای ۱۱۶–۱۳۵ می‌آید. اندپوینت از `fetchRecitationTiming` در همان فایل سطرهای ۵۷–۱۱۴: `GET /api/v1/quran/recitation/timing?reciter=&surah=` با مقدار پیش‌فرض `source: 'quran_com_v4'`. **مبدأ زمانیِ دقیق:** در `apps/web/lib/quran-recitation-timing.ts`، ‏`from_ms`/`to_ms` به `fromMs`/`toMs` در سطرهای ۷۹–۸۱ و `ayahs.push({ ayah, fromMs, toMs, durationMs: toMs - fromMs, words })` در سطر ۹۶ — یعنی **آفستِ آیه در فایلِ سوره مطلق است** و **سگمنتِ کلمه نسبت به شروعِ آیه** (سطرهای ۸۷–۹۴)؛ در `apps/web/lib/quran-listen.ts` (۸۸۰ خط)، ‏`wordIndexAtTimeMs(entry.words, tMs - entry.fromMs)` در سطرهای ۳۹۱ و ۴۰۵ همین را ثابت می‌کند.

**تصحیحِ ثبت‌شده (مهم):** تابعِ `wordSegmentMs` در HEAD وجود ندارد (grep سراسری صفر نتیجه — راستی‌آزمایی‌شده در بستنِ PR-2A، ‏۲۰۲۶-۱۲-۰۳) و `playFrom` هم در `apps/web/lib/quran-listen.ts` نیست — `playFrom` کال‌بکِ کامپوننتِ کودکان است. هر ارجاعِ پیشین به `wordSegmentMs` به‌عنوانِ تابعِ موجود، نادرست است و این قرارداد آن را تصحیح می‌کند.

**نگاشتِ شناسهٔ قاری (راستی‌آزمایی‌شده — شناسهٔ Provider هرگز جای شناسهٔ داخلی را نمی‌گیرد):**

| شناسهٔ داخلی (بک‌اند) | شناسهٔ Quran.com v4 | شناسهٔ edition در AlQuran Cloud (فرانت‌ند) | سگمنتِ واقعیِ کلمه |
|---|---|---|---|
| `alafasy` | ۷ | `ar.alafasy` (`quran-reciters.ts:51`) | دارد |
| `abdul_basit` | ۲ | در نگاشتِ `hifz-player.ts:257-269` | ندارد |
| `husary` | ۶ | در نگاشتِ `hifz-player.ts:257-269` | دارد |
| `abdul_basit_mujawwad` | ۱ | در نگاشتِ `hifz-player.ts:257-269` | ندارد |
| `sudais` | ۳ | در نگاشتِ `hifz-player.ts:257-269` | ندارد |
| `shatri` | ۴ | در نگاشتِ `hifz-player.ts:257-269` | ندارد |
| `hani_rifai` | ۵ | در نگاشتِ `hifz-player.ts:257-269` | ندارد |
| `minshawi_mujawwad` | ۸ | در نگاشتِ `hifz-player.ts:257-269` | دارد |
| `minshawi` | ۹ | در نگاشتِ `hifz-player.ts:257-269` | دارد |
| `shuraym` | ۱۰ | در نگاشتِ `hifz-player.ts:257-269` | ندارد |
| `tablawi` | ۱۱ | **نگاشت ندارد** (در `LISTEN_ID_TO_EDITION_ID` نیست؛ عکس هم ندارد) | ندارد |
| `husary_muallim` | ۱۲ | در نگاشتِ `hifz-player.ts:257-269` | دارد |

مرجعِ شناسه‌های Quran.com ‏v4: ‏`RECITERS` در `apps/api/app/modules/quran/recitation_timing.py:65-77`. نکته: داک‌استرینگِ روتر (`router.py:173`) هنوز فقط ۳ قاری را نام می‌برد — کهنه است و با کد نمی‌خواند. شناسهٔ edition فرانت‌ند فقط برای ساخت URL صوت استفاده می‌شود و هرگز جای شناسهٔ داخلی را در قرارداد نمی‌گیرد. بک‌اند ۱۲ قاری را می‌پذیرد؛ «۵ قاری» در گزارش‌های پیشین، عددِ نادرست بود.

**ناورداها:**

1. مبدأ زمانی هرگز مبهم نیست: `wordRange` نسبت به شروعِ آیه است و `ayahRange` نسبت به شروعِ فایل؛ زمانِ مطلقِ کلمه در فایل = `ayahRange.fromMs + wordRange.startMs`. اگر `scope === 'ayah'` باشد، `ayahRange.fromMs` باید ۰ باشد. `wordRange.endMs > wordRange.startMs` همیشه؛ سگمنت‌های یک آیه هم‌پوشانی ندارند و به ترتیب زمان مرتب‌اند.
2. `audioAsset` همان فایلِ صوتی‌ای است که سگمنت‌ها از آن گرفته شده‌اند؛ صوت و تایمینگ هرگز از هم جدا نمی‌شوند. **تطبیقِ تایمینگ با فایل:** تایمینگ فقط وقتی برای پخشِ کلمه روی یک `AudioAsset` استفاده می‌شود که `alignment.kind` برابر `'same-file'` یا `'verified-alignment'` باشد (با مدرک در `alignment.evidence`)؛ در حالت `'unverified'`، کنترل‌کنندهٔ پخش Fail Closed می‌شود و دلیل گزارش می‌شود. انتقالِ تایمینگِ Quran.com به فایلِ CDN دیگر بدونِ Alignmentِ راستی‌آزمایی‌شده ممنوع است؛ یکی‌بودنِ قاری و سوره به‌تنهایی تطبیق نیست. تطبیقِ دقیق با `timingRefId` سنجیده می‌شود: `timingRefId` باید رکوردِ تایمینگی را نشان دهد که دقیقاً به همان فایلِ `audioAsset.audioAssetId` تعلق دارد؛ اگر دو شناسه به دو فایلِ متفاوت برسند، `alignment` نمی‌تواند `'same-file'` باشد.
3. `timingKind === 'real'` فقط وقتی `timingSource === 'quran_com_v4'` (یا منبعِ اندازه‌گیری‌شدهٔ ثبت‌شده) باشد؛ `timingKind === 'estimated'` فقط وقتی `timingSource === 'interpolated'` باشد و UI موظف به نمایشِ برچسبِ «تقریبی» است. **نبودِ تایمینگ** با `WordTimingResult` از نوعِ `{ state: 'absent', ... }` نشان داده می‌شود — `WordTiming` هیچ‌وقت `timingKind: 'none'` با بازهٔ جعلی ندارد؛ اگر تایمینگی نیست، هیچ `startMs`/`endMs`ای ساخته نمی‌شود.
4. `word` یک‌مبنا در میان کلمات واقعی است، نه ایندکس توکن تنزیل؛ نگاشت به `WordIdentity.word` مستقیم است.
5. **«نامشخص»:** پوشش سگمنت واقعی برای هر قاریِ پیش‌فرض اندازه‌گیری نشده است؛ پس `confidence` برای سگمنت‌های واقعی تا وقتی اندازه‌گیری نشود `null` می‌ماند و نباید عدد ساختگی بگیرد.
6. **سیاستِ پخشِ کلمه (در کلِ سند یکسان و الزامی):** تایمینگِ واقعی و معتبر → پخشِ دقیقِ همان کلمه ممکن است؛ نبودِ تایمینگِ واقعی → پخشِ دقیقِ کلمه **غیرفعال** است و دلیل گزارش می‌شود؛ پخشِ کلِ آیه به‌جای کلمه **ممنوع** است مگر آنکه کاربر صریحاً گزینهٔ «پخشِ آیه» را انتخاب کند؛ تایمینگِ تخمینی هرگز به‌عنوان پخشِ دقیقِ کلمه معرفی نمی‌شود؛ اگر در آینده حالتِ تقریبی عرضه شود، باید انتخابِ مستقل و آگاهانهٔ کاربر با نشانِ واضحِ «تقریبی» باشد. پیش‌فرضِ محافظه‌کارانهٔ این طراحی تا تصمیمِ مالک: «بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست» (D16).

**مثال (اعدادِ میلی‌ثانیه illustrative هستند — شکلِ بازه‌ها را نشان می‌دهند، نه اندازه‌گیریِ واقعیِ فاتحه ۱:۱):**

```typescript
const timingExample: WordTiming = {
  identity: madani1421,
  audioAsset: {
    audioAssetId: 'alafasy-surah-001', reciter: 'alafasy', reciterName: 'مشاری العفاسی',
    scope: 'surah', surah: 1, ayah: null,
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3',
    source: 'cdn.islamic.network', durationMs: null,
    sha256: null, hashState: 'not-computed',
    // مجوزِ این فایلِ صوتی جدا ثبت می‌شود و تأیید نشده است — پخش تا مدرکِ آن مسدود است.
    licence: 'unknown', licenceUrl: null, licenceStatus: 'unverified',
  },
  word: { surah: 1, ayah: 1, word: 2, key: '1:1:2' },
  ayahRange: { fromMs: 0, toMs: 7595 },
  wordRange: { startMs: 780, endMs: 1150 },
  timingKind: 'real',
  timingSource: 'quran_com_v4',
  // شناسهٔ رکوردِ تایمینگ در Quran.com v4 — به فایلِ دیگری اشاره می‌کند، نه به 'alafasy-surah-001'؛
  // همین ناهم‌خوانیِ شناسه‌هاست که 'same-file' را رد می‌کند (صرفِ یکی‌بودنِ قاری و سوره، تطبیق نیست).
  timingRefId: 'quran_com_v4/recitation/7/1',
  confidence: null,
  // تطبیقِ این تایمینگ (Quran.com v4) با این فایلِ صوتی (cdn.islamic.network) اثبات نشده است:
  // صرفِ یکی‌بودنِ قاری (`alafasy`) و سوره، تطبیق نیست — پس پخشِ کلمه روی این فایل غیرفعال است
  // تا وقتی Alignmentِ مستقل و راستی‌آزمایی‌شده ثبت شود (دلیلِ مسدودیت: 'alignment-unverified').
  alignment: { kind: 'unverified', evidence: null },
};
```

**توجهِ مثال:** نکتهٔ اصلیِ مثال، ناسازگاریِ منشأ است: `audioAsset.source` برابر `cdn.islamic.network` است در حالی که `timingSource` برابر `quran_com_v4` است — دو منشأ با قاری و سورهٔ یکسان، به‌معنای یک فایل و مرزهای یکسان نیستند. تا وقتی `alignment` به `'same-file'` یا `'verified-alignment'` نرسد، `WordAudioController` برای این کلمه `{ ok: false, reason: { code: 'alignment-unverified', ... } }` برمی‌گرداند و هرگز تایمینگ را روی این فایل پخش نمی‌کند. مجوزِ خودِ فایلِ صوتی هم جدا ثبت می‌شود (`licenceStatus: 'unverified'`) و پخش تا آمدنِ مدرکِ آن هم مسدود می‌ماند.

### ۲٫۸ `MushafInteractionLayer` — لایهٔ تعامل روی صفحه

```typescript
export type PointerKind = 'touch' | 'mouse' | 'keyboard';
export type EyeScope = 'page' | 'surah' | 'juz' | 'hizb';
export type GestureKind = 'tap' | 'swipe-next' | 'swipe-prev' | 'drag' | 'long-press';

export interface MushafInteractionEvent {
  kind: 'word-select' | 'ayah-select' | 'range-select' | 'peek' | 'eye-toggle'
      | 'gesture' | 'highlight' | 'wordbar-tap';
  /** کلمهٔ هدف (برای رویدادهای سطح کلمه). */
  word?: WordIdentity;
  /** آیهٔ هدف (برای رویدادهای سطح آیه). */
  ayah?: { surah: number; ayah: number };
  /** بازهٔ انتخاب (شروع و پایان، هویت معنایی). */
  range?: { from: WordIdentity; to: WordIdentity };
  gesture?: GestureKind;
  pointer: PointerKind;
  /** مختصات تپ/کلیک به درصد از صفحه (برای hit-test). */
  point?: { x: number; y: number };
}

export interface MushafInteractionLayer {
  /** hit-test: نقطهٔ درصدی → کلمه/آیهٔ زیر آن، یا null. */
  hitTest(point: { x: number; y: number }, page: number): WordIdentity | null;
  /** انتخاب کلمه؛ برمی‌گرداند چه کاری باید انجام شود (پخش/هایلایت). */
  selectWord(word: WordIdentity): MushafInteractionEvent;
  /** انتخاب آیه (اجتماع جعبه‌های همان آیه). */
  selectAyah(surah: number, ayah: number): MushafInteractionEvent;
  /** انتخاب بازه (از کلمهٔ شروع تا کلمهٔ پایان). */
  selectRange(from: WordIdentity, to: WordIdentity): MushafInteractionEvent;
  /** هایلایت کلمهٔ جاری (فقط کلمهٔ جاری، مثل QUL Segment builder). */
  highlightWord(word: WordIdentity | null): void;
  /** پنهان/آشکار کردن (چشم) در یک دامنه؛ peek کلمهٔ تکی. */
  setEyeHidden(hidden: boolean, scope: EyeScope): void;
  peekWord(word: WordIdentity): void;
  /** ژست (ورق، کشیدن، لمس طولانی) → رویداد. */
  onGesture(gesture: GestureKind, point?: { x: number; y: number }): MushafInteractionEvent;
  /** وردبار: تپ چیپ کلمه → پخش همان کلمه. */
  onWordbarTap(word: WordIdentity): MushafInteractionEvent;
  /** شنوندهٔ رویدادها (انتخاب → WordGeometry، پخش → WordAudioController، چشم → وضعیت). */
  onEvent(handler: (event: MushafInteractionEvent) => void): () => void;
}
```

**استناد ریپو:** حالت‌های نمایش کلمه از `MushafWordState` در `apps/web/lib/quran-mushaf-v2.ts:648-654` می‌آیند (`'correct' | 'close' | 'wrong' | 'skipped' | 'peek' | 'recent'`) و نمای کلمه از `MushafWordView` / `MushafWordViews` در همان فایل سطرهای ۶۵۶–۶۶۴ (`hidden?: boolean`، `state?: MushafWordState | null`، کلید `"surah:ayah:word"`). قانون «فقط کلمهٔ جاری هایلایت می‌شود؛ پیش از اول و پس از آخر هیچ کلمه‌ای هایلایت نیست» از سربرگ `apps/web/lib/quran-listen.ts:1-20` می‌آید. منطق چشم (پیش‌فرض پنهان؛ دامنه تابع «اولین انتخاب» — صفحه/سوره/جزء/حزب؛ peek کلمه‌به‌کلمه؛ کلمات peekشده هرگز دوباره پنهان نمی‌شوند) از `docs/quran/pr1b-sections-4-7.md` §۵٫۲ و `apps/web/components/QuranHifzStudy.tsx:577-610` می‌آید. ورق سه‌بعدی (دکمه + کشیدن انگشت، RTL) از PR #201/#202 می‌آید؛ در این قرارداد فقط به‌عنوان `GestureKind` ثبت شده است. رفتار اشتباه امروز کودکان (تپ کلمه → پخش آیه از ابتدا، `apps/web/components/QuranChildren.tsx:645-654, 812-819`) در این قرارداد ممنوع است: `onWordbarTap` / `selectWord` باید به `playWord` همان کلمه در `WordAudioController` (§۲٫۱۳) برسد، نه به `playFrom(ayah)`.

**ناورداها:**

1. لایهٔ تعامل هیچ منطق رندر/صوتی ندارد؛ فقط رویداد را به مؤلفهٔ درست می‌رساند (انتخاب → `WordGeometry`، پخش → کنترل‌کنندهٔ صوت، پنهان‌کردن → وضعیت چشم).
2. hit-test فقط روی جعبه‌های همان چاپ و همان صفحه انجام می‌شود؛ بدون `WordGeometry`، hit-test سطح کلمه `null` برمی‌گرداند (سقوط به سطح آیه فقط وقتی چندضلعی آیه هست، با برچسب «سطح کلمه ندارد»).
3. کلمات peekشده هرگز دوباره پنهان نمی‌شوند؛ تغییر دامنهٔ چشم، peekهای قبلی را باطل نمی‌کند.
4. جعبه‌ها درصدی‌اند، پس hit-test با resize صفحه سالم می‌ماند (الگوی نمونه).
5. ژست ورق در هر دو جهت RTL کار می‌کند؛ کشیدن به چپ = صفحهٔ بعد (در هر سه بخش یکسان).

**مثال:**

```typescript
// تپ روی کلمهٔ «اللَّهِ» (۱:۱:۲) در ص ۱ با لمس:
const eventExample: MushafInteractionEvent = {
  kind: 'word-select',
  word: { surah: 1, ayah: 1, word: 2, key: '1:1:2' },
  pointer: 'touch',
  point: { x: 62.5, y: 18.2 },
};
// → لایه، رویداد را به WordAudioController می‌رساند: playWord({ surah: 1, ayah: 1, word: 2, key: '1:1:2' })
//    (کنترل‌کننده به Context همان چاپ/قاری/تایمینگ وصل است — §۲٫۱۳ — و فقط همان کلمه را پخش می‌کند:
//    seek به شروع سگمنت + توقف در پایان همان کلمه؛ نه پخش آیه از ابتدا).
```

### ۲٫۹ `MushafDataProvider` — تأمین داده با منشأ روشن

```typescript
/**
 * منشأِ یک داراییِ مشخص — همیشه منشأِ **همان** داده‌ای است که با آن حمل می‌شود،
 * نه منشأِ یک fetch یا کشِ دیگر. اگر صفحه از چند دارایی ساخته شده،
 * منشأِ **همهٔ** دارایی‌های مؤثر ثبت می‌شود (رجوع به `ProviderResult.assetProvenances`).
 */
export interface DataProvenance {
  /** شناسهٔ دارایی (از `EditionAssetManifest`) — همان دارایی که این داده از آن آمده است. */
  assetId: string;
  /** شناسهٔ فایل/منبعِ داخلیِ همان صفحه درونِ دارایی (مثل `'p001'`)؛ null وقتی دارایی تک‌فایل است. `assetId` شناسهٔ پایدارِ Manifest است و `resourceKey` شناسهٔ فایلِ صفحه — این دو هرگز با هم قاطی نمی‌شوند. */
  resourceKey: string | null;
  /** نوعِ دارایی. */
  kind: EditionAssetKind;
  source: string;        // مثل 'QUL qpc_v2_layout' یا 'quran-svg-elements v2.0.0'
  /** نشانیِ مستقیمِ منبع؛ null فقط وقتی منبع نشانیِ عمومی ندارد. */
  sourceUrl: string | null;
  /** وضعیتِ مجوزِ همان داراییِ مشخص که این داده از آن آمده است (از EditionAssetManifest) — نه وضعیتِ کلیِ چاپ. */
  licenceStatus: LicenceStatus;
  /** نامِ مجوزِ همان دارایی + نسخه و پیوندِ مستقیمِ متنِ مجوز. */
  licence: string;
  licenceVersion: string | null;
  licenceUrl: string | null;
  version: string;
  /** هشِ SHA-256 همان فایل؛ `null` یعنی هش در دست نیست (وضعیت در `hashState`). */
  sha256: string | null;
  /** وضعیتِ صریحِ هش — همان سه حالتِ §۲٫۲: `'verified'` / `'not-computed'` / `'unavailable'`. */
  hashState: 'verified' | 'not-computed' | 'unavailable';
  /** زمانِ fetch (ISO 8601). */
  fetchedAt: string;
  /** وضعیتِ اعتبارسنجیِ داده (ساختار/نسخه/هش) در زمانِ fetch. */
  validationStatus: 'valid' | 'invalid' | 'unchecked';
}

/**
 * پاکتِ typed خروجیِ Provider — داده و منشأِ **همان** داده، اتمی با هم حمل می‌شوند.
 * سه حالتِ ممکن:
 * - موفقیت: `data` + منشأِ همان داده (+ منشأِ همهٔ دارایی‌های مؤثر)؛
 * - شکست: خطای صریح + نوعِ خطا + Diagnostic — هرگز `null` بی‌صدا؛
 * - دادهٔ ناقص یا راستی‌آزمایی‌نشده: رد با دلیل (`errorKind: 'unverified'`)، نه دادهٔ نیم‌بند.
 * هیچ متدِ جدای `provenance()`ای نیست — منشأ را نمی‌توان بعداً با یک فراخوانیِ مستقل حدس زد.
 */
export type ProviderResult<T> =
  | {
      ok: true;
      data: T;
      /** منشأِ داراییِ اصلیِ همان داده. */
      provenance: DataProvenance;
      /** منشأِ همهٔ دارایی‌های مؤثری که این خروجی از آن‌ها ساخته شده (شاملِ داراییِ اصلی). */
      assetProvenances: DataProvenance[];
    }
  | {
      ok: false;
      error: string;
      errorKind: 'fetch' | 'parse' | 'licence' | 'unverified' | 'missing';
      diagnostic: string;
    };

export interface MushafDataProvider {
  /** هویت چاپی که این provider به آن خدمت می‌کند. */
  readonly identity: MushafIdentity;
  /** چیدمان یک صفحه (۱مبنا) + منشأِ همان داده؛ در شکست، `ok: false` با دلیل — هرگز throw نمی‌کند. */
  getPageLayout(page: number): Promise<ProviderResult<PageLayout>>;
  /** هندسهٔ کلمات یک صفحه + منشأِ همان داده؛ وقتی هندسه ندارد، `ok: false` با `errorKind: 'missing'`. */
  getWordGeometry(page: number): Promise<ProviderResult<WordGeometry[]>>;
  /** دارایی لایهٔ پایه (تصویر/بردار/فونت) برای یک صفحه + منشأِ همان داده — نوعِ دارایی با نوعِ رندرِ §۲٫۴ هم‌خوان است (raster → facsimile؛ svg → derived-vector). */
  getPageAsset(page: number): Promise<ProviderResult<{ kind: 'raster' | 'svg' | 'font'; url: string; sha256: string | null; hashState: 'verified' | 'not-computed' | 'unavailable' }>>;
  /** تایمینگ یک سوره برای یک قاری (روی fetchRecitationTiming سوار می‌شود) + منشأِ همان داده؛ `reciter` شناسهٔ داخلیِ قاری است (جدولِ §۲٫۷)، نه شناسهٔ Provider. کلمهٔ بدونِ تایمینگ در نتیجه با `{ state: 'absent', ... }` می‌آید، نه با بازهٔ جعلی. */
  getTiming(reciter: string, surah: number): Promise<ProviderResult<WordTimingResult[]>>;
  /** پاک‌کردن کش یک صفحه / همهٔ کش (پس از تغییر نسخهٔ داده). */
  invalidate(page?: number): void;
  /** آیا دادهٔ این چاپ آفلاین در دسترس است (بستهٔ هر سوره / کل قرآن). */
  isOfflineAvailable(): boolean;
}
```

**استناد ریپو:** قرارداد «fetch کن، در شکست `null` برگردان، هرگز صفحهٔ خالی یا صفحهٔ اشتباه نشان نده» از لودرهای `loadV2PageGlyphs` / `loadV2Page` در `apps/web/lib/quran-mushaf-v2.ts:192-260` و `loadV4PageGlyphs` در `apps/web/lib/quran-mushaf-v4.ts:120` می‌آید (promise-cached، fallback به فایل کامل، بعد fallback به خطوط قدیمی). کش با سقف خانواده و تخلیهٔ قدیمی‌ترین از `apps/web/lib/quran-mushaf-font.ts:191` (`MAX_LOADED_FAMILIES = 12`) و `ensureMushafFontFor` در همان فایل سطر ۲۵۲ می‌آید. آفلاین (بستهٔ هر سوره + کل قرآن با یک قاری) از §۶٫۲ PR-1B می‌آید؛ در کد امروز آفلاینِ مصحف پیاده نشده است.

**ناورداها:**

1. هر متد در شکست `ProviderResult` با `ok: false` + `errorKind` + `diagnostic` برمی‌گرداند و `throw` نمی‌کند؛ شکستِ fetch هرگز به رندرِ چاپ دیگر منجر نمی‌شود. `null` بی‌صدا به‌عنوانِ خروجی ممنوع است — شکست همیشه دلیل دارد.
2. داده‌ای که رکوردِ داراییِ مربوط به آن در `EditionAssetManifest` وضعیت `unverified` یا `unusable` دارد، از provider بیرون نمی‌آید — حتی اگر فایلش در دسترس باشد؛ نتیجه `ok: false` با `errorKind: 'licence'` است.
3. `provenance` و `assetProvenances` همیشه همراهِ همان داده حمل می‌شوند (اتمی در `ProviderResult`)؛ دادهٔ بدون منشأ قابل کش‌شدن نیست و منشأ را نمی‌توان بعداً با فراخوانیِ مستقل حدس زد. `SourceDiagnostics` (§۲٫۱۱) منشأ را از همین پاکت می‌گیرد، نه از جای دیگر.
4. تغییر `dataVersion` باید `invalidate()` را صدا بزند (همان قانون نسخه‌بندی URL در `apps/web/lib/quran-mushaf-v2.ts:39-42`).
5. دسترسی ایران به `raw.githubusercontent.com` هنوز «تأییدنشده» است (`apps/web/lib/quran-svg-page.ts:30-36`)؛ provider نباید پیش از تست به آن اتکا کند و باید مسیر همان‌مبدأ (`/api/quran-svg`) را اول امتحان کند.

**مثال (provider چیدمانِ ۱۴۲۱ را به‌خاطرِ مجوزِ `unverified` بیرون نمی‌دهد):**

```typescript
// با provider واقعی: const res = await provider.getPageLayout(1);
// چیدمانِ QUL ‏'unverified' است → provider داده را بیرون نمی‌دهد:
const res1421Layout: ProviderResult<PageLayout> = {
  ok: false,
  error: 'licence unverified for asset qul-qpc-v2-layout',
  errorKind: 'licence',
  diagnostic: 'EditionAssetManifest: qul-qpc-v2-layout reviewStatus=unverified (QUL copyright page: no copyright information)',
};
// در حالتِ موفق (داراییِ دارای مجوز)، شکلِ خروجی این است:
// { ok: true, data: PageLayout, provenance: DataProvenance, assetProvenances: [DataProvenance, ...] }
// و `SourceDiagnostics` منشأ را از همین `res.provenance` / `res.assetProvenances` می‌گیرد.
```

### ۲٫۱۰ `PageDataAdapter` — تبدیل دادهٔ هر منشأ به مدل مشترک موتور

```typescript
export type SourceKind =
  | 'qpc-v2-layout'     // چیدمان V2 ‏۱۴۲۱ (ریپو)
  | 'qpc-v4-layout'     // چیدمان V4 ‏۱۴۴۱ (ریپو)
  | 'qpc-v4-glyphs'     // گلیف‌های تجوید V4 (ریپو)
  | 'digital-khatt'     // فونت DK مدنی / هندوپاک (OFL 1.1)
  | 'quran-svg'         // SVG برداری + چندضلعی آیه (quran.ws)
  | 'quran-svg-elements'// جعبهٔ کلمهٔ V4 ‏۱۴۴۱
  | 'qpc1-lines'        // خطوط دقیق QPC1 (متن تنزیل)
  | 'qul-layout';       // چیدمان QUL (V2/V1/هندوپاک) — مجوز «تأییدنشده»

export interface PageDataAdapter {
  /** نوع منشأیی که این آداپتور تبدیل می‌کند. */
  readonly sourceKind: SourceKind;
  /** آیا این منشأ برای این چاپ مجاز است (بررسی licence + editionId). */
  supports(identity: MushafIdentity): boolean;
  /** تبدیل چیدمان منشأ به PageLayout مشترک؛ در عدم‌تطابق null. */
  toPageLayout(raw: unknown, identity: MushafIdentity): PageLayout | null;
  /** تبدیل هندسهٔ منشأ به WordGeometry[]؛ منشأ بدون جعبه → []. */
  toWordGeometry(raw: unknown, identity: MushafIdentity): WordGeometry[];
  /** تبدیل تایمینگ منشأ به WordTiming[]؛ منشأ بدون تایمینگ → []. `audioAsset` همان فایلِ صوتیِ تایمینگ است. */
  toWordTiming(raw: unknown, audioAsset: AudioAsset): WordTiming[];
  /** مشکلات تبدیل (عدم‌تطابق توکن، گلیفِ جاافتاده…) — مثل problems در V2Expansion. */
  problems(): string[];
}
```

**استناد ریپو:** قرارداد تبدیلِ سخت‌گیرانه از `V2Expansion` در `apps/web/lib/quran-mushaf-v2.ts:460-468` می‌آید: پوشش دقیق هر آیه بررسی می‌شود و هر عدم‌تطابق `ok:false` + `problems` برمی‌گرداند، نه صفحهٔ اشتباه (جمع‌آوریِ problems در سطرهای ۵۰۲–۵۳۵). گلیف‌مود all-or-nothing برای هر صفحه از همان تابع می‌آید (نقشهٔ گلیف باید همهٔ QUL idهای صفحه را داشته باشد، وگرنه کل صفحه به متن تنزیل می‌افتد). نگاشت کلیدها از `v2WordKey` (`apps/web/lib/quran-mushaf-v2.ts:120`) و `v4WordKey` / `v4RealWordNumbers` (`apps/web/lib/quran-mushaf-v4.ts:69` و ۸۲–۱۰۱) می‌آید.

**توجهِ Provider:** آداپتور فقط تبدیلِ خام می‌کند (`toWordTiming` → ‏`WordTiming[]` برای کلماتی که تایمینگ دارند)؛ Provider است که نتیجه را در `ProviderResult<WordTimingResult[]>` می‌پیچد و منشأِ همان داده را همراهش می‌دهد. کلمه‌ای که تایمینگ ندارد، در خروجیِ Provider با `{ state: 'absent', reason, blockReason }` می‌آید، نه با بازهٔ جعلی و نه با حذفِ بی‌صدا — حذفِ بی‌صدا، پوششِ ناقص را پنهان می‌کند.

**قرارداد نگاشت به‌ازای هر نوع منشأ:**

| منشأ | به `PageLayout` | به `WordGeometry` | به `WordTiming` |
|---|---|---|---|
| `qpc-v2-layout` | مستقیم از `V2Page` + `V2Segment` (`apps/web/lib/quran-mushaf-v2.ts:58-97`) | `[]` — چیدمان مختصات ندارد | `[]` |
| `qpc-v4-layout` | مستقیم از `V2Page` با همان شکل (`apps/web/lib/quran-mushaf-v4.ts:260-300`) | `[]` | `[]` |
| `qpc-v4-glyphs` | — (فقط متن گلیف) | `[]` — گلیف مختصات ندارد | `[]` |
| `digital-khatt` | از چیدمان V2 + فونت DK (رندر متنی) | `[]` | `[]` |
| `quran-svg` | از چندضلعی آیه → فقط سطح آیه، نه کلمه | `[]` (فقط چندضلعی آیه، با برچسب «سطح کلمه ندارد») | `[]` |
| `quran-svg-elements` | — | جعبهٔ کلمهٔ V4 ‏۱۴۴۱، فقط برای `editionId: 'madani-1441'` | `[]` |
| `qpc1-lines` | خطوط دقیق QPC1 (fallback) | `[]` | `[]` |
| `qul-layout` | چیدمان V2/V1/هندوپاک — **فقط وقتی مجوز تأیید شد** | `[]` | `[]` |

**ناورداها:**

1. آداپتور هرگز دادهٔ یک چاپ را به `identity` چاپ دیگر تبدیل نمی‌کند؛ `supports()` اول چک می‌شود و باید هم `identity` و هم وضعیتِ مجوزِ دارایی‌های ضروریِ آن منشأ در `EditionAssetManifest` را بررسی کند — اگر دارایی `unverified` یا `unusable` باشد، `supports()` برابر `false` است.
2. تبدیل fail-closed است: هر عدم‌تطابق → `null` + ثبت در `problems()`، نه حدس و نه پرکردنِ بی‌صدا.
3. گلیف‌مود all-or-nothing برای هر صفحه حفظ می‌شود؛ ترکیب گلیف و متن تنزیل در یک صفحه ممنوع است.
4. **«نامشخص»:** نگاشت مختصات QUL برای V1 ‏۱۴۰۵ در ریپو نیست و جزئیات منبع v1 در PR-1 باز/تأیید نشد؛ آداپتور `qul-layout` برای ۱۴۰۵ تا وقتی منبع و مجوزش تأیید نشود `supports() === false` برمی‌گرداند.

**مثال:**

```typescript
declare const adapterExample: PageDataAdapter;
declare const rawV2Page: unknown;
const layoutExample: PageLayout | null = rawV2Page ? adapterExample.toPageLayout(rawV2Page, madani1421) : null;
if (layoutExample === null) {
  // adapterExample.problems() — مثل ['1:1: layout covers 3 words, tokens have 4']
  void adapterExample.problems();
}
```

### ۲٫۱۱ `SourceDiagnostics` — ثبت منشأ واقعی صفحهٔ نمایش‌داده‌شده

```typescript
export interface SourceDiagnostics {
  /** هویت چاپی که واقعاً روی صفحه است؛ `null` وقتی خروجی هویتِ چاپی ندارد (Text Flow عمومی). */
  identity: MushafIdentity | null;
  /** شمارهٔ صفحهٔ چاپی. */
  page: number;
  /** نوع رندر واقعی (از RenderResult — همان PageRenderKind در §۲٫۴). */
  renderKind: PageRenderKind;
  /** نسلِ رندرری که این خروجی را ساخته (`legacy` / `unified`) — جدا از نوعِ خروجی. */
  rendererGeneration: RendererGeneration;
  /** برچسبِ صادقانهٔ UI برای این خروجی (از RenderResult). */
  uiLabel: RenderResult['uiLabel'];
  /** منشأِ داراییِ اصلیِ همان داده — از پاکتِ `ProviderResult` همان رندر گرفته می‌شود، نه با فراخوانیِ مستقل. */
  provenance: DataProvenance;
  /** منشأِ همهٔ دارایی‌های مؤثری که این خروجی از آن‌ها ساخته شده (شاملِ داراییِ اصلی) — از همان پاکت. */
  assetProvenances: DataProvenance[];
  /** زمان fetch (میلی‌ثانیه)؛ null اگر از کش آمد. */
  fetchMs: number | null;
  /** خطای fetch، اگر رخ داده باشد؛ وگرنه null. */
  fetchError: string | null;
  /** خطای parse/expansion، اگر رخ داده باشد؛ وگرنه null. */
  parseError: string | null;
  /** علت fallback، اگر سقوط رخ داده باشد؛ وگرنه null — خودِ `FallbackRule` کامل است، نه خلاصهٔ آن. */
  fallbackCause: FallbackRule | null;
  /** اگر مقدارِ نامعتبرِ flag، رندرر را به legacy واداشته، علتِ آن اینجا ثبت می‌شود (رجوع به §۱، LOCK-2). */
  flagForcedLegacy: { forced: boolean; reason: string | null };
  /** زمان ثبت (ISO 8601). */
  recordedAt: string;
}
```

**استناد ریپو:** فیلدهای خطا/زمان از قرارداد لودرها می‌آیند (fetch ناموفق → `null` → fallback، ‏`apps/web/lib/quran-mushaf-v2.ts:192-260`) و `problems` از `V2Expansion` (همان فایل سطرهای ۴۶۰–۴۶۸). هیچ ساختار diagnosticsای در ریپو نیست — این مدل کاملاً جدید است.

**ناورداها:**

1. هر صفحهٔ رندرشده دقیقاً یک رکورد `SourceDiagnostics` دارد؛ صفحه بدون diagnostics نمایش داده نمی‌شود.
2. `fetchError` و `parseError` هرگز خالی گذاشته نمی‌شوند تا «علت نامشخص» پنهان شود؛ اگر خطا نبود، مقدار `null` صریح است.
3. `renderKind` در diagnostics باید با `RenderResult.renderKind` یکی باشد و `rendererGeneration` با `RenderResult.rendererGeneration`؛ ناهماهنگیِ این‌ها، خطای قرارداد است. تمایزِ Facsimile / Derived Vector / Reconstructed Layout / Text Flow در diagnostics هم حفظ می‌شود — هیچ Boolean آزادی این تمایز را پاک نمی‌کند.
4. diagnostics فقط ثبت می‌کند، هرگز تصمیم رندر نمی‌گیرد.
5. `provenance` و `assetProvenances` از پاکتِ `ProviderResult` همان رندر گرفته می‌شوند — diagnostics منشأ را حدس نمی‌زند و با فراخوانیِ مستقل نمی‌سازد؛ اگر صفحه از چند دارایی ساخته شده، همهٔ آن‌ها در `assetProvenances` هستند.
6. `fallbackCause` وقتی غیر-`null` است، خودِ `FallbackRule` کامل است (مبدأ/مقصد، هویت‌ها، منشأ، نوعِ خروجی، مجوزِ مقصد، سازگاریِ نگاشت، هندسه، قابلیت‌های ازدست‌رفته، دلیل) — نه خلاصه‌ای از آن.
7. `SourceDiagnostics` فقط از پاکتِ `RenderOutput` همان رندر ساخته می‌شود: `diagnostics.provenance` همان `provenance` پاکت و `diagnostics.assetProvenances` همان `assetProvenances` پاکت است؛ Diagnostics هرگز Provenance را از fetch یا کشِ دیگر نمی‌گیرد و صفحهٔ بدونِ Provenance معتبر، خروجیِ تأییدشده منتشر نمی‌شود.

**مثال:**

```typescript
const diagExample: SourceDiagnostics = {
  identity: madani1421,
  page: 1,
  renderKind: 'text-flow',
  rendererGeneration: 'legacy',
  uiLabel: 'متن',
  provenance: {
    assetId: 'tanzil-uthmani-v1.1', resourceKey: null, kind: 'quran-text', source: 'Tanzil Uthmani v1.1',
    sourceUrl: 'https://tanzil.net', licenceStatus: 'verified', licence: 'CC BY 3.0',
    licenceVersion: '3.0', licenceUrl: 'https://tanzil.net', version: '1.1',
    sha256: null, hashState: 'not-computed', fetchedAt: '2026-11-24T16:00:00Z',
    validationStatus: 'unchecked',
  },
  assetProvenances: [
    {
      assetId: 'tanzil-uthmani-v1.1', resourceKey: null, kind: 'quran-text', source: 'Tanzil Uthmani v1.1',
      sourceUrl: 'https://tanzil.net', licenceStatus: 'verified', licence: 'CC BY 3.0',
      licenceVersion: '3.0', licenceUrl: 'https://tanzil.net', version: '1.1',
      sha256: null, hashState: 'not-computed', fetchedAt: '2026-11-24T16:00:00Z',
      validationStatus: 'unchecked',
    },
  ],
  fetchMs: 42,
  fetchError: null,
  parseError: null,
  fallbackCause: {
    from: 'reconstructed-layout', to: 'flowing-text',
    fromIdentity: madani1421, toIdentity: null, // Text Flow عمومی هویتِ چاپی ندارد (renderedIdentity: null)
    pageAssetId: null,
    dataOrigin: 'Tanzil Uthmani v1.1', renderKind: 'text-flow',
    targetLicence: 'verified', mappingCompatible: true, geometryAvailable: false,
    capabilitiesLost: ['hit-test سطح کلمه', 'چیدمان چاپی'],
    reason: 'QUL layout unverified, so no licensed rebuild for madani-1421',
    diagnostic: 'fallback 1421: reconstructed-layout → flowing-text (targetLicence of reconstructed-layout: unverified)',
  },
  flagForcedLegacy: { forced: false, reason: null },
  recordedAt: '2026-11-24T16:00:01Z',
};
```

### ۲٫۱۲ `RenderingFallback` — زنجیرهٔ سقوط و قوانین منع نمایش چاپ اشتباه

```typescript
export type FallbackStep =
  | 'facsimile'            // تصویرِ کاملِ قاب‌دارِ همان چاپ
  | 'derived-vector'       // بردارِ مشتق‌شدهٔ همان چاپ
  | 'reconstructed-layout' // بازسازی از چیدمان + فونتِ همان چاپ
  | 'qpc1-lines'           // خطوط دقیق QPC1 (متن تنزیل، حفص)
  | 'flowing-text';        // متن جاری تنزیل (حفص)

/** یک قاعدهٔ سقوطِ مستقل: هر حرکت، چاپِ مبدأ و مقصد، روایت، نسخهٔ چیدمان، منشأ داده، نوعِ خروجی، سازگاریِ نگاشت و هندسه را صریح می‌سنجد.
 * روایت و نسخهٔ چیدمانِ مبدأ/مقصد از `fromIdentity.riwaya` / `fromIdentity.layoutVersion` و
 * `toIdentity.riwaya` / `toIdentity.layoutVersion` خوانده می‌شوند — فیلدِ جدا برای آن‌ها نیست،
 * تا یک قاعده هرگز روایتِ جدا از هویت نداشته باشد. وقتی `toIdentity` برابر `null` است
 * (Text Flow عمومی)، مقصد هیچ روایت/چیدمانی ندارد و همان‌جا بررسی می‌شود. */
export interface FallbackRule {
  from: FallbackStep;
  to: FallbackStep;
  /** هویتِ چاپیِ درخواستی (مبدأ) — هرگز عوض نمی‌شود. */
  fromIdentity: MushafIdentity;
  /**
   * هویتِ چاپیِ مقصد — `null` فقط برای Text Flow عمومیِ بدونِ چاپِ چاپی
   * (`to` برابر `'qpc1-lines'` یا `'flowing-text'` و `renderKind` برابر `'text-flow'`).
   * Text Flow عمومی هویتِ چاپی ندارد و `renderedIdentity` آن `null` است؛
   * هویتِ درخواستی (`fromIdentity`) هرگز به‌عنوانِ هویتِ خروجی جعل نمی‌شود.
   * وقتی `toIdentity` غیر-null است، باید دقیقاً همان چاپ/روایت/چیدمانِ `fromIdentity` باشد.
   */
  toIdentity: MushafIdentity | null;
  /** شناسهٔ داراییِ صفحهٔ مقصد (از EditionAssetManifest)؛ null وقتی مقصد Text Flow عمومی است و داراییِ صفحه ندارد. */
  pageAssetId: string | null;
  /** منشأ واقعیِ دادهٔ صفحه در مقصد. */
  dataOrigin: string;
  /** نوعِ خروجیِ مقصد (از §۲٫۴). */
  renderKind: PageRenderKind;
  /**
   * وضعیتِ مجوزِ خروجیِ مقصد — از `editionLicenceStatus` روی `REQUIRED_ASSETS` همان نوعِ خروجی
   * (نه از وضعیتِ کلیِ چاپ). سقوط به مقصدی که مجوزِ نوعِ خروجی‌اش `'unverified'` یا `'unusable'` است، ممنوع است.
   */
  targetLicence: LicenceStatus;
  /** آیا نگاشتِ آیه/کلمه میان مبدأ و مقصد سازگار است (با مدرک). */
  mappingCompatible: boolean;
  /** آیا هندسهٔ معتبر در مقصد هست. */
  geometryAvailable: boolean;
  /** قابلیت‌هایی که پس از سقوط از دست می‌روند. */
  capabilitiesLost: string[];
  /** دلیلِ حرکت + رکوردِ قابلِ ثبتِ تشخیص. */
  reason: string;
  diagnostic: string;
}

export interface RenderingFallback {
  /** زنجیرهٔ سقوط به ترتیب تقدم؛ determinist و برای هر سه بخش یکسان. */
  chain: FallbackStep[];
  /** چاپ و روایتی که سقوط هرگز از آن خارج نمی‌شود. */
  boundIdentity: MushafIdentity;
  /** مرحله‌ای که واقعاً رندر شد + دلیل سقوط از مرحلهٔ بالاتر. */
  resolved(step: FallbackStep, reason: string): { step: FallbackStep; reason: string };
  /** بررسیِ کاملِ یک قاعدهٔ سقوط — هر ۱۲ شرط، جدا و با دلیل (`checkFallbackRule`). */
  check(rule: FallbackRule): { allowed: boolean; checks: FallbackCheck[] };
  /** آیا این سقوط مجاز است — `true` فقط وقتی هر ۱۲ شرطِ `check` بگذرند؛ بر اساس ماتریسِ سازگاریِ زیر، نه ترتیبِ آرایه. */
  isAllowed(rule: FallbackRule): boolean;
}

/** ترتیبِ کانونیِ زنجیرهٔ سقوط — حرکت فقط «به پایینِ» همین ترتیب مجاز است. */
export const FALLBACK_CHAIN_ORDER: Record<FallbackStep, number> = {
  'facsimile': 0,
  'derived-vector': 1,
  'reconstructed-layout': 2,
  'qpc1-lines': 3,
  'flowing-text': 4,
};

/** نتیجهٔ یک شرطِ تکی در بررسیِ سقوط — هر شرط، نتیجه و دلیلِ خودش را دارد. */
export interface FallbackCheck {
  /** شمارهٔ شرط (۱ تا ۱۲، رجوع به `checkFallbackRule`). */
  id: number;
  name: string;
  passed: boolean;
  detail: string;
}

/**
 * بررسیِ کاملِ یک قاعدهٔ سقوط — هر ۱۲ شرط، جدا و صریح:
 * (۱) چاپِ مبدأ و مقصد (و `boundIdentity`) یکی‌اند؛ (۲) روایتِ مبدأ و مقصد یکی است؛
 * (۳) نسخهٔ چیدمانِ مبدأ و مقصد یکی است؛ (۴) شناسهٔ داراییِ صفحهٔ مقصد، داراییِ همان چاپ است
 * (یا null فقط برای Text Flow عمومی)؛ (۵) منشأ واقعیِ دادهٔ مقصد ثبت شده و با نوعِ خروجی می‌خواند؛
 * (۶) نوعِ خروجیِ مقصد با مرحلهٔ مقصد می‌خواند؛ (۷) مجوزِ نوعِ خروجیِ مقصد روشن است
 * (`verified` یا `conditional` — محاسبه‌شده از `REQUIRED_ASSETS` همان نوع)؛
 * (۸) نگاشتِ آیه/کلمه میان مبدأ و مقصد سازگار است؛ (۹) هندسهٔ لازم برای قابلیتِ مورداستفاده هست،
 * وگرنه ازدست‌رفتنِ آن در `capabilitiesLost` اعلام شده است؛ (۱۰) قابلیت‌های ازدست‌رفته کامل و صریح‌اند؛
 * (۱۱) حرکت در زنجیره «به پایین» است (ترتیبِ `FALLBACK_CHAIN_ORDER`)؛
 * (۱۲) دلیلِ پذیرش یا رد، صریح و قابلِ ثبت است.
 * `isAllowed` فقط وقتی `true` است که هر ۱۲ شرط بگذرند؛ بررسیِ فقط `editionId` و `riwaya` کافی نیست.
 */
export function checkFallbackRule(rule: FallbackRule, boundIdentity: MushafIdentity): { allowed: boolean; checks: FallbackCheck[] } {
  const checks: FallbackCheck[] = [];
  const fail = (id: number, name: string, detail: string): void => { checks.push({ id, name, passed: false, detail }); };
  const pass = (id: number, name: string, detail: string): void => { checks.push({ id, name, passed: true, detail }); };
  // (۱) چاپ: مقصد یا همان چاپ است، یا Text Flow عمومیِ بدونِ چاپ (toIdentity: null).
  if (rule.toIdentity === null) {
    if (rule.to === 'qpc1-lines' || rule.to === 'flowing-text') pass(1, 'edition', 'generic text flow — no edition claimed (toIdentity: null)');
    else fail(1, 'edition', 'toIdentity is null but target step is not a text step');
  } else if (rule.fromIdentity.editionId === rule.toIdentity.editionId && rule.toIdentity.editionId === boundIdentity.editionId) {
    pass(1, 'edition', 'same edition as requested and bound');
  } else fail(1, 'edition', 'target edition differs from requested/bound edition');
  // (۲) روایت — متنِ تنزیل فقط حفص است؛ سقوط به متن زیرِ چاپِ غیرحفص ممنوع است.
  if (rule.toIdentity === null) {
    if ((rule.to === 'qpc1-lines' || rule.to === 'flowing-text') && rule.fromIdentity.riwaya === 'hafs') pass(2, 'riwaya', 'generic text flow — requested edition is Hafs, Tanzil text applies');
    else if (rule.to === 'qpc1-lines' || rule.to === 'flowing-text') fail(2, 'riwaya', 'Tanzil text is Hafs only — cannot fall back to Hafs text under a non-Hafs edition');
    else fail(2, 'riwaya', 'toIdentity is null but target step is not a text step');
  } else if (rule.fromIdentity.riwaya === rule.toIdentity.riwaya) pass(2, 'riwaya', 'same riwaya');
  else fail(2, 'riwaya', 'target riwaya differs from requested riwaya');
  // (۳) نسخهٔ چیدمان.
  if (rule.toIdentity === null) {
    if (rule.to === 'qpc1-lines' || rule.to === 'flowing-text') pass(3, 'layoutVersion', 'generic text flow — no layout claimed');
    else fail(3, 'layoutVersion', 'toIdentity is null but target step is not a text step');
  } else if (rule.fromIdentity.layoutVersion === rule.toIdentity.layoutVersion) pass(3, 'layoutVersion', 'same layout version');
  else fail(3, 'layoutVersion', 'target layout version differs from requested layout version');
  // (۴) شناسهٔ داراییِ صفحهٔ مقصد.
  if (rule.toIdentity === null) {
    if (rule.pageAssetId === null) pass(4, 'pageAssetId', 'generic text flow — no page asset');
    else fail(4, 'pageAssetId', 'generic text flow must not carry a page asset id');
  } else if (rule.pageAssetId !== null && rule.pageAssetId.length > 0) pass(4, 'pageAssetId', 'target page asset recorded');
  else fail(4, 'pageAssetId', 'target page asset id missing for a printed target');
  // (۵) منشأ واقعیِ دادهٔ مقصد.
  if (rule.dataOrigin.trim() !== '') pass(5, 'dataOrigin', 'target data origin recorded');
  else fail(5, 'dataOrigin', 'target data origin missing');
  // (۶) نوعِ خروجیِ مقصد با مرحلهٔ مقصد می‌خواند.
  const STEP_KIND: Record<FallbackStep, PageRenderKind> = {
    'facsimile': 'facsimile',
    'derived-vector': 'derived-vector',
    'reconstructed-layout': 'reconstructed-layout',
    'qpc1-lines': 'text-flow',
    'flowing-text': 'text-flow',
  };
  if (rule.renderKind === STEP_KIND[rule.to]) pass(6, 'renderKind', 'target output kind matches target step');
  else fail(6, 'renderKind', 'target output kind does not match target step');
  // (۷) مجوزِ نوعِ خروجیِ مقصد.
  if (rule.targetLicence === 'verified' || rule.targetLicence === 'conditional') pass(7, 'targetLicence', 'target output-kind licence is verified/conditional');
  else fail(7, 'targetLicence', 'target output-kind licence is unverified/unusable');
  // (۸) سازگاریِ نگاشتِ آیه/کلمه.
  if (rule.mappingCompatible) pass(8, 'mappingCompatible', 'ayah/word mapping compatible between source and target');
  else fail(8, 'mappingCompatible', 'ayah/word mapping incompatible between source and target');
  // (۹) هندسهٔ لازم برای قابلیتِ مورداستفاده.
  if (rule.geometryAvailable) pass(9, 'geometry', 'word geometry available at target');
  else if (rule.capabilitiesLost.includes('hit-test سطح کلمه')) pass(9, 'geometry', 'no word geometry at target — loss declared in capabilitiesLost');
  else fail(9, 'geometry', 'no word geometry at target and the loss is not declared');
  // (۱۰) قابلیت‌های ازدست‌رفته کامل و صریح‌اند.
  if (rule.to === 'qpc1-lines' || rule.to === 'flowing-text') {
    if (rule.capabilitiesLost.includes('چیدمان چاپی') && rule.capabilitiesLost.includes('hit-test سطح کلمه')) pass(10, 'capabilitiesLost', 'print layout and word hit-test declared lost');
    else fail(10, 'capabilitiesLost', 'text target must declare print layout and word hit-test as lost');
  } else {
    pass(10, 'capabilitiesLost', 'lost capabilities recorded (empty only when nothing is lost)');
  }
  // (۱۱) ترتیبِ حرکت در زنجیره — فقط «به پایین».
  if (FALLBACK_CHAIN_ORDER[rule.to] > FALLBACK_CHAIN_ORDER[rule.from]) pass(11, 'chainOrder', 'move is strictly downward in the fallback chain');
  else fail(11, 'chainOrder', 'move is not downward in the fallback chain (same step or upward)');
  // (۱۲) دلیلِ پذیرش یا رد، صریح و قابلِ ثبت است.
  if (rule.reason.trim() !== '' && rule.diagnostic.trim() !== '') pass(12, 'reason', 'acceptance/rejection reason recorded');
  else fail(12, 'reason', 'reason or diagnostic missing');
  return { allowed: checks.every((c) => c.passed), checks };
}
```

**استناد ریپو:** زنجیره از `docs/quran/pr1-current-state.md` §۱٫۱ می‌آید (SVG → V2 → خطوط QPC1 → متن جاری) و از §۶٫۲ PR-1B (تصویر واقعی → SVG همان چاپ → بازسازی دارای مجوز → خطوط QPC1 → متن تنزیل).

**ماتریسِ سازگاریِ سقوط (مستقل به‌ازای چاپ و روایت — هیچ حرکتی فقط چون یک مرحله پایین‌تر است مجاز نیست):**

| # | مبدأ → مقصد | مجاز؟ | شرط / دلیل |
|---|---|---|---|
| ۱ | تصویرِ واقعیِ همان چاپ (`facsimile`) → V2 ‏(reconstructed-layout همان چاپ) | ✅ مشروط | فقط وقتی دارایی‌های ضروریِ بازسازیِ همان چاپ `verified`/`conditional` باشند؛ هندسهٔ کلمه در مقصد نیست (قابلیتِ ازدست‌رفته: hit-test سطحِ کلمه) |
| ۲ | تصویرِ واقعیِ همان چاپ → متن یا خطوطِ غیرتصویری (`qpc1-lines` / `flowing-text`) | ✅ مشروط | فقط وقتی چاپِ درخواستی حفص باشد؛ متنِ تنزیل حفص است و هویتِ چاپِ واقعی را جعل نمی‌کند — UI باید برچسب «متن» بزند، نه نامِ چاپ |
| ۳ | V2 ‏۱۴۲۱ → V1 ‏۱۴۰۵ | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ دادهٔ V1 در ریپو نیست و مجوزش «تأییدنشده» است؛ تغییرِ چاپ فقط انتخابِ مستقلِ کاربر با عملیاتِ جدا است، نه سقوط |
| ۴ | V2 ‏۱۴۲۱ → V4 ‏۱۴۴۱ | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ ۱۲۰ صفحه اختلافِ واقعیِ شکستِ خط دارند و گلیف‌ها با فونتِ متفاوت رندر می‌شوند؛ Adapterِ آینده هم فقط برای عملیاتِ مستقلِ «تغییرِ چاپ» است، نه سقوط |
| ۵ | V4 ‏۱۴۴۱ → DK | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ فونتِ DK فقط فونت است، نه چیدمانِ V4؛ نگاشتِ هندسهٔ V4 به DK وجود ندارد |
| ۶ | مدنی → هندوپاک | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ رسم و چیدمان و شماره‌گذاریِ صفحه متفاوت‌اند (۶۰۴ در برابر ۶۱۰)؛ هیچ نگاشتِ معناییِ راستی‌آزمایی‌شده‌ای نیست |
| ۷ | حفص → ورش یا قالون | ❌ رد | سقوطِ خودکار هرگز روایت را عوض نمی‌کند؛ متنِ آیه و شمارشِ آیات فرق می‌کند؛ فقط SVG همان مصحف مجاز است و در شکست فقط یادداشت (قانونِ امروز) |
| ۸ | چاپِ درخواستی بدونِ دادهٔ دارای مجوز | ❌ رد (Fail Closed) | اگر هیچ دادهٔ دارای مجوزی برای چاپِ درخواستی نیست، صفحه «ناموفق» اعلام می‌شود؛ هیچ چاپِ دیگری جایش را نمی‌گیرد |
| ۹ | مقصد بدونِ هندسهٔ کلمه | ✅ مشروط | سقوط به مقصدِ بدونِ هندسه مجاز است، ولی hit-test سطحِ کلمه `null` برمی‌گرداند و UI برچسب «سطحِ کلمه ندارد» می‌زند؛ هندسهٔ چاپِ دیگر هرگز جای آن را نمی‌گیرد |

**قانونِ سخت (سیاستِ نهاییِ سقوط — در کلِ سند یکسان):** سقوطِ خودکار **هرگز** چاپ یا روایتی را که کاربر درخواست کرده عوض نمی‌کند. V2→V4، V2→V1، مدنی→هندوپاک و حفص→ورش/قالون به‌عنوانِ سقوطِ خودکار همه ممنوع‌اند — حتی اگر Adapter مستقلی میانِ آن دو چاپ وجود داشته باشد. Adapterِ میانِ دو چاپ (اگر در آینده ساخته شد) فقط برای عملیاتِ مستقل و صریحِ «تغییرِ چاپ» به‌کار می‌رود — انتخابِ آگاهانهٔ کاربر، نه نتیجهٔ خرابیِ رندرر. سقوط فقط «به پایینِ» زنجیرهٔ همان چاپ و همان روایت است. سقوط به متنِ عمومی یا متنِ تنزیل نباید هویتِ یک چاپِ واقعی را جعل کند — متنِ تنزیل همیشه با برچسبِ «متن» نمایش داده می‌شود و `renderedIdentity` آن `null` است، نه نامِ چاپ.

**ناورداها:**

1. سقوط فقط «به پایینِ» همان زنجیره است؛ پرش به مرحلهٔ بالاتر یا به زنجیرهٔ چاپ دیگر ممنوع است.
2. **هرگز متن حفص زیر چاپ غیرحفص نمی‌رود** (قانون امروز در `docs/quran/pr1-current-state.md` §۱٫۱): اگر چاپ غیرحفص است و SVG آن خراب شد، فقط یادداشت نمایش داده می‌شود، نه متن حفص.
3. **هرگز چاپی به‌جای چاپ دیگر نشان داده نمی‌شود:** `boundIdentity.editionId` و `riwaya` در همهٔ مراحل سقوط ثابت می‌مانند؛ اگر دادهٔ همان چاپ در هیچ مرحله‌ای نبود، صفحه «ناموفق» اعلام می‌شود، نه اینکه چاپ دیگر جایش را بگیرد.
4. هر سقوط ثبت می‌شود (در `SourceDiagnostics`) و جایی که کاربر می‌بیند، نشان داده می‌شود؛ هر رکوردِ سقوط، `FallbackRule` کامل را دارد (مبدأ/مقصد، روایت، نسخهٔ چیدمان، منشأ، دلیل).
5. `flowing-text` آخرین مرحله است؛ پس از آن سقوط دیگری نیست — اگر متن تنزیل هم نبود، خطا اعلام می‌شود.
6. اگر هیچ مقصدِ سازگاری نیست، سیستم **Fail Closed** می‌شود و وضعیتِ واقعیِ خطا را گزارش می‌دهد؛ هرگز صفحهٔ چاپِ دیگر یا متنِ جعل‌شده نشان داده نمی‌شود.
7. `isAllowed` هر ۱۲ شرط را می‌سنجد (رجوع به `checkFallbackRule`) — چاپ، روایت، نسخهٔ چیدمان، شناسهٔ داراییِ صفحه، منشأ واقعیِ دادهٔ مقصد، نوعِ خروجیِ مقصد، مجوزِ نوعِ خروجیِ مقصد، سازگاریِ نگاشتِ آیه/کلمه، هندسهٔ لازم، قابلیت‌های ازدست‌رفته، ترتیبِ حرکت در زنجیره، و دلیلِ پذیرش/رد. بررسیِ فقط `editionId` و `riwaya` کافی نیست.
8. `toIdentity` برابر `null` فقط برای Text Flow عمومی مجاز است (`to` برابر `'qpc1-lines'` یا `'flowing-text'` و `renderKind` برابر `'text-flow'`)؛ در آن حالت، خروجی هیچ هویتِ چاپی ندارد (`renderedIdentity: null`) و هویتِ درخواستی هرگز به‌عنوانِ هویتِ خروجی جعل نمی‌شود. وقتی `toIdentity` غیر-null است، باید دقیقاً همان چاپ/روایت/چیدمانِ `fromIdentity` باشد.

**مثال:**

```typescript
const fallbackExample: RenderingFallback = {
  chain: ['facsimile', 'derived-vector', 'reconstructed-layout', 'qpc1-lines', 'flowing-text'],
  boundIdentity: madani1421,
  resolved: (step, reason) => ({ step, reason }),
  // دیگر indexOf نیست — هر حرکت با ماتریسِ سازگاری سنجیده می‌شود.
  // سیاستِ نهایی: سقوطِ خودکار هرگز چاپ یا روایت را عوض نمی‌کند؛ Adapter برای «تغییرِ چاپ» است، نه سقوط.
  // `isAllowed` فقط خلاصهٔ Boolean است؛ بررسیِ کامل، `check` با هر ۱۲ شرط است — بررسیِ فقط editionId و riwaya کافی نیست.
  check: (rule) => checkFallbackRule(rule, madani1421),
  isAllowed: (rule) => checkFallbackRule(rule, madani1421).allowed,
};
// عمومی، ص ۱، حفص: facsimile نبود → derived-vector نبود → reconstructed-layout همان چاپ (QUL «تأییدنشده» → targetLicence ‏'unverified' → رد) → qpc1-lines (حفص، مجاز).
// ورش: facsimile/derived-vector خراب شد → فقط یادداشت؛ حرکت به qpc1-lines رد می‌شود چون qpc1-lines حفص است و boundIdentity روایت ورش را می‌خواهد.
// V2 ‏۱۴۲۱ → V4 ‏۱۴۴۱: رد می‌شود، حتی اگر V4 در زنجیره پایین‌تر باشد — چون چاپ عوض می‌شود؛ Adapterِ آینده هم این حرکت را به سقوط تبدیل نمی‌کند.
```

### ۲٫۱۳ `WordAudioController` — قراردادِ واقعیِ پخشِ تک‌کلمه (مدلِ کمکی)

```typescript
export type WordPlaybackState =
  | 'idle' | 'playing' | 'paused' | 'ended' | 'blocked';

/**
 * مدرکِ قابلِ ردیابیِ مجوز/دسترسیِ یک داراییِ صوتی — جایگزینِ Boolean آزادِ `audioLicenceOk`
 * در نسخهٔ پیشین: یک Boolean نمی‌توانست بگوید مجوز از کجا آمده و چه شرطی دارد.
 * `status: 'unverified'` یعنی پخش مسدود است تا مدرک بیاید؛ `status: 'conditional'` فقط
 * با `condition` دقیق و `evidence` غیر-null پذیرفته می‌شود (همان قاعدهٔ §۲٫۲).
 */
export interface AudioLicenceEvidence {
  /** وضعیتِ مجوز/دسترسیِ داراییِ صوتی — همان چهار مقدارِ `LicenceStatus`. */
  status: LicenceStatus;
  /** مدرکِ قابلِ ردیابی (پیوندِ مجوز، صفحهٔ منبع، یا رکوردِ دسترسی)؛ null یعنی مدرک نیست. */
  evidence: string | null;
  /** شرطِ دقیقِ حقوقی، اگر status برابر 'conditional' باشد؛ وگرنه null. */
  condition: string | null;
  /** آیا دسترسیِ آنلاین (استریم) به این فایل در مجوز صریحاً مجاز است. */
  remoteAllowed: boolean;
  /** آیا کش/دانلودِ آفلاینِ این فایل مجاز است. */
  cacheAllowed: boolean;
}

export interface WordAudioContext {
  /** چاپی که کلمه‌ها از آن‌اند. */
  identity: MushafIdentity;
  /** آداپتورِ همان چاپ (برای تبدیلِ دادهٔ همان چاپ به مدلِ مشترک). */
  adapter: PageDataAdapter;
  /** حلِ هویتِ معنایی به نگاشتِ همان چاپ — `null` وقتی نگاشتی نیست. */
  resolveMapping: (word: WordIdentity) => EditionWordMapping | null;
  /**
   * تایمینگِ ازپیش‌لودشدهٔ همان چاپ/قاری — کلید، `WordIdentity.key` است.
   * کنترل‌کننده فقط از همین کشِ معتبر می‌خواند و هرگز fetch نمی‌کند؛
   * کلمه‌ای که در کش نیست یا ورودیِ آن `{ state: 'absent' }` است، مسدود است (`no-real-timing`).
   */
  timingCache: ReadonlyMap<string, WordTimingResult>;
  /** منشأِ همان دادهٔ تایمینگی که کش از آن ساخته شده — تصمیمِ پخش به همین Provenance قابلِ ردیابی است. */
  timingProvenance: DataProvenance;
  /** فایلِ صوتیِ انتخاب‌شده (قاریِ انتخاب‌شده) — تایمینگ فقط روی همین فایل مصرف می‌شود. */
  audioAsset: AudioAsset;
  /** مدرکِ قابلِ ردیابیِ مجوز/دسترسیِ این داراییِ صوتی (نه Boolean آزاد). */
  audioLicence: AudioLicenceEvidence;
}

/**
 * ساختِ Context — تنها مرزِ ناهمگام (async) در قراردادِ پخش: تایمینگ از راهِ Provider
 * همین‌جا لود و در `timingCache` قفل می‌شود؛ پس از آن، `createWordAudioController`
 * و همهٔ بررسی‌های قابلیت (`canPlayWord` / `whyNot`) همگام (sync) و فقط روی کشِ معتبر کار می‌کنند.
 * تغییرِ قاری یا سوره، Context و کنترل‌کنندهٔ تازه می‌خواهد — کنترل‌کننده هرگز خودش refetch نمی‌کند.
 *
 * توجه: این دو تابع در این قرارداد فقط امضا دارند؛ بدنهٔ آن‌ها stub است و پیاده‌سازیِ واقعی در PR-2B و بعد می‌آید.
 */
export async function loadWordAudioContext(input: {
  identity: MushafIdentity;
  adapter: PageDataAdapter;
  resolveMapping: (word: WordIdentity) => EditionWordMapping | null;
  timingProvider: MushafDataProvider;
  audioAsset: AudioAsset;
  audioLicence: AudioLicenceEvidence;
}): Promise<WordAudioContext> {
  void input;
  throw new Error('Contract stub: loadWordAudioContext is implemented in PR-2B+');
}

/** ساختِ کنترل‌کننده از روی Context — یک قراردادِ یکپارچه؛ هیچ ورودیِ پنهانی نیست. */
export function createWordAudioController(context: WordAudioContext): WordAudioController {
  void context;
  throw new Error('Contract stub: createWordAudioController is implemented in PR-2B+');
}

export interface WordAudioController {
  /** آیا پخشِ دقیقِ این کلمه ممکن است (تایمینگِ واقعی + داراییِ صوتِ هم‌خوان + تطبیقِ تایمینگ با فایل) — همگام، فقط روی کشِ ازپیش‌لودشدهٔ Context. */
  canPlayWord(word: WordIdentity): boolean;
  /** پخشِ دقیقِ یک کلمه؛ اگر تایمینگِ واقعی نیست، Fail Closed و دلیل برمی‌گردد (هرگز آیه پخش نمی‌شود). */
  playWord(word: WordIdentity): Promise<{ ok: true } | { ok: false; reason: WordPlaybackBlockReason }>;
  /** توقفِ پخشِ کلمه. */
  stopWord(): void;
  /** مکث و ادامهٔ همان کلمه. */
  pauseWord(): void;
  resumeWord(): void;
  /** تکرارِ همان کلمه (n بار؛ پیش‌فرض ۱). */
  repeatWord(word: WordIdentity, times?: number): Promise<{ ok: true } | { ok: false; reason: WordPlaybackBlockReason }>;
  /** لغوِ پخشِ جاری (توقف + پاک‌کردنِ صف). */
  cancel(): void;
  /** وضعیتِ جاریِ پخش. */
  getState(): { state: WordPlaybackState; word: WordIdentity | null; audioAssetId: string | null };
  /** چرا پخشِ این کلمه ممکن نیست (دلیلِ قابلِ نمایش) — همگام، فقط روی کشِ ازپیش‌لودشدهٔ Context. */
  whyNot(word: WordIdentity): WordPlaybackBlockReason | null;
  /** پخشِ صریحِ کلِ آیه — فقط وقتی کاربر صریحاً گزینهٔ «پخشِ آیه» را انتخاب کرده باشد؛ هرگز به‌جای پخشِ کلمه صدا زده نمی‌شود. */
  playAyahExplicit(surah: number, ayah: number): Promise<void>;
}
```

**مرزِ مسئولیت با `MushafInteractionLayer` (§۲٫۸):** لایهٔ تعامل فقط رویداد را با شناسهٔ معناییِ کلمه مسیریابی می‌کند (`word-select` / `wordbar-tap`)؛ هیچ منطقِ صوتی ندارد. کنترل‌کننده، شناسهٔ معنایی را با `resolveMapping` همان Context به توکنِ منبع حل می‌کند، `WordTiming`ای را از `timingCache` همان Context می‌خواند که `audioAsset` آن با داراییِ صوتِ قاریِ انتخاب‌شده هم‌خوان باشد و `alignment` آن `'same-file'` یا `'verified-alignment'` باشد، `canPlayWord` را چک می‌کند و دقیقاً همان `wordRange` را پخش می‌کند (`ayahRange.fromMs + wordRange.startMs` تا `ayahRange.fromMs + wordRange.endMs`) و در پایانِ همان کلمه می‌ایستد (LOCK-4: تلرانسِ توقف ۱۵۰ میلی‌ثانیه). صرفِ وجودِ `wordbar-tap` قراردادِ پخشِ کلمه نیست — این اینترفیس قرارداد است. هیچ اطلاعاتی (چاپ، نگاشت، تایمینگ، داراییِ صوت، مجوز) از بیرونِ Context خوانده نمی‌شود.

**ناورداها:**

1. `playWord` هرگز به پخشِ آیه سقوط نمی‌کند: اگر تایمینگِ واقعی نیست، `{ ok: false, reason }` برمی‌گردد و دلیل گزارش می‌شود؛ `playAyahExplicit` یک انتخابِ صریح و جدای کاربر است، نه سقوطِ پنهانی.
2. کنترل‌کننده فقط تایمینگی را می‌پذیرد که `audioAsset` آن با قاری و فایلِ انتخاب‌شده هم‌خوان باشد و `alignment` آن `'same-file'` یا `'verified-alignment'` باشد؛ تایمینگِ قاری یا فایلِ دیگر هرگز استفاده نمی‌شود (`reciter-mismatch` → Fail Closed) و تایمینگِ بدونِ تطبیقِ اثبات‌شده هرگز پخش نمی‌شود (`alignment-unverified` → Fail Closed).
3. `stopWord` / `cancel` همیشه صوت را در وضعیتِ تمیز رها می‌کنند (بدونِ پخشِ سرگردان).
4. `repeatWord` دقیقاً همان `wordRange` را تکرار می‌کند؛ هرگز واردِ کلمهٔ بعد نمی‌شود.
5. بدونِ تایمینگِ واقعی و معتبر، پخشِ دقیقِ کلمه ممنوع است؛ تایمینگِ تخمینی (`WordTimingResult` از نوعِ `'estimated'`) هرگز به‌عنوانِ پخشِ دقیقِ کلمه معرفی نمی‌شود.
6. مرزِ همگام/ناهمگام صریح است: `getTiming` در Provider ناهمگام است (`Promise<ProviderResult<...>>`)، ولی `canPlayWord` / `whyNot` / `getState` همگام‌اند — چون فقط کشِ ازپیش‌لودشدهٔ `timingCache` را می‌خوانند. کنترل‌کننده پس از ساخت هرگز fetch نمی‌کند؛ کلمهٔ غایب در کش، مسدود است (`no-real-timing`)، نه اینکه در سکوت لود شود. تغییرِ قاری/سوره = Context و کنترل‌کنندهٔ تازه از راهِ `loadWordAudioContext`.

**مثال:**

```typescript
async function playWordExample(): Promise<void> {
  // Context فقط با لودِ ناهمگام ساخته می‌شود (تایمینگ از Provider لود و در کش قفل می‌شود)؛
  // پس از آن، همهٔ بررسی‌ها (`canPlayWord` / `whyNot`) همگام و فقط روی کشِ معتبرند.
  const audioAssetExample: AudioAsset = {
    audioAssetId: 'alafasy-surah-001', reciter: 'alafasy', reciterName: 'مشاری العفاسی',
    scope: 'surah', surah: 1, ayah: null,
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3',
    source: 'cdn.islamic.network', durationMs: null,
    sha256: null, hashState: 'not-computed',
    // مجوزِ این فایلِ صوتی تأیید نشده است — مدرک نیست، پس پخش مسدود است.
    licence: 'unknown', licenceUrl: null, licenceStatus: 'unverified',
  };
  const contextExample: WordAudioContext = await loadWordAudioContext({
    identity: madani1421,
    adapter: adapterExample,
    resolveMapping: (word) => (word.key === '1:1:2' ? m1421 : null),
    timingProvider: timingProviderExample,
    audioAsset: audioAssetExample,
    // مدرکِ مجوزِ صوت — Boolean آزاد نیست: وضعیت 'unverified' + مدرکِ null یعنی پخش مسدود است.
    audioLicence: {
      status: 'unverified', evidence: null, condition: null,
      remoteAllowed: false, cacheAllowed: false,
    },
  });
  const controllerExample: WordAudioController = createWordAudioController(contextExample);
  // با این Context، پخشِ کلمه مسدود است: تایمینگِ Quran.com با این فایل تطبیق ندارد
  // (`alignment: 'unverified'`) و مجوزِ خودِ فایلِ صوتی هم تأیید نشده است.
  const resExample = await controllerExample.playWord({ surah: 1, ayah: 1, word: 2, key: '1:1:2' });
  // → { ok: false, reason: { code: 'alignment-unverified', message: '…' } } — هرگز پخشِ آیه.
  if (!resExample.ok) {
    // resExample.reason.code === 'no-real-timing' → پیام: «برای این قاری تایمینگِ واقعیِ کلمه نیست؛ پخشِ آیه را انتخاب کنید؟»
    // resExample.reason.code === 'alignment-unverified' → پیام: «تطبیقِ تایمینگ با این فایلِ صوتی اثبات نشده؛ پخشِ کلمه غیرفعال است.»
    void resExample.reason;
  }
}

declare const timingProviderExample: MushafDataProvider;
```

---

## ۳. قوانین منشأ و هویت (Provenance & Identity Rules)

۱. **`assetId` ≠ `resourceKey`:** ‏`assetId` شناسهٔ پایدارِ یک دارایی در `EditionAssetManifest` است (مثل `'qul-qpc-v2-layout'`)؛ ‏`resourceKey` شناسهٔ فایل/منبعِ داخلیِ همان صفحه درونِ دارایی است (مثل `'p001'`). این دو هرگز با هم قاطی نمی‌شوند و هرگز یکی جای دیگری استفاده نمی‌شود. هر `DataProvenance` هر دو را دارد (با `resourceKey: null` وقتی دارایی تک‌فایل است).

۲. **اتمی‌بودنِ منشأ:** داده و منشأِ همان داده همیشه اتمی با هم در `ProviderResult<T>` حمل می‌شوند. هیچ متدِ جدای `provenance()`ای نیست؛ منشأ را نمی‌توان بعداً با یک فراخوانیِ مستقل حدس زد. `SourceDiagnostics` منشأ را از همان پاکتِ `RenderOutput` می‌گیرد.

۳. **`requestedIdentity` ≠ `renderedIdentity`:** هویتِ درخواستیِ کاربر (`requestedIdentity`) هرگز با هویتِ خروجیِ واقعی (`renderedIdentity`) قاطی نمی‌شود. اگر خروجی Text Flow عمومی است، `renderedIdentity` برابر `null` است — حتی اگر کاربر چاپِ خاصی خواسته باشد. هویتِ درخواستی هرگز به‌عنوانِ هویتِ خروجی جعل نمی‌شود.

۴. **اعتبارسنجیِ داده:** هر داده‌ای که از منبع می‌آید، پیش از مصرف اعتبارسنجی می‌شود (ساختار/نسخه/هش) و نتیجه در `DataProvenance.validationStatus` ثبت می‌شود. دادهٔ نامعتبر مصرف نمی‌شود؛ Provider در آن حالت `ok: false` با `errorKind: 'parse'` برمی‌گرداند.

۵. **کش و نسخه:** تغییرِ `dataVersion` باید `invalidate()` را صدا بزند. کشِ دادهٔ بدون منشأ ممنوع است.

## ۴. خلاصهٔ سیاستِ مجوز (Licence — Fail-Closed)

۱. **فقط چهار مقدارِ معتبر:** ‏`LicenceStatus` دقیقاً چهار مقدار دارد: `'verified'` / `'conditional'` / `'unverified'` / `'unusable'`. هر وضعیتِ دیگری (مثل `'unknown'` یا `'pending'`) نامعتبر است و با آن مثل `'unverified'` رفتار می‌شود.

۲. **سطحِ دارایی، نه سطحِ چاپ:** وضعیتِ مجوز به‌ازای هر داراییِ مشخص در `EditionAssetManifest` ثبت می‌شود؛ وضعیتِ کلِ چاپ از همهٔ دارایی‌ها محاسبه می‌شود (`editionLicenceStatus`) و مجوزِ هر نوعِ رندر جدا از دارایی‌های همان نوع محاسبه می‌شود (`RenderEligibility`).

۳. **Fail-Closed:** دارایی‌ای که وضعیتش `'unverified'` یا `'unusable'` است، از Provider بیرون نمی‌آید — حتی اگر فایلش در دسترس باشد. خروجی‌ای که داراییِ ضروری‌اش `'unverified'` است، ساخته نمی‌شود؛ نتیجه `ok: false` با `errorKind: 'licence'` است.

۴. **SHA-256:** هر دارایی یا هشِ SHA-256ِ تأییدشده دارد، یا وضعیتِ هشِ آن صریحاً `'not-computed'` / `'unavailable'` است. هشِ ناموجود هرگز به‌معنای «تأییدشده» نیست.

۵. **مجوزِ حقوقی ≠ تحویل:** مجوزِ حقوقیِ یک دارایی (`LicenceStatus`) از قابلیتِ تحویلِ آن (`DeliveryEligibility`: bundle / cache / remote / forbidden) جداست. دارایی‌ای که مجوزش `'verified'` است ولی فقط در بستهٔ هر سوره تحویل داده می‌شود، آفلاین در دسترس نیست مگر آن بسته دانلود شده باشد.

۶. **شرطی فقط با شرطِ دقیق:** ‏`'conditional'` فقط وقتی معتبر است که `condition` دقیق و قابلِ اثبات داشته باشد و `evidence` غیر-null باشد؛ وگرنه با آن مثل `'unverified'` رفتار می‌شود.

۷. **مجوزِ صوت جداست:** مجوزِ هر فایلِ صوتی (`AudioAsset.licenceStatus` + `AudioLicenceEvidence`) جدا از مجوزِ متن/چیدمان ثبت می‌شود و پخش تا آمدنِ مدرکِ آن مسدود می‌ماند.

## ۵. سیاستِ سقوط (Fallback Policy)

۱. سقوطِ خودکار هرگز چاپ یا روایتی را که کاربر درخواست کرده عوض نمی‌کند (V2→V4، V2→V1، مدنی→هندوپاک، حفص→ورش/قالون همه به‌عنوانِ سقوط ممنوع‌اند).

۲. سقوط فقط «به پایینِ» زنجیرهٔ همان چاپ و همان روایت است: `facsimile` → `derived-vector` → `reconstructed-layout` → `qpc1-lines` → `flowing-text`.

۳. متنِ تنزیل فقط حفص است؛ هرگز متنِ حفص زیرِ چاپِ غیرحفص نمی‌رود — در آن حالت فقط یادداشت نمایش داده می‌شود.

۴. سقوط به Text Flow عمومی، هویتِ چاپِ واقعی را جعل نمی‌کند: `renderedIdentity: null` و برچسبِ UI «متن» است، نه نامِ چاپ.

۵. هر سقوط با `FallbackRule` کامل ثبت می‌شود (در `SourceDiagnostics.fallbackCause`) و `isAllowed` فقط وقتی `true` است که هر ۱۲ شرطِ `checkFallbackRule` بگذرند.

۶. اگر هیچ مقصدِ سازگاری نیست، سیستم Fail Closed می‌شود و وضعیتِ واقعیِ خطا را گزارش می‌دهد؛ هرگز صفحهٔ چاپِ دیگر یا متنِ جعل‌شده نشان داده نمی‌شود.

## ۶. سیاستِ پخشِ کلمه (Word-Playback Policy)

۱. تایمینگِ واقعی و معتبر → پخشِ دقیقِ همان کلمه ممکن است.

۲. نبودِ تایمینگِ واقعی → پخشِ دقیقِ کلمه **غیرفعال** است و دلیل گزارش می‌شود (`WordPlaybackBlockReason`).

۳. پخشِ کلِ آیه به‌جای کلمه **ممنوع** است مگر آنکه کاربر صریحاً گزینهٔ «پخشِ آیه» را انتخاب کند (`playAyahExplicit` — یک انتخابِ صریح و جدای کاربر، نه سقوطِ پنهانی).

۴. تایمینگِ تخمینی هرگز به‌عنوانِ پخشِ دقیقِ کلمه معرفی نمی‌شود؛ اگر در آینده حالتِ تقریبی عرضه شود، باید انتخابِ مستقل و آگاهانهٔ کاربر با نشانِ واضحِ «تقریبی» باشد. پیش‌فرضِ محافظه‌کارانهٔ این طراحی تا تصمیمِ مالک: «بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست» (D16 — حالتِ تقریبی پیش‌فرض `no`).

۵. تایمینگ فقط روی همان فایلِ صوتی‌ای مصرف می‌شود که `alignment` آن `'same-file'` یا `'verified-alignment'` باشد؛ تطبیقِ اثبات‌نشده (`'unverified'`) → پخش مسدود است.

۶. توقفِ پخش در پایانِ همان کلمه است (LOCK-4: تلرانسِ توقف ۱۵۰ میلی‌ثانیه)؛ تکرار فقط همان `wordRange` را تکرار می‌کند و هرگز واردِ کلمهٔ بعد نمی‌شود.

۷. رفتارِ اشتباهِ امروزِ کودکان (تپِ کلمه → پخشِ آیه از ابتدا، `apps/web/components/QuranChildren.tsx:645-654, 812-819`) در این قرارداد ممنوع است و تستِ تشخیصیِ ۶٫۱-A (§۸) دقیقاً همین رفتار را ثبت می‌کند.

## ۷. flagها و عرضه (Flags & Rollout)

۱. **چهار کلید (LOCK-1):** ‏`quran.mushaf_engine` (سراسری) + سه override بخشی: `quran.mushaf_engine.general` ،`quran.mushaf_engine.hifz` ،`quran.mushaf_engine.children`. ترتیبِ حل: override بخشی (اگر تنظیم شده) → سراسری → پیش‌فرضِ `legacy`.

۲. **مقدارِ نامعتبر (LOCK-2):** لایهٔ API **توصیه می‌شود** HTTP 400 بدهد (فقط توصیه است؛ تصمیمِ نهایی با D2) و لایهٔ انتخابِ رندرر همیشه `legacy` + ثبتِ دلیل (`flagForcedLegacy` در `SourceDiagnostics`).

۳. **پیش‌فرضِ محافظه‌کارانه:** حالتِ پیش‌فرضِ موتور `legacy` است؛ هیچ فعال‌سازی برای همهٔ کاربران پیش از تأییدِ مالک نیست.

۴. **flag آنی نیست:** حداکثر ۶۰ ثانیه TTL سرور (`SETTINGS_CACHE_TTL = 60.0` در `apps/api/app/core/platform_settings.py:226`) + `revalidate: 120` وب؛ کاربرِ با صفحهٔ باز، تا رفرش موتورِ تازه را نمی‌گیرد.

۵. **پیش‌نیازِ اولین فعال‌سازیِ `unified`:** push شاخهٔ پشتیبان `backup/pre-unified-mushaf` + تگِ `pre-unified-mushaf-v1` (امروز فقط به‌صورتِ محلی در `6a2edbd28d` وجود دارند و push نشده‌اند). بدونِ این push، هیچ فعال‌سازیِ `unified` — حتی آزمایشی — انجام نمی‌شود.

۶. **عرضهٔ مرحله‌ای:** فعال‌سازی فقط پس از تأییدِ مالک روی چک‌لیستِ §۱۲ و فقط به ترتیبِ PR-2B → PR-9 (رجوع به §۹ در سندِ طراحیِ PR-2A). هیچ PRای بدونِ CI کاملاً سبز مرج نمی‌شود.

## ۸. تست‌های تشخیصی در برابر پذیرشی (Diagnostic vs Acceptance Tests)

| | گروه A — تشخیصی | گروه B — پذیرشی |
|---|---|---|
| **هدف** | وضعیتِ امروز را گزارش می‌دهد | پیاده‌سازی را می‌سنجد |
| **زمانِ نوشتن** | PR-2B | PR-8 (در همان PRای که قابلیت را می‌سازد) |
| **وضعیتِ اجرا** | `describe.skip` / `it.skip` — همیشه رد می‌شود، هرگز CI را قرمز نمی‌کند | فعال — باید سبز شود تا PR مرج شود |
| **شکستِ موردانتظار** | در فایلِ تست و گزارشِ بستن ثبت می‌شود (وضعیتِ امروزِ ریپو) | شکست یعنی پیاده‌سازی ناقص است |
| **نمونه** | ۶٫۱-A ‏(playWord) و ۸٫۱-A ‏(Basmala) — در `apps/web/lib/__tests__/` | ۶٫۱-B و ۸٫۱-B — در PR-8 |

**تست‌های تشخیصیِ نوشته‌شده در بستنِ PR-2A (هر دو `describe.skip`):**

- **۶٫۱-A — ‏`apps/web/lib/__tests__/mushaf-play-word.test.ts`:** تپِ کلمه باید همان کلمه را شناسایی کند؛ پخش باید از تایمینگِ همان کلمه شروع شود؛ پخش باید در پایانِ همان کلمه بایستد (تلرانسِ ۱۵۰ میلی‌ثانیه، LOCK-4)؛ و هرگز به‌صورتِ پنهانی به پخشِ کلِ آیه سقوط نکند. **شکستِ موردانتظارِ امروز:** ‏`playWord` در HEAD وجود ندارد (grep سراسری صفر نتیجه)؛ تپِ کلمه در کودکان امروز به `playFrom(ayah)` می‌رسد (`apps/web/components/QuranChildren.tsx:812-819` → `:645-654`) — یعنی پخشِ آیه از ابتدا، نه پخشِ کلمه. نسخهٔ پذیرشیِ ۶٫۱-B در PR-8 نوشته و فعال می‌شود.
- **۸٫۱-A — ‏`apps/web/lib/__tests__/mushaf-basmala.test.ts`:** طرحِ واقعیِ گلیف‌ها را راستی‌آزمایی می‌کند؛ جایگزینیِ `.notdef` را رد می‌کند؛ و از `document.fonts.check` به‌عنوانِ مدرک استفاده نمی‌کند (خودِ کدِ ریپو در `apps/web/lib/quran-mushaf-font.ts:213` هشدار می‌دهد که `document.fonts.check` همیشه `true` کاذب برمی‌گرداند). **شکستِ موردانتظارِ امروز:** پزشکیِ قانونیِ fontTools (§۱۱٫۲ در سندِ طراحی): هر ۳۵ کاراکترِ غیرفاصلهٔ بسمله به طرح‌های یکسانِ `.notdef` نگاشت می‌شوند؛ ۵۷۴ گلیف؛ U+0670 در هیچ cmapای نگاشت نشده است. نسخهٔ پذیرشیِ ۸٫۱-B در PR-8 با یک هارنسِ fontTools نوشته می‌شود که مکانِ آن در PR-2B مشخص می‌شود.

**قانونِ سخت:** هیچ تستِ قرمزی خروجیِ قابلِ مرجِ هیچ PRای نیست. تست‌های تشخیصی همیشه رد می‌شوند و هرگز CI را قرمز نمی‌کنند؛ تست‌های پذیرشی فقط پس از پیاده‌سازی سبز می‌شوند.

## ۹. آنچه امروز در دسترس نیست (What Is NOT Available Today)

| مورد | وضعیتِ امروز | پیامد |
|---|---|---|
| صفحهٔ واقعیِ چاپیِ ۱۴۰۵ (V1) با جعبهٔ کلمه | هیچ منبعی در ریپو نیست؛ منبعِ QUL V1 در PR-1 باز/تأیید نشد | PR-5 تا وقتی منبعی پیدا و تأیید نشود، قابلِ شروع نیست |
| صفحهٔ واقعیِ چاپیِ ۱۴۲۱ (V2) با جعبهٔ کلمه | چیدمانِ QUL V2 هست ولی مجوزش «تأییدنشده» است؛ هندسهٔ کلمه ندارد | بازسازیِ ۱۴۲۱ تا تأییدِ مجوز مسدود است؛ hit-test سطحِ کلمه ندارد |
| صفحهٔ واقعیِ چاپیِ ۱۴۴۱ (V4) با جعبهٔ کلمه | چیدمان + گلیف هست؛ جعبهٔ کلمه از `quran-svg-elements` هست ولی مجوزِ بسته «تأییدنشده» است (D10) | خروجیِ derived-vector تا بسته‌شدنِ D10 مسدود است؛ V4 فقط کاندیدِ فنی است، نه چاپِ آمادهٔ تولید |
| هندسهٔ کلمه برای ۱۴۰۵/۱۴۲۱/هندوپاک | وجود ندارد | باید ساخته شود (PR-6) |
| تایمینگِ واقعیِ کلمه برای همهٔ قاری‌ها | فقط برای قاری‌هایی که Quran.com v4 سگمنت دارد (مثل العفاسی، الحصری، المنشاوی)؛ برای بقیه «نامشخص» است | پخشِ دقیقِ کلمه فقط برای قاری‌های دارای سگمنتِ واقعی ممکن است |
| تطبیقِ تایمینگ با فایلِ صوتیِ CDN | اثبات نشده — تایمینگِ Quran.com v4 با فایلِ `cdn.islamic.network` تطبیق ندارد | تا Alignmentِ مستقل و راستی‌آزمایی‌شده ثبت نشود، پخشِ کلمه روی آن فایل مسدود است |
| مجوزِ فایل‌های صوتی | تأیید نشده (`licenceStatus: 'unverified'`) | پخش تا آمدنِ مدرک مسدود است |
| منبعِ QUL (V2/V1/هندوپاک) | مجوز «تأییدنشده» (صفحهٔ کپی‌رایت QUL: «no copyright information») | هیچ خروجیِ مبتنی بر QUL ساخته نمی‌شود |
| دسترسیِ ایران به `raw.githubusercontent.com` | تأییدنشده | Provider باید مسیرِ همان‌مبدأ (`/api/quran-svg`) را اول امتحان کند |
| شمارشِ معناییِ کلمات | ۷۷٬۴۳۲ در برابر ۷۷٬۴۳۳ — تصمیمِ مالک باز است (D14) | تا D14 بسته نشود، شمارشِ کانونی ثبت نمی‌شود |
| مسیرِ اصلاحِ بسملهٔ QCF | تصمیمِ مالک باز است (D15) | تا D15 بسته نشود، هیچ اصلاحی اعمال نمی‌شود |
| حالتِ تقریبیِ پخشِ کلمه | پیش‌فرض `no` (D16) | بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست |

## ۱۰. چک‌لیستِ انطباق (Conformance Checklist)

پیاده‌سازیِ موتورِ یکپارچه باید همهٔ این موارد را بگذراند؛ هر موردی که نتواند بگذرد، یعنی پیاده‌سازی با قرارداد نمی‌خواند:

- [ ] همهٔ ۱۲ مدل با همان TypeScript این قرارداد پیاده شده‌اند (بدونِ تغییرِ امضا یا حذفِ فیلد).
- [ ] ‏`PageRenderKind` و `RendererGeneration` جدا نگه داشته شده‌اند؛ هیچ Boolean آزادی تمایزِ Facsimile / Derived Vector / Reconstructed Layout / Text Flow را پاک نمی‌کند.
- [ ] مجوز Fail-Closed است: فقط چهار مقدارِ `LicenceStatus`؛ SHA-256 یا وضعیتِ صریحِ هش؛ `conditional` فقط با شرطِ دقیق و مدرک؛ داراییِ `'unverified'` از Provider بیرون نمی‌آید.
- [ ] منشأ اتمی است: هر `ProviderResult` منشأِ همان داده را دارد؛ `assetId` ≠ `resourceKey`؛ `requestedIdentity` ≠ `renderedIdentity`.
- [ ] نگاشتِ کلمه چندبه‌چند از راهِ `sourceTokens[]` است؛ ۳۷:۱۳۰ هر دو توکن را ثبت می‌کند (qulId ‏61958).
- [ ] ‏`checkFallbackRule` هر ۱۲ شرط را می‌سنجد؛ سقوطِ خودکار هرگز چاپ یا روایت را عوض نمی‌کند؛ متنِ حفص هرگز زیرِ چاپِ غیرحفص نمی‌رود.
- [ ] ‏`RenderOutput = ProviderResult<RenderedPage>` است؛ خروجیِ Text Flow عمومی `renderedIdentity: null` دارد و برچسبِ «متن» می‌خورد.
- [ ] هر `PageLine` آیتمِ `positionInLine` دارد؛ واحدهای viewBox از پیکسل‌های CSS جدا هستند؛ تلرانسِ هم‌پوشانیِ هندسه صفر است.
- [ ] بسملهٔ فاتحه: از نظرِ معنایی بخشی از آیهٔ ۱ است و از نظرِ بصری در خطِ متنِ آیهٔ ۱ می‌نشیند.
- [ ] تایمینگ فقط با همان `AudioAsset` مصرف می‌شود (`alignment: 'same-file'` یا `'verified-alignment'`)؛ وگرنه پخش مسدود است.
- [ ] ‏`playWord` هرگز به پخشِ آیه سقوط نمی‌کند؛ توقف در پایانِ همان کلمه است (۱۵۰ میلی‌ثانیه)؛ حالتِ تقریبی پیش‌فرض `no` است.
- [ ] چهار flag با ترتیبِ حلِ درست پیاده شده‌اند؛ مقدارِ نامعتبر → `legacy` + ثبتِ دلیل؛ پیش‌فرض `legacy`؛ هیچ فعال‌سازیِ سراسری پیش از تأییدِ مالک نیست.
- [ ] هر صفحهٔ رندرشده دقیقاً یک رکوردِ `SourceDiagnostics` دارد که با `RenderResult` هم‌خوان است.
- [ ] تست‌های پذیرشیِ ۶٫۱-B و ۸٫۱-B در PR-8 سبز می‌شوند؛ تست‌های تشخیصیِ گروه A همیشه رد می‌مانند و CI را قرمز نمی‌کنند.

---

## پیوست الف — ارجاعاتِ راستی‌آزمایی‌شدهٔ فایل

همهٔ ارجاعاتِ زیر در بازبینیِ بستنِ PR-2A (۲۰۲۶-۱۲-۰۳) روی remote main ‏`6a2edbd28d` راستی‌آزمایی شده‌اند (رجوع به گزارشِ بستن در `docs/quran/PR-2A-CLOSEOUT.md`):

| فایل | ارجاعِ استفاده‌شده در این قرارداد |
|---|---|
| `apps/web/lib/quran-mushaf-v2.ts` | ‏`MERGED_SECOND_WORD = '37:130:3'` ‏(:113)؛ `v2WordKey` ‏(:120)؛ `V2Expansion.ok/problems` ‏(:460-468)؛ `MushafWordState` ‏(:648-654)؛ `MushafWordView(s)` ‏(:656-664)؛ قانونِ نسخه‌بندیِ URL ‏(:39-42) |
| `apps/web/lib/quran-mushaf-v4.ts` | ‏`v4WordKey` ‏(:69)؛ `V4_MERGED_PAIR_SLOT_KEYS` ‏(:107-109، qulId ‏61958)؛ `v4RealWordNumbers` ‏(:82-101)؛ `loadV4PageGlyphs` ‏(:120) |
| `apps/web/lib/quran-recitation-timing.ts` | ‏`RecitationWordTiming` ‏(:23-31)؛ `RecitationAyahTiming` ‏(:32-41)؛ `RecitationTiming` ‏(:42-50)؛ `TimingSource` ‏(:51)؛ `fetchRecitationTiming` ‏(:57-114)؛ `interpolateWordTimings` ‏(:116-135)؛ `wordIndexAtTimeMs` ‏(:137-145) |
| `apps/web/lib/quran-basmala.ts` | ‏`BASMALA_QCF_TEXT` ‏(:24) |
| `apps/web/lib/quran-mushaf-font.ts` | ‏`MAX_LOADED_FAMILIES = 12` ‏(:191)؛ هشدارِ `document.fonts.check` ‏(:213)؛ `ensureMushafFontFor` ‏(:252) |
| `apps/web/lib/quran-svg-page.ts` | دسترسیِ ایران به `raw.githubusercontent.com` تأییدنشده ‏(:30-36) |
| `apps/web/lib/quran-listen.ts` | سربرگِ قانونِ هایلایتِ کلمهٔ جاری ‏(:1-20)؛ `wordIndexAtTimeMs(entry.words, tMs - entry.fromMs)` ‏(:391، 405)؛ **تصحیح:** `wordSegmentMs` در این فایل و در هیچ‌جای `apps/web` وجود ندارد؛ `playFrom` هم در این فایل نیست |
| `apps/web/lib/hifz-player.ts` | نگاشتِ شناسهٔ قاری ‏(:257-269)؛ قاریِ پیش‌فرض `alafasy` |
| `apps/web/lib/quran-reciters.ts` | ‏`ar.alafasy` ‏(:51) |
| `apps/web/lib/settings.ts` | کلیدهای تنظیماتِ عمومی |
| `apps/api/app/core/platform_settings.py` | ‏`SETTING_DEFS` ‏(:30)؛ `SETTINGS_CACHE_TTL = 60.0` ‏(:226) |
| `apps/api/app/modules/meta/router.py` | ‏`_PUBLIC_SETTING_KEYS` ‏(:18) |
| `apps/api/app/modules/admin/router.py` | اندپوینتِ مدیریتِ تنظیمات |
| `apps/api/app/modules/quran/recitation_timing.py` | ‏`RECITERS` ‏(:65-77) — ۱۲ قاری؛ داک‌استرینگِ روتر ‏(:173) کهنه است (فقط ۳ قاری را نام می‌برد) |
| `apps/crm/src/lib/quran.ts` | lib قرآنیِ CRM |
| `apps/crm/src/pages/Quran.tsx` | صفحهٔ قرآنِ CRM |
| `apps/web/public/quran-mushaf-v4.json` | دادهٔ V4 ‏۱۴۴۱ |
| `apps/web/components/QuranChildren.tsx` | رفتارِ امروزِ تپِ کلمه → `playFrom(ayah)` ‏(:645-654، 812-819) — در این قرارداد ممنوع است |
| `apps/web/components/QuranHifzStudy.tsx` | منطقِ چشم ‏(:577-610) |
| `docs/quran/unified-mushaf-source-audit.md` | گزارشِ PR-1 |
| `docs/quran/pr1-current-state.md` | وضعیتِ جاری (§۱٫۱: زنجیرهٔ سقوط؛ قانونِ «هرگز متنِ حفص زیرِ چاپِ غیرحفص») |
| `docs/quran/pr-1b-issue-diagnostics.md` | تشخیص‌های PR-1B |
| `docs/quran/pr1b-sections-4-7.md` | §۵٫۲: منطقِ چشم |
| `docs/quran/pr-1b-section2-photo-identification.md` | شناساییِ دو عکسِ مرجع |
| `docs/quran/license-requests/` | ۶ پیش‌نویسِ درخواستِ لایسنس — **ارسال نشده‌اند** (D11) |

**تصحیحِ ثبت‌شده در بستنِ PR-2A:** فرضِ بریفِ بستن که `apps/web/lib/quran-listen.ts` تابعِ `wordSegmentMs` دارد، **نادرست** است — این نماد در هیچ‌جای `apps/web` در HEAD وجود ندارد (grep سراسری صفر نتیجه، ۲۰۲۶-۱۲-۰۳). سندِ طراحیِ PR-2A (§۴٫۶) همین تصحیح را ثبت کرده است؛ پس میانِ سندِ طراحی و ریپو تناقضی نیست — تناقض فقط میانِ فرضِ بریف و هر دوی آن‌هاست.

## پیوست ب — تصمیم‌های بازِ مالک (D1–D16) و وضعیتِ چک‌لیستِ §۱۲

**وضعیتِ تصمیم‌ها (۲۰۲۶-۱۲-۰۳ — هیچ‌کدام بسته نشده‌اند؛ همه باز می‌مانند تا مالک تصمیم بگیرد):**

| # | تصمیم | وضعیت |
|---|---|---|
| D1 | flag چهارکلیدی یا سه‌کلیدی | باز — این قرارداد چهارکلیدی را قفل می‌کند (LOCK-1)؛ اگر مالک سه‌کلیدی را انتخاب کند، LOCK-1 به‌روزرسانی می‌شود |
| D2 | لایهٔ API برای مقدارِ نامعتبرِ flag ‏HTTP 400 بدهد؟ | باز — فقط توصیه است؛ این قرارداد توصیه را به‌عنوانِ خطِ مبنای پیشنهادی ثبت می‌کند (LOCK-2)؛ لایهٔ رندرر همیشه `legacy` + ثبتِ دلیل است |
| D3 | تلرانسِ هم‌پوشانیِ هندسهٔ کلمه | باز — این قرارداد صفر را به‌عنوانِ خطِ مبنای پیشنهادی ثبت می‌کند (LOCK-3) |
| D4 | تلرانسِ توقفِ پخشِ کلمه | باز — این قرارداد ۱۵۰ میلی‌ثانیه را به‌عنوانِ خطِ مبنای پیشنهادی ثبت می‌کند (LOCK-4) |
| D5 | (در سندِ طراحی — رجوع به §۱۰٫۲) | باز |
| D6 | (در سندِ طراحی — رجوع به §۱۰٫۲) | باز |
| D7 | حفظ روی V2 بماند یا منتظرِ ۱۴۰۵؟ | باز — می‌تواند بعداً، پیش از PR-7، گرفته شود |
| D8 | (در سندِ طراحی — رجوع به §۱۰٫۲) | باز |
| D9 | (در سندِ طراحی — رجوع به §۱۰٫۲) | باز |
| D10 | سؤالِ LICENSE در بستهٔ `quran-svg-elements` — خروجیِ derived-vector ‏V4 تا بسته‌شدنِ آن **مسدود** است | باز — **مسدودکنندهٔ PR-2B** |
| D11 | ۶ پیش‌نویسِ درخواستِ لایسنس ارسال شوند؟ | باز — نام و ایمیلِ فرستنده فقط مالک می‌تواند پر کند |
| D12 | (در سندِ طراحی — رجوع به §۱۰٫۲) | باز |
| D13 | (در سندِ طراحی — رجوع به §۱۰٫۲) | باز |
| D14 | شمارشِ معناییِ کلمات: ۷۷٬۴۳۲ در برابر ۷۷٬۴۳۳ | باز |
| D15 | مسیرِ اصلاحِ بسملهٔ QCF ‏(QCF_BSML) | باز — پزشکیِ قانونیِ fontTools: ۵۷۴ گلیف؛ هر ۳۵ کاراکترِ غیرفاصلهٔ بسمله به طرح‌های یکسانِ `.notdef` نگاشت می‌شوند؛ U+0670 در هیچ cmapای نگاشت نشده است |
| D16 | حالتِ تقریبیِ پخشِ کلمه | باز — پیش‌فرض `no` (LOCK-6) |

**وضعیتِ چک‌لیستِ §۱۲ سندِ طراحیِ PR-2A (۱۵ مورد — همه تیک‌نخورده، ۲۰۲۶-۱۲-۰۳):**

- [ ] قراردادِ ۱۲ مدل (§۴) را خوانده‌ام و با طرحِ کلیدِ کلمهٔ یکتا (`surah:ayah:word`، یک‌مبنا) و نگاشتِ صریحِ کلیدِ V2 موافقم.
- [ ] می‌دانم که «بازسازی‌شده» با «صفحهٔ واقعیِ چاپی» فرق می‌کند؛ V4 ‏۱۴۴۱ فقط نخستین کاندیدِ فنی برای بررسیِ تعامل و هندسه است، نه چاپِ آمادهٔ تولید؛ تا وقتی مجوزِ همهٔ دارایی‌های ضروری‌اش روشن نشود، وضعیتِ تولیدی‌اش «تأییدنشده» است.
- [ ] می‌دانم که چاپِ ۱۴۰۵ امروز هیچ منبعی ندارد و PR-5 تا وقتی منبعی پیدا و تأیید نشود، قابلِ شروع نیست.
- [ ] می‌دانم که جعبهٔ کلمه فقط برای V4 ‏۱۴۴۱ (از `quran-svg-elements`) وجود دارد و برای ۱۴۰۵/۱۴۲۱/هندوپاک باید ساخته شود.
- [ ] با flag چهارکلیدی (`quran.mushaf_engine` + سه override بخشی، پیش‌فرض `legacy`) موافقم — یا سه‌کلیدی را انتخاب می‌کنم (D1).
- [ ] سیاستِ مقدارِ نامعتبرِ flag را می‌دانم: لایهٔ API **توصیه می‌شود** ۴۰۰ بدهد (فقط توصیه است؛ تصمیمِ نهایی با D2) و لایهٔ انتخابِ رندرر همیشه `legacy` + ثبتِ دلیل است.
- [ ] می‌دانم که flag «آنی» نیست (حداکثر ۶۰ ثانیه TTL سرور + `revalidate: 120` وب) و کاربرِ با صفحهٔ باز، تا رفرش موتورِ تازه را نمی‌گیرد.
- [ ] با تفکیکِ تست‌های ۶٫۱ و ۸٫۱ در §۸ موافقم — نسخهٔ **تشخیصی** (گروه A) در PR-2B نوشته می‌شود و وضعیتِ امروز را گزارش می‌دهد بدونِ قرمزکردنِ CI؛ نسخهٔ **پذیرشی** (گروه B) در PR-8 نوشته و فعال می‌شود و فقط پس از پیاده‌سازی سبز می‌شود؛ هیچ تستِ قرمزی خروجیِ قابلِ مرجِ هیچ PRای نیست.
- [ ] با مدلِ مجوزِ سطحِ دارایی (`EditionAssetManifest` در §۴٫۲) موافقم — وضعیتِ کلِ چاپ از همهٔ دارایی‌ها محاسبه می‌شود و مجوزِ هر نوعِ رندر جدا از دارایی‌های همان نوع محاسبه می‌شود (`RenderEligibility`)؛ بازسازی تا وقتی مجوزِ هر داراییِ ضروری‌اش روشن نشود، مجاز نیست.
- [ ] با ماتریسِ سازگاریِ سقوط (§۴٫۱۰) موافقم — سقوطِ خودکار **هرگز** چاپ یا روایت را عوض نمی‌کند (V2→V4، V2→V1، مدنی→هندوپاک، حفص→ورش همه به‌عنوانِ سقوط ممنوع‌اند)؛ تغییرِ چاپ فقط انتخابِ مستقلِ کاربر با عملیاتِ جدا است؛ در غیر این صورت Fail Closed است.
- [ ] می‌دانم که PR-2A فقط طراحی است و تنها خروجی‌اش همین سند است؛ تست‌ها، فایلِ قراردادِ جدا و push شاخهٔ پشتیبان به مراحلِ آینده منتقل شده‌اند (§۱۱٫۳).
- [ ] با توالیِ PR-2A تا PR-9 (§۹) و با اینکه توالیِ این گزارش بر §۱۰ PR-1B تقدم دارد، موافقم.
- [ ] با اینکه هیچ PRای بدونِ CI کاملاً سبز مرج نمی‌شود و هیچ فعال‌سازی برای همهٔ کاربران پیش از تأییدِ من نیست، موافقم.
- [ ] تصمیم می‌گیرم: حفظ روی V2 بماند یا منتظرِ ۱۴۰۵؟ (D7 — می‌تواند بعداً، پیش از PR-7، گرفته شود.)
- [ ] تصمیم می‌گیرم: ۶ پیش‌نویسِ درخواستِ لایسنس ارسال شوند؟ (D11 — نام و ایمیلِ فرستنده فقط من می‌توانم پر کنم.)

**هیچ موردی از چک‌لیستِ بالا در بستنِ PR-2A تیک نخورده است — تیک‌زدن فقط با مالکِ پروژه است. PR-2B فقط پس از تأییدِ مالک روی این چک‌لیست شروع می‌شود.**

---

*پایانِ قراردادِ معماریِ یکپارچهٔ مصحفِ واقعی — بستنِ PR-2A، ‏۲۰۲۶-۱۲-۰۳. این سند قراردادِ اجراییِ موتورِ یکپارچه است و همراه با سندِ طراحیِ PR-2A (نسخهٔ `docs/quran/`) خوانده می‌شود. هیچ کدِ محصولی تغییر نکرده، هیچ فعالیتی برای همهٔ کاربران فعال نشده، و هیچ درخواستی ارسال نشده است.*
