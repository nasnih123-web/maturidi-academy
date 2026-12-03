# PR-2A — سندِ طراحیِ اجرایی (نسخهٔ بستنِ PR-2A)

> **وضعیتِ بستن: ۲۰۲۶-۱۲-۰۳ — این نسخه (`docs/quran/PR-2A-EXECUTIVE-DESIGN.md`) نسخهٔ رسمیِ بستنِ PR-2A است و جایگزینِ فایلِ ریشه (`PR-2A-EXECUTIVE-DESIGN.md`، نسخهٔ اصلاح‌شدهٔ سوم، ۲۰۲۶-۱۱-۲۸) می‌شود. فایلِ ریشه دست‌نخورده باقی مانده است.**
>
> **در بستنِ PR-2A چه شد:**
>
> - قراردادِ معماریِ اجرایی در `docs/quran/unified-mushaf-contract.md` نوشته شد (۱۲ مدل، با TypeScript معتبر که با `tsc --strict` راستی‌آزمایی شده است).
> - دو تستِ تشخیصیِ `describe.skip` نوشته شد (`apps/web/lib/__tests__/mushaf-play-word.test.ts` و `apps/web/lib/__tests__/mushaf-basmala.test.ts`)؛ هر دو شکستِ موردانتظارِ امروز را ثبت می‌کنند و CI را قرمز نمی‌کنند.
> - گزارشِ بستن در `docs/quran/PR-2A-CLOSEOUT.md` نوشته شد.
> - **یک غلطِ تایپی در TypeScript این سند اصلاح شد:** `letterboxOffsetXC CssPx` (با فاصله — شناسهٔ نامعتبر) در §۴٫۵ و مثالِ §۴٫۱۴ به `letterboxOffsetXCssPx` اصلاح شد. فایلِ ریشه دست‌نخورده است و همان غلط را دارد؛ این اصلاح فقط در این نسخهٔ بستن اعمال شده و در گزارشِ بستن ثبت شده است.
> - هیچ موردی از چک‌لیستِ §۱۲ تیک نخورده است — تیک‌زدن فقط با مالکِ پروژه است. PR-2B فقط پس از تأییدِ مالک شروع می‌شود.

---

# PR-2A — طراحی اجرایی موتور یکپارچهٔ مصحف قرآن

**وضعیت:** فقط طراحی و ممیزی. هیچ کد محصولی تغییر نکرده، هیچ فایل محصولی ایجاد/حذف/جابه‌جا نشده، هیچ commit/push/merge/PRای انجام نشده است. این سند منتظر تأیید مالک پروژه می‌ماند؛ تا تأیید نشود، هیچ کدنویسی شروع نمی‌شود.

**نسخهٔ اصلاح‌شده (PR-2A-REVISION، ‏۲۰۲۶-۱۱-۲۸):** این نسخه، گزارشِ تحویل‌شدهٔ ۲۰۲۶-۱۱-۲۴ را بر اساس بازبینیِ مالک پروژه اصلاح می‌کند تا به سندی منسجم، بدون تناقض و قابل‌تصویب تبدیل شود. اصلاحاتِ اصلی: رفعِ تناقضِ اقداماتِ PR-2A (فقط طراحی؛ تنها خروجی همین فایل)؛ قراردادِ `RenderingFallback` با ماتریسِ سازگاریِ چاپ و روایت؛ مجوز و منشأ در سطحِ دارایی (`EditionAssetManifest`)؛ هویتِ معناییِ کلمه مستقل از شناسه‌های Provider؛ هندسهٔ چندپاره با دستگاهِ مختصاتِ صریح؛ تایمینگ با مبدأ زمانیِ دقیق و `WordAudioController` واقعی؛ تفکیکِ Facsimile / Derived Vector / Reconstructed Layout / Text Flow؛ بررسیِ فقط‌خواندنیِ فونت QCF_BSML با fontTools؛ اصلاحِ معیارهای ماتریسِ تست؛ یکپارچه‌سازیِ رفتارِ flag برای مقدارِ نامعتبر؛ و بازبینیِ نهاییِ ۱۲ مدل. هیچ بخشِ طراحی‌شده‌ای در این نسخه به‌عنوان قابلیتِ موجود معرفی نشده است. فایل‌های ۱۰ قسمتیِ `PR-2A-EXECUTIVE-DESIGN-part01..10.md` مربوط به نسخهٔ پیشین‌اند و با این نسخه **کهنه** شده‌اند؛ بازتقسیمِ آن‌ها پس از تصویبِ مالک انجام می‌شود، نه در این مأموریت.

**نسخهٔ اصلاح‌شدهٔ دوم (PR-2A-REVISION-2، ‏۲۰۲۶-۱۱-۲۸):** بر اساسِ بازبینیِ دومِ مالک، فقط تناقض‌های باقی‌ماندهٔ §۴–§۱۱ رفع شد، بدونِ تغییرِ اصلاحاتِ دورِ اول: جداییِ نوعِ واقعیِ خروجی (`PageRenderKind`) از نسلِ رندرر (`RendererGeneration` — ‏`legacy` دیگر نوعِ خروجی نیست)؛ محاسبهٔ Fail-Closed وضعیتِ مجوز با سه‌حالته‌شدنِ SHA-256 و تفکیکِ مجوزِ کلیِ چاپ از مجوزِ هر نوعِ رندر (`RenderEligibility`)؛ مدلِ مستقلِ عناصرِ غیرکلمه (`PageElement` / `EditionElementMapping`) و رفعِ تناقضِ بسملهٔ فاتحه (جایگاهِ بصری در برابرِ جایگاهِ معنایی)؛ سیاستِ نهاییِ سقوط (سقوطِ خودکار هرگز چاپ یا روایت را عوض نمی‌کند) و تفکیکِ `requestedIdentity` از هویتِ واقعاً رندرشده؛ پاکتِ typed برای Provenance همراهِ همان داده (`ProviderResult<T>`)؛ Union برای تایمینگِ غایب و تطبیقِ دقیقِ تایمینگ با فایلِ صوت (`alignment`) و قراردادِ یکپارچهٔ `WordAudioController` با `WordAudioContext`؛ بازنویسیِ کاملِ نمونهٔ زنجیرهٔ §۴٫۱۴ با فیلدهای واقعیِ interfaceها + جدولِ انطباق؛ و تفکیکِ تست‌های تشخیصی (گروه A، در PR-2B، بدونِ قرمزکردنِ CI) از تست‌های پذیرشی (گروه B، در PRِ همان قابلیت). ادعای «تأییدِ مالک انجام شد» از §۱۱٫۱ حذف شد — تأییدِ مالک هنوز انجام نشده و پیش‌نیازِ آینده است.

**نسخهٔ اصلاح‌شدهٔ سوم (PR-2A-REVISION-3، ‏۲۰۲۶-۱۱-۲۸):** بر اساسِ بازبینیِ سومِ مالک، فقط ناسازگاری‌های باقی‌مانده رفع شد، بدونِ تغییرِ اصلاحاتِ دورهای اول و دوم: تکمیلِ Fail-Closed در مدلِ مجوز (§۴٫۲ — اعتبارسنجیِ `reviewStatus`، ناوردای SHA-256، جداییِ مجوزِ حقوقی از Bundle/Cache/Remote با `DeliveryEligibility`، شرطِ دقیقِ `conditional`، رکوردِ سطحِ باندل با `bundleId`/`resourceKey`، `REQUIRED_ASSETS` فقط دارایی‌های واقعاً مصرف‌شده)؛ بازنویسیِ نمونهٔ §۴٫۱۴ به مسیرِ واقعیِ شکست (`derived-vector` مسدود، سقوط به `text-flow` با `renderedIdentity: null` و Diagnostic کامل) + «سناریوی فرضی پس از تأیید آینده» جدا با همهٔ پیش‌شرط‌های حقوقی/هش/دسترسی/تحویل؛ نگاشتِ چندبه‌چندِ `EditionWordMapping` با `sourceTokens[]` (۳۷:۱۳۰ با هر دو توکن)؛ تکمیلِ `isAllowed` به هر ۱۲ شرطِ سقوط + `toIdentity: null` برای Text Flow عمومی؛ قراردادِ یکپارچهٔ خروجیِ رندرر (`RenderOutput = ProviderResult<RenderedPage>`) و یکپارچه‌سازیِ شناسه‌ها (`assetId` پایدارِ Manifest در برابرِ `resourceKey` فایلِ صفحه، + داراییِ `page-layout` برای V4)؛ مرزِ همگام/ناهمگامِ `WordAudioController` با `loadWordAudioContext` + مدرکِ مجوزِ صوت (`AudioLicenceEvidence`) به‌جای Boolean؛ جداییِ viewBox از CSS px در `WordGeometry` (با `viewBox`/`display`/`resourceKey` و Union برای غیبت)؛ `positionInLine` برای همهٔ آیتم‌های خط؛ اصلاحِ «نامشخص»‌ها (وضعیتِ باندل `unverified` است، نه `conditional`؛ تفکیکِ سطحِ مخزن از سطحِ باندل در §۶٫۳/§۶٫۶)؛ به‌روزرسانیِ جدولِ انطباقِ §۴٫۱۴ و تست‌های ۲٫۳/۳٫۱/۷٫۱. تأییدِ مالک هنوز انجام نشده و پیش‌نیازِ آینده است؛ PR-2B فقط پس از آن شروع می‌شود.

**مبنا:** گزارش PR-1 (`docs/quran/unified-mushaf-source-audit.md` + `docs/quran/pr1-current-state.md`) و گزارش PR-1B (`PR-1B-FINAL-REPORT.md`، ۷۱٬۹۹۹ بایت، شامل جدول تصمیم ۶ چاپ و پاسخ ۷ سؤال) + بررسی مستقل این مرحله (چهار کارگر موازی + راستی‌آزمایی هماهنگ‌کننده).

**قانون‌های غیرقابل‌مذاکرهٔ این سند:** هر ادعای مربوط به مخزن با مسیر فایل و شمارهٔ خط آمده است؛ هر ادعای مربوط به مجوز با منبع رسمی و پیوند مستقیم آمده است؛ هر چیزی که در مخزن نیست صریحاً «نامشخص» ثبت شده است، نه حدس؛ هیچ fallbackای به‌عنوان صفحهٔ واقعی چاپی معرفی نشده است.

---

## ۱. وضعیت واقعی HEAD و Git

| مورد | مقدار |
|---|---|
| Worktree | `~/workspace/unified-mushaf-pr1` |
| شاخه | `pr-1/source-audit-golden-baseline` |
| HEAD | `6a2edbd28dac5236a9666baadd240dd884e3ef9d` — مرج PR #205 (بخش کودکان) |
| سرِ راه‌دور main | `6a2edbd28dac5236a9666baadd240dd884e3ef9d` — در بازبینیِ ۲۰۲۶-۱۱-۲۸ با `git ls-remote origin HEAD` دوباره راستی‌آزمایی شد |
| وضعیت tracked | **تمیز** — هیچ تغییر staged/unstaged در فایل‌های tracked نیست (`git diff` خالی) |
| فایل‌های untracked | فقط مصنوعات PR-1/PR-1B/PR-2A: `PR-1B-FINAL-REPORT.md`، `PR-2A-EXECUTIVE-DESIGN.md` (این سند)، `PR-2A-EXECUTIVE-DESIGN-part01..10.md` (**کهنه** — مربوط به نسخهٔ پیشینِ این گزارش‌اند و بازتقسیمشان پس از تصویبِ مالک انجام می‌شود)، `CHATGPT-MUSHAF-SOLUTION.md`، `artifacts/`، `docs/quran/license-requests/`، `docs/quran/pr-1b-issue-diagnostics.md`، `docs/quran/pr-1b-section2-photo-identification.md`، `docs/quran/pr1-current-state.md`، `docs/quran/pr1b-sections-4-7.md`، `docs/quran/unified-mushaf-source-audit.md`، `golden/`، `refs-36pages/`، `refs-indopak/`، `shots/` |
| بازبینیِ وضعیت در بازبینی (۲۰۲۶-۱۱-۲۸) | HEAD، شاخه و `git status` دقیقاً همانِ شروعِ مأموریت‌اند؛ هیچ فایلِ trackedای نسبت به شروعِ مأموریت تغییر نکرده است |
| پشتیبان rollback | شاخهٔ `backup/pre-unified-mushaf` + تگ `pre-unified-mushaf-v1` دقیقاً روی `6a2edbd2`، ساخته‌شده در PR-1، **بدون push** و دست‌نخورده در این بازبینی. push آن **جزو PR-2A نیست**؛ یک اقدامِ مرحلهٔ آینده است که پیش از اولین فعال‌سازیِ `unified` انجام می‌شود (رجوع به §۱۱) |

**تصحیح مسیر نسبت به فرض مأموریت:** چیدمان واقعی `apps/web/components/` و `apps/web/lib/` و `apps/web/app/[locale]/...` است؛ مسیر `apps/web/src/...` در این HEAD وجود ندارد. فایل جدا با نام `useQuranListen` وجود ندارد؛ هوک از `apps/web/lib/quran-listen.ts` صادر می‌شود.

---

## ۲. نقشهٔ فایل‌های موجود

| مورد | مسیر دقیق | خطوط |
|---|---|---|
| `QuranMushafPage` (توزیع‌کنندهٔ رندرر) | `apps/web/components/QuranMushafPage.tsx` | ۶۷۱ |
| `QuranMushafV2Page` | `apps/web/components/QuranMushafV2Page.tsx` | ۶۴۱ |
| `QuranSvgPage` | `apps/web/components/QuranSvgPage.tsx` | ۲۱۶ |
| `QuranMushafDKPage` | `apps/web/components/QuranMushafDKPage.tsx` | ۵۲۳ |
| `QuranMushafPicker` | `apps/web/components/QuranMushafPicker.tsx` | ۲۰۸ |
| `quran-mushaf-v2` (چیدمان + expansion + لودرها) | `apps/web/lib/quran-mushaf-v2.ts` | ۶۶۴ |
| `quran-mushaf-v4` (گلیف تجوید + چیدمان V4) | `apps/web/lib/quran-mushaf-v4.ts` | ۳۴۸ |
| `quran-mushaf-dk` | `apps/web/lib/quran-mushaf-dk.ts` | ۱۲۵ |
| `quran-mushaf-font` (providerها) | `apps/web/lib/quran-mushaf-font.ts` | ۴۲۵ |
| `quran-basmala` | `apps/web/lib/quran-basmala.ts` | ۲۴ |
| `useQuranPlayback` (عمومی) | `apps/web/lib/hooks/useQuranPlayback.ts` | ۵۱۸ |
| `useQuranListen` + `quran-listen` (حفظ + کودکان) | `apps/web/lib/quran-listen.ts` | ۸۸۰ |
| `quran-recitation-timing` | `apps/web/lib/quran-recitation-timing.ts` | ۱۴۵ |
| `hifz-page-render` (سازندهٔ صفحهٔ حفظ) | `apps/web/lib/hifz-page-render.ts` | ۴۱۶ |
| صفحهٔ عمومی | `apps/web/components/QuranReader.tsx` + `apps/web/app/[locale]/quran/[surah]/page.tsx` | ۴٬۴۵۳ |
| صفحهٔ حفظ | `apps/web/components/QuranHifzStudy.tsx`؛ ورودی `apps/web/app/[locale]/quran/hifz/page.tsx` | ۴٬۶۷۳ |
| صفحهٔ کودکان | `apps/web/components/QuranChildren.tsx`؛ **مسیر جدا ندارد** — تب `?tab=children` داخل `QuranReader` است (`QuranReader.tsx:141,467`؛ `[surah]/page.tsx:123,198`) | ۱٬۱۱۷ |
| تایمینگ تلاوت (بک‌اند) | `apps/api/app/modules/quran/recitation_timing.py` + `apps/api/app/modules/quran/router.py:124-193` | — |
| موتورهای ASR حفظ | `apps/api/app/modules/quran/hifz_engines.py` (+ `hifz_router.py`) | — |
| CRM قرآن | `apps/crm/src/pages/Quran.tsx` (۲٬۰۷۷ خط) + `apps/crm/src/lib/quran.ts` (۷۱۵ خط) | — |
| فایل‌های مکمل | `apps/web/lib/quran-svg-page.ts`، `quran-tajweed.ts`، `quran-bookmarks.ts`، `quran-mushaf-lines.ts` (+ `quran-mushaf-lines.json`)، `quran-mushaf-v2-boundaries.ts`، `quran-print-lines.ts`، `quran-view-modes.ts`، `quran-reciters.ts`، `components/AyahNotes.tsx`، `components/HifzListenPlayer.tsx`، `components/hifz-study/HifzNassScroll.tsx`، `components/hifz-study/HifzRosette.tsx`، `components/QuranChildrenQuiz.tsx` (۳۹۸)، `components/QuranChildrenDashboard.tsx` (۳۱۱) | — |

**روش خواندن:** فایل‌های بزرگ (`QuranReader.tsx`، `QuranHifzStudy.tsx`، `globals.css` با ۴٬۸۷۴ خط) فقط با grep هدفمند + خواندن بخش‌های کلیدی بررسی شدند، نه خط‌به‌خط کامل؛ فایل‌های کوچک‌تر (زیر ~۷۰۰ خط) کامل یا تقریباً کامل خوانده شدند. تست‌ها در این مرحله اجرا نشدند — فقط فهرست فایل‌ها و پوشش اعلامی آن‌ها ثبت شد؛ اعداد PR-1 (۳۹۳ گذشت و…) نقل از گزارش PR-1 است.

### داده‌های JSON و فونت‌ها (موجود در ریپو — خلاصهٔ §۶ سند وضعیت فعلی؛ هش کامل در همان سند)

| فایل | بایت | یادداشت |
|---|---|---|
| `apps/web/public/quran-mushaf-v2.json` | ۱٬۱۲۸٬۲۵۴ | `version: 1`؛ منبع: QPC V2 QUL #596 + Tanzil Uthmani v1.1؛ ناهماهنگی ثبت‌شده: `THIRD_PARTY_NOTICES.md` اندازه را ۱٬۱۲۷٬۸۶۴ ذکر کرده (۳۹۰ بایت اختلاف) |
| `apps/web/public/quran-mushaf-v2-index.json` | ۹٬۰۶۴ | `version: 1`، `pageCount: 604` |
| `apps/web/public/quran-mushaf-v4.json` | ۱٬۱۱۵٬۷۴۱ | چیدمان QPC V4؛ منبع: QUL qpc_v4_layout |
| `apps/web/public/quran-mushaf-v4-tajweed.json` | ۷٬۸۲۴٬۹۰۴ | ۸۳٬۶۶۸ ورودی؛ **در کد fetch نمی‌شود** (فقط مرجع تقسیم برای اسکریپت) |
| `apps/web/public/quran-mushaf-dk.json` | ۴٬۴۰۰٬۱۸۳ | Madani DK، ۶۰۴ ص |
| `apps/web/public/quran-mushaf-dk-indopak.json` | ۴٬۴۰۹٬۹۸۲ | IndoPak DK، ۶۱۰ ص |
| `apps/web/lib/quran-mushaf-lines.json` | ۱٬۷۷۸٬۵۰۵ | خطوط QPC1، ۶۰۴ ص |
| `apps/web/lib/quran-boundaries.json` | ۲۶۴٬۵۷۹ | مرزهای جزء/حزب/صفحه |
| `public/fonts/qcf-v2/` (۶۰۴ woff2 + `EULA.txt`) | ۹۷٬۷۴۹٬۷۶۷ | فونت‌های صفحه‌ای QCF2 |
| `public/fonts/qcf-v4-tajweed/` (۶۰۴ woff2) | ۵۰٬۸۸۲٬۱۲۲ | فونت‌های COLR تجوید QCF4 |
| `public/fonts/qcf-bsml/QCF_BSML.ttf` | ۳۰۳٬۶۴۴ | فونت بسمله (کدگذاری‌شده — علت توفو، رجوع به §۱۰) |
| `public/fonts/digital-khatt/` | — | `DigitalKhattV2` + `DigitalKhattIndoPak` (OFL 1.1) |
| `public/quran/surah-headers/` | ~۱٫۱MB، ۱۱۷ فایل | ۱۱۳ هدر سوره + `basmalah.svg` + `sura-border.svg` + ۲ NOTICE |

چانک‌های صفحه/گلیف: `quran-mushaf-v2-pages/` ‏۶۰۴ فایل، `quran-mushaf-v2-glyphs/` ‏۶۰۴ فایل، `quran-mushaf-v4-pages/` ‏۶۰۴ فایل، `quran-mushaf-v4-glyphs/` ‏۶۰۴ فایل، `quran-mushaf-v4qpc-glyphs/` ‏۶۰۴ فایل، `quran-mushaf-dk-pages/` ‏۶۰۴ فایل، `quran-mushaf-dk-indopak-pages/` ‏۶۱۰ فایل. نمونهٔ SHA-256 در `pr1-current-state.md` §۶٫۲.

---

## ۳. جدول قابلیت‌های موجود و مفقود

وضعیت‌ها: پیاده‌شده / ناقص / فقط‌نمایشی / آزمایشی / مفقود / نامشخص. هیچ قابلیت نمایشی به‌عنوان عملکرد واقعی محسوب نشده است.

| قابلیت | وضعیت | سند (فایل:خط) |
|---|---|---|
| رندرر عمومی — SVG چاپی واقعی (۵ روایت)، پیش‌فرض | پیاده‌شده | `QuranReader.tsx:1206-1208` کلید پیش‌فرض `hafs/kfqc`؛ `QuranMushafPage.tsx:356,554-562` تقدم SVG؛ `quran-svg-page.ts:60-80` پنج کلید + `DEFAULT_SVG_MUSHAF`؛ واکشی زنده اول از پراکسی همان‌مبدأ `/api/quran-svg` بعد `raw.githubusercontent.com` (`quran-svg-page.ts:138-160`)؛ فایل‌ها در ریپو vendor نشده‌اند (۷۲۲ فایل برای هر مصحف) |
| رندرر عمومی — V2 به‌عنوان fallback پس از خرابی SVG | پیاده‌شده | `QuranMushafPage.tsx:390-393` (`showSvg` → `v2Expansion` عمداً `null`) و `:500-504` رندر V2 در صورت خرابی SVG |
| رندرر عمومی — DK (مدنی) و DK IndoPak، فقط با انتخاب کاربر | پیاده‌شده (opt-in) | `QuranMushafPage.tsx:331-345,452-457`؛ `QuranReader.tsx:1820,1843`؛ داده ۶۰۴ ص مدنی + ۶۱۰ ص IndoPak (`quran-mushaf-dk.ts:12-15`) |
| رندرر عمومی — QPC V4 (۱۴۴۱)، فقط با انتخاب کاربر | پیاده‌شده (opt-in) | `QuranMushafPage.tsx:315-326,398-410`؛ `QuranReader.tsx:1831`؛ توجه: `quran-mushaf-v4-pages/p1.json` بایت‌به‌بایت با V2 یکی است (در §۶ راستی‌آزمایی کامل شد: فقط ۲۲۹ از ۶۰۴ صفحه یکسان‌اند) |
| رندرر عمومی — fallback خطوط دقیق QPC1 (متن تنزیل) | پیاده‌شده (fallback) | `QuranMushafPage.tsx:548-552` یادداشت fallback؛ `:566 به بعد` رندر `exactLines`؛ `quran-mushaf-lines.json` |
| رندرر حفظ — چیدمان V2 (۱۴۲۱) + گلیف تجوید V4 + متن تنزیل؛ نه V2Page، نه SVG، نه DK | پیاده‌شده | `QuranHifzStudy.tsx:1192` (`useV2`)، `:1237-1245` (`buildV2PageRender` با آرگومان ششم `undefined` یعنی بدون گلیف V2)، `:937,2571-2576` لود گلیف V4، `quran-mushaf-v4.ts:180` قانون `shouldUseV4Glyph`؛ رندر داخلی `renderPageSection` در `:3676` |
| رندرر کودکان — مستقیم `QuranMushafV2Page` با چیدمان V2 + گلیف V2 | پیاده‌شده | `QuranChildren.tsx:18` (import مستقیم)، `:526-625` لود ایندکس/چانک/گلیف، `:804-824` رندر با `showNav={false}` و `hideMeta`؛ fallback متن ساده تنزیل از `:825` |
| انتخاب مصحف (picker) + ماندگاری | **ناقص** — انتخاب هست؛ ماندگاری فقط برای کلید مصحف از راه پارامتر URL | `QuranMushafPicker.tsx:86-88`؛ `QuranReader.tsx:1206-1207` (`initialMushaf`)، `:1266-1269` همگام‌سازی `?mushaf=` در URL؛ `pageRenderer` فقط `useState` درون‌کامپوننتی است (`QuranReader.tsx:1212`) و هیچ نوشتن localStorage/CRM برای آن در grep یافت نشد — با ناوبری/رفرش به `standard` برمی‌گردد. برگهٔ flip به‌زور `pageRenderer="standard"` می‌گیرد (`:2454`) |
| بسمله — عمومی/کودکان: فونت QCF_BSML | پیاده‌شده | `quran-basmala.ts:24` ثابت `BASMALA_QCF_TEXT`؛ `QuranMushafV2Page.tsx:409-421`؛ مسیر fallback خطوط دقیق هم همان فونت (`QuranMushafPage.tsx:585-596`) |
| بسمله — حفظ: SVG جدا | پیاده‌شده (متفاوت از عمومی) | `QuranHifzStudy.tsx:3791-3795` (توضیح: فونت QCF_BSML امتحان و کنار گذاشته شد)، `:3832` (`src="/quran/surah-headers/basmalah.svg"`) |
| بسمله — DK: ویژگی `basm` فونت | پیاده‌شده | `QuranMushafDKPage.tsx:42,337-342` (`page.basmala` با کلاس `mushaf-dk-basmala`) |
| بسمله — کودکان: توفو | **باگ واقعی** (PR-1B؛ علتِ دقیق در بازبینیِ ۲۰۲۶-۱۱-۲۸ با fontTools روی فایلِ واقعی بررسی شد — رجوع به §۱۱) | کودکان همان مسیر فونت QCF_BSML در `QuranMushafV2Page` را می‌گیرد (`QuranChildren.tsx:804-824` بدون `fontProvider`)؛ علتِ زنده: همهٔ ۳۵ کاراکترِ غیرفاصلهٔ رشتهٔ بسمله به گلیف‌هایی نگاشت می‌شوند که outline آن‌ها **عیناً outline توخالیِ `.notdef`** است (۸ نقطه، bbox ‏`(142,226,842,1588)`) — یعنی کدپوینت نگاشت‌شده ولی گلیف، جعبه است؛ رندرِ واقعیِ مرورگر در این بازبینی مشاهده نشد و «تأییدنشده» می‌ماند |
| نشان پایان آیه — عمومی/کودکان: rosette ترسیم‌شده با SVG | پیاده‌شده | `QuranMushafV2Page.tsx:85` (`V2Rosette`)، `:429,483,486` |
| نشان پایان آیه — حفظ: گلیف V4 وگرنه rosette | پیاده‌شده | `hifz-page-render.ts:260-272` (`v4GlyphForMarker`)، `:363-375,406-410`؛ `hifz-study/HifzRosette.tsx:37-42` |
| نشان پایان آیه — DK: متن U+06DD + ارقام | پیاده‌شده | `quran-mushaf-dk.ts:21-27` (ورودی جدا با کلید `surah:ayah:end`) |
| نشان پایان آیه — SVG: بخشی از اثر هنری واکشی‌شده | پیاده‌شده (درون SVG) | چندضلعی/گروه‌های SVG در `QuranSvgPage.tsx:105-110`؛ مختصات در ریپو نیست |
| رنگ تجوید — حفظ: گلیف COLR V4 + رنگ متنی fallback | پیاده‌شده | `QuranHifzStudy.tsx:2719,2775-2798,2862,2937,3133`؛ `quran-tajweed.ts:255` (`colorizeTajweedWord`) |
| رنگ تجوید — عمومی (V2Page): پارامتر `tajweed` پیش‌فرض `false` | **ناقص** — در مسیر fallback تنزیل هست، در مسیر گلیف‌دار هرگز نیست | `QuranMushafV2Page.tsx:107-108,128,156-157,202-206,458`؛ `QuranReader.tsx:417` برچسب `mushafTajweed` |
| رنگ تجوید — کودکان | **مفقود** (در عمل) | کودکان `tajweed` را به `QuranMushafV2Page` نمی‌دهد (`QuranChildren.tsx:804-824`) و پیش‌فرض `false` است |
| رنگ تجوید — DK | نامشخص | در این ممیزی هیچ ارجاع تجوید در `QuranMushafDKPage.tsx` / `quran-mushaf-dk.ts` بررسی نشد |
| هایلایت کلمه هنگام پخش — عمومی | **ناقص** — فقط وقتی provider برای آیه `wordTimings` بدهد؛ وگرنه سطح آیه | `useQuranPlayback.ts:7-13,209,225`؛ `QuranReader.tsx:1568` (`playingKey`)، `:2266` |
| هایلایت کلمه هنگام پخش — حفظ و کودکان | پیاده‌شده | `quran-listen.ts:66,81,248-251` (`onWordChange`)؛ `QuranHifzStudy.tsx:1043`؛ `QuranChildren.tsx:478-481,628-632` (`wordViews` با کلید `surah:ayah:word-1`) |
| هایلایت کلمه — مسیر SVG عمومی | **مفقود** — فقط هایلایت چندضلعی سطح آیه | `QuranSvgPage.tsx:141-179` (هایلایت دقیقاً یک چندضلعی آیه)؛ چندضلعی‌ها سطح آیه‌اند (`quran-svg-page.ts:6`) |
| پخش تک‌کلمه (`playWord` / `pauseWord` / `repeatWord` / wordbar) | **مفقود در HEAD** — تأیید شد (در بازبینیِ ۲۰۲۶-۱۱-۲۸ دوباره راستی‌آزمایی شد) | grep سراسری `playWord` و `wordSegmentMs` در `apps/web` و `apps/api` صفر نتیجه؛ هیچ‌یک از این دو نام در هیچ فایلی نیست. ضربهٔ کلمه در کودکان مستقیم `playFrom(ayah)` را صدا می‌زند (`QuranChildren.tsx:812-819` → `playFrom` در `:645-654` که `listen.playAyah(clamped)` می‌کند)؛ `playFrom` کال‌بکِ خودِ کامپوننتِ کودکان است، نه تابعِ `quran-listen.ts` — یعنی پخشِ کلِ آیه از ابتدا، بدون هیچ سقوطِ پنهانی. ضربهٔ کلمه در عمومی فقط آیه را هایلایت/پخش می‌کند (`QuranMushafPage.tsx:554-562` → `onSelectAyah`) |
| طرح هویت کلمه | پیاده‌شده ولی **سه طرح هم‌زمان** (واگرایی) | (۱) کلید اپ `surah:ayah:tanzil-token-index` صفرمبنا — `quran-mushaf-v2.ts:50,119-120,419,424` (`v2WordKey`) + شناسهٔ QUL ‏۱..۸۳٬۶۶۸؛ **توجه:** ۸۳٬۶۶۸ شمارِ کلِ توکن‌های چیدمانِ QUL است **شاملِ ۶٬۲۳۶ نشانِ پایانِ آیه** (`generate-quran-mushaf-v2.py:39`، ‏`TOTAL_QUL_WORDS = 83668`)، نه شمارِ کلماتِ معنایی. کلماتِ معنایی: ۷۷٬۴۳۲ در corpus ‏`quran-svg-elements` (سند PR-1) در برابر ۷۷٬۴۳۳ اسلاتِ V2 در خودِ ریپو (`quran-mushaf-v4.ts:15`، ‏`hifz-page-render.ts:244`) — اختلافِ یک‌واحدیِ این دو عدد **حل‌نشده** است و در §۸٫۳ (تستِ ۲٫۱) و §۱۰٫۳ به‌عنوان موردِ باز ثبت شده است؛ (۲) کلید V4/DK `surah:ayah:word` یک‌مبنا میان کلمات واقعی — `quran-mushaf-v4.ts:56,68-70` (`v4WordKey`)، `quran-mushaf-dk.ts:21,36`؛ (۳) استثنای ادغام `37:130` (`MERGED_SECOND_WORD` در `quran-mushaf-v2.ts:113`) |
| هندسهٔ کلمه (مختصات پیکسل) | **مفقود برای هر چاپ** | در `quran-mushaf-v2.ts` / `quran-mushaf-v4.ts` / `quran-mushaf-dk.ts` هیچ مختصات x/y/bbox نیست؛ فقط ترتیب خط/سگمنت (V2: `V2Segment` با `s/a/w/n/q/e` در `quran-mushaf-v2.ts:60-72`). چندضلعی‌های SVG سطح آیه‌اند و در فایل واکشی‌شدهٔ راه‌دور زندگی می‌کنند، نه در ریپو (`QuranSvgPage.tsx:110`)؛ `getBBox` فقط برای برش اثر هنری به جوهر است (`quran-svg-page.ts:15`) |
| تایمینگ صوت — سگمنت واقعی | پیاده‌شده | بک‌اند `GET /api/v1/quran/recitation/timing` (`router.py:171-193`) از Quran.com API v4 می‌گیرد؛ خطا → ۵۰۳ صادقانه با کد `recitation_timing_unavailable`؛ `recitation_timing.py:178-246`؛ سگمنت `{word, startMs, endMs}` میلی‌ثانیه نسبی به آیه (`quran-recitation-timing.ts:24-44`). **تصحیح عدد:** بک‌اند ۱۲ قاری را می‌پذیرد (`RECITERS` در `recitation_timing.py`)، نه ۵ قاریِ گزارش‌های پیشین (رجوع به §۶٫۵) |
| تایمینگ صوت — درون‌یابی + برچسب «تخمینی» | پیاده‌شده | `quran-recitation-timing.ts:57-145` (`interpolateWordTimings` بر اساس طول کلمه)؛ تایمینگ تولیدشدهٔ باندل‌شده هم هست (`recitation_timing.py:246-341`، `GET /recitation/timing/generated` در `router.py:145`) — فقط `ar.husary`، فقط سوره‌های ۱ و ۶۷ کامل (۱۸۷ آیه)، سورهٔ ۲ ناقص (۱۵۰ از ۲۸۶ آیه) |
| چشم (پنهان/آشکار) — حفظ | پیاده‌شده | `QuranHifzStudy.tsx:597-610` (`eyeScope` + `eyeHidden` پیش‌فرض `true`)؛ دامنه از اولین انتخاب؛ `peek`/`wallAyahs` در `:1065-1166` |
| چشم — عمومی (V2/DK/fallback) | پیاده‌شده | `QuranReader.tsx:1138-1140` (`hideText` با `useState(false)`)، `:3265-3269,4432-4435` دکمه‌ها؛ `QuranMushafPage.tsx:166,213,417,466,511`؛ اثر در `QuranMushafV2Page.tsx:357,434-437` و `QuranMushafDKPage.tsx:296,360` |
| چشم — عمومی (مسیر پیش‌فرض SVG) | **مفقود — یافتهٔ تازهٔ این ممیزی** | `QuranSvgPage` در `QuranMushafPage.tsx:554-562` هیچ prop مربوط به `hideText` نمی‌گیرد؛ امضای کامپوننت در `QuranSvgPage.tsx:46-68` فقط `mushaf` و `pageNumber` و `highlightKey` و `masks` و `onSelectAyah` و `onFailed` و `onAyahs` است (در بازبینیِ ۲۰۲۶-۱۱-۲۸ دوباره راستی‌آزمایی شد)؛ دکمهٔ چشم در نمای پیش‌فرض SVG صفحهٔ چاپی را پنهان نمی‌کند. PR-1 این شکاف را ثبت نکرده بود |
| چشم — کودکان | مفقود | در `QuranChildren.tsx` هیچ منطق eye/hide یافت نشد (grep صفر) |
| ورق/فلیپ سه‌بعدی — عمومی | پیاده‌شده | `QuranReader.tsx:551-560` (توضیح ماشین حالت)، `:604-764` (state machine + drag)؛ فقط صفحات مجاور فلیپ می‌خورند، پرش دور فوری جابه‌جا می‌شود |
| ورق/فلیپ سه‌بعدی — حفظ | پیاده‌شده (ساختار کد؛ رفتار عبور از مرز سوره در این ممیزی خط‌به‌خط راستی‌آزمایی نشد) | `QuranHifzStudy.tsx:3417-3445` (ماشین فلیپ + drag)؛ حالت‌های نمایش `page-flip` در برابر `scrolling` در `:52,513` |
| ناوبری سوره/جزء/حزب/صفحه | پیاده‌شده | `quran-view-modes.ts:27-35` (۵ حالت + `RANGE_COUNTS: juz 30, hizb 120, page 604`)؛ شیت picker با تب‌های سوره/جزء/حزب/صفحه + جستجو (`QuranReader.tsx:47,465`)؛ `showsMushafPage` فقط در حالت‌های `page/juz/hizb/ayah` (`QuranReader.tsx:1665-1668`) |
| نشانک‌ها / آخرین خوانده‌شده | پیاده‌شده | `quran-bookmarks.ts:128-137,172-185` (localStorage) + `quran-sync.ts:5,77` (همگام‌سازی سرور، localStorage کش آفلاین می‌ماند)؛ `QuranReader.tsx:1155` |
| یادداشت خصوصی آیه | پیاده‌شده (فقط عمومی) | `AyahNotes.tsx:1-13` (فهرست/افزودن/ویرایش/حذف یادداشت خود کاربر؛ مهمان فقط دعوت به ورود)؛ مصرف در `QuranReader.tsx:3769-3775,4137`. **در PR-1B §۷ به‌عنوان «در کد دیده نشد» ثبت شده بود — این ممیزی آن را پیدا کرد** |
| جستجو | پیاده‌شده | صفحهٔ فهرست قرآن جستجوی زنده دارد (`[locale]/quran/page.tsx:19-22,53-56`)؛ `QuranSearchBox.tsx`؛ ایندکس `lib/quran-search-index.json`؛ حفظ `HifzSearchSheet.tsx` + `HifzVoiceSearch.tsx` |
| ترجمه/تفسیر — عمومی | پیاده‌شده | `quran.ts` در CRM (`quran.translations/tafsirs/show_translation/show_tafsir`)؛ `QuranReader.tsx:366-367,885-888,4137` (نمایش در کارت آیه). ترجمه‌های فعال: فقط `en.sahih` + `fa.makarem` (تصمیم مالک، بسته‌شده) |
| ترجمه/تفسیر — حفظ | پیاده‌شده (ناقص: متن ساده) | حالت `translation` در حفظ متن ساده است، بدون مصحف (PR-1 §۱٫۲) |
| ترجمه/تفسیر — کودکان | نامشخص | در این ممیزی هیچ ارجاع ترجمه/تفسیر در `QuranChildren.tsx` بررسی نشد |
| انتخاب قاری — عمومی | پیاده‌شده | `QuranReader.tsx:1053,1326-1332`؛ ۳۸ قاری (مایگریشن `apps/api/alembic/versions/9e546ce5407f_quran_reciters_38.py`)؛ عکس قاری از CRM (`quran.reciter_photos`) |
| انتخاب قاری — حفظ/کودکان | پیاده‌شده | حفظ از راه `useQuranListen` (`QuranHifzStudy.tsx:1043`)؛ کودکان شیت انتخاب قاری با عکس (`QuranChildren.tsx:108,222-242`) |
| سرعت/تکرار/ولوم — عمومی | پیاده‌شده (سرعت + تکرار؛ ولوم نامشخص) | سرعت select و تکرار select در `QuranReader.tsx:3409-3423`؛ پیش‌فرض از CRM (`quran.player_default_speed`، `quran.playback`)؛ کنترل ولوم در این ممیزی دیده نشد → نامشخص |
| سرعت/تکرار/ولوم — حفظ | پیاده‌شده (سرعت + تکرار؛ ولوم نامشخص) | بج سرعت در `HifzListenPlayer.tsx:10-11,71,81,110` (چرخهٔ ۶ سرعت Tarteel)؛ تکرار off/ayah/range/surah (`:42-46,72`)؛ سرعت ذخیره‌شده از localStorage (`QuranHifzStudy.tsx:1027-1052`)؛ ولوم بررسی نشد → نامشخص |
| سرعت/تکرار/ولوم — کودکان | پیاده‌شده | دکمهٔ سرعت (`QuranChildren.tsx:978-982` → `listen.cycleSpeed()`)؛ تکرار off/ayah/surah (`:668-680`)؛ اسلایدر ولوم + localStorage `children-volume` (`:418-424,518-524,995-1003`) |
| پک آفلاین — کودکان | پیاده‌شده | `GET /offline-pack` و `/offline-pack/whole-quran` (`apps/api/app/modules/quran/children/router.py:86,96`؛ `service.py:712`)؛ کش SW + IndexedDB (`quran-children.ts:18-19,283,291,386`) |
| پک آفلاین — عمومی/حفظ | نامشخص | هیچ endpoint پک آفلاین خارج از کودکان یافت نشد؛ وجود/نبود Service Worker سراسری در این ممیزی بررسی نشد |
| پیشرفت/داشبورد — حفظ | پیاده‌شده | `HifzStudyDashboard.tsx`؛ داشبورد از همبرگر (`QuranHifzStudy.tsx:569`)؛ API: `/stats`، `/review`، `/listen-position` (`hifz_router.py:398,441,449`) |
| پیشرفت/داشبورد — کودکان | پیاده‌شده | `QuranChildrenDashboard.tsx`؛ API: `/progress`، `/dashboard`، `POST /progress/listen` (`children/router.py:121-138`)؛ پیشرفت هر سوره در فهرست (`QuranChildren.tsx:109,287,358-359`) |
| پیشرفت/داشبورد — عمومی | فقط نشانک/آخرین‌خوانده (داشبورد ندارد) | رجوع به ردیف نشانک‌ها |
| تنظیمات مصحف/رندرر در CRM | **مفقود — تأیید شد** | `apps/crm/src/pages/Quran.tsx` ۵ تب (providers/display/munajat/hifz/children)؛ کلیدهای متعارف در `apps/crm/src/lib/quran.ts:53-75` هیچ کلید مصحف/رندرر/فونت/موتور ندارند؛ آنچه هست: رجیستری provider بر اساس نوع، ترجمه/تفسیر/قاری + عکس، `quran.madhhab_default`، `quran.player_default_speed`، `quran.playback`، `quran.waveform_style`، `quran.display_font/theme`، `quran.highlight_mode`، `quran.font_size`، `quran.hifz_thresholds`، `quran.asr_engine` (zipformer/whisper_quran)، ویدیوی هر سوره + سؤال آزمون در تب children |
| فلگ ویژگی موتور مصحف (`quran.mushaf_engine` / `UnifiedMushafEngine` / `MushafIdentity` و…) | **مفقود — تأیید شد** | grep سراسری در `apps/web` و `apps/api` برای `mushaf_engine` / `quran.mushaf` / `UnifiedMushaf` / `MushafIdentity` / `EditionManifest` / `WordGeometry` صفر نتیجه در کد محصول (تنها اشاره‌ها در اسناد PR-1/PR-1B و در `pr1b-sections-4-7.md:128-130` به‌عنوان طراحی پیشنهادی است)؛ هیچ مکانیزم فلگ عمومی `feature_flag` برای قرآن در `quran*.ts` یافت نشد |
| مصحف ۱۴۰۵ به‌عنوان دادهٔ جدا | **مفقود — تأیید شد** | هیچ داده/ارجاع ۱۴۰۵ در کد این HEAD نیست؛ همهٔ مسیرهای V2 برچسب «QPC V2, 1421H» دارند (`quran-mushaf-v2.ts:4-8`) — مطابق PR-1 §۸٫۱. سه ارجاع غیر-داده‌ای «۱۴۰۵» فقط برچسب/کامنت‌اند: `apps/web/messages/en.json:473` (برچسب UI «Madinah Mushaf 1405» در حالی که حفظ واقعاً V2 ‏۱۴۲۱ رندر می‌کند)، `QuranChildren.tsx:14` (کامنت)، `hifz-page1-fidelity.test.tsx:5` (کامنت). **برچسب، داده نیست.** |
| ASR حفظ | پیاده‌شده (مدل‌ها بیرون ریپو) | `hifz_engines.py:22,40,98` — پیش‌فرض Zipformer `Quran-Lab/zipformer_p-arabic-v3` v3.1 و گزینهٔ دوم `whisper-base-ar-quran`؛ مدل‌ها از راه `HIFZ_ZIPFORMER_MODEL_DIR` / `HIFZ_WHISPER_MODEL_DIR` لود می‌شوند؛ endpointها: `POST /attempts/{id}/grade` و `/grade-word`، `/peek`، `/dispute` (`hifz_router.py:293,316,341,428`) |

### کد مشترک در برابر واگرایی بخش‌ها

**مشترک واقعی (libهای مشترک):** `quran-mushaf-v2.ts` (چیدمان + expansion + لودرها)، `quran-mushaf-font.ts` (providerها؛ سراسری `qcfV2Provider` در `:172`، سقف کش ۱۲ خانواده در `:191`)، `quran-basmala.ts`، `quran-tajweed.ts`، `quran-print-lines.ts`، هدرهای SVG در `public/quran/surah-headers/`، `quran-listen.ts` + `quran-recitation-timing.ts` (مشترک حفظ و کودکان؛ عمومی از آن‌ها استفاده نمی‌کند و `useQuranPlayback` جدا دارد).

**واگرایی‌های ثبت‌شده (سه مسیر جدا، بدون موتور مشترک):**
1. رندر: عمومی = توزیع‌کنندهٔ ۴ رندرر (`QuranMushafPage`)؛ حفظ = رندر داخلی خودش + `buildV2PageRender`؛ کودکان = `QuranMushafV2Page` مستقیم.
2. گلیف: حفظ V4 تجوید؛ کودکان V2؛ عمومی در حالت پیش‌فرض SVG هیچ گلیفی ندارد.
3. بسمله: عمومی/کودکان فونت QCF_BSML؛ حفظ SVG؛ DK ویژگی `basm`.
4. نشان پایان آیه: V2Page rosette نقاشی‌شده؛ حفظ گلیف V4 وگرنه rosette؛ DK متن؛ SVG بخشی از اثر هنری.
5. تجوید: حفظ COLR؛ کودکان هیچ؛ عمومی فقط در fallback متنی.
6. چشم: حفظ منطق دامنه‌دار خودش؛ عمومی `hideText` سراسری که **روی مسیر پیش‌فرض SVG اثر ندارد** (یافتهٔ تازه)؛ کودکان هیچ.
7. پخش: عمومی `useQuranPlayback` (تک `<audio>`، تایمینگ از provider)؛ حفظ/کودکان `useQuranListen` (سگمنت واقعی یا درون‌یابی).
8. هویت کلمه: سه طرح کلید هم‌زمان (رجوع به جدول).
9. ماندگاری انتخاب: کلید مصحف در URL؛ رندرر فقط در حافظه؛ تنظیمات نمایش عمومی در localStorage روی پیش‌فرض‌های CRM (`QuranReader.tsx:1060-1073`).

### تست‌های مرتبط (فهرست فایل‌ها — نه نتیجهٔ اجرا)

**توجهِ بازبینی:** فهرستِ زیر فقط فایل‌های تستِ **موجود** در HEAD است. §۸ این گزارش فقط **طراحیِ** تست است؛ در PR-2A هیچ تستی نوشته یا اجرا نشده است و هیچ عددِ نتیجه‌ای در §۸ به‌عنوان نتیجهٔ اجرای این مأموریت خوانده نمی‌شود.

- **وب، واحد:** `apps/web/lib/__tests__/quran-mushaf-v2.test.ts` (ساختار ۶۰۴ صفحه، پیوستگی شناسهٔ کلمه ۱..۸۳٬۶۶۸، شمار کلمات هر آیه در برابر تنزیل، ادغام ۳۷:۱۳۰، ۞/سجده، جزء/حزب صفحه، spot check صفحات)، `quran-mushaf-v4.test.ts`، `quran-mushaf-v4-tarteel.test.ts`، `quran-mushaf-v4-wave2.test.ts`، `quran-mushaf-v2-boundaries.test.ts`، `quran-mushaf-font.test.ts`، `quran-tajweed.test.ts`، `quran-print-lines.test.ts`، `hifz-page-render.test.ts`، `hifz-player.test.ts`، `hifz-phase4.test.ts`، `hifz-wav.test.ts`، `quran-audio.test.ts`، `quran-api-base.test.ts`، `quran-surah-dedup.test.ts`، `quran-surah-light.test.ts`.
- **وب، کامپوننت حفظ:** `apps/web/components/hifz-study/__tests__/` — `hifz-eye-toggle.test.tsx`، `hifz-eye-layout-shift.test.tsx`، `hifz-nass-scroll.test.tsx`، `hifz-nass-whole-quran.test.tsx`، `hifz-page1-fidelity.test.tsx`، `hifz-peek-next-ayah.test.tsx`، `hifz-peek-word-page-turn.test.tsx`، `hifz-peek-page-turn.test.tsx`، `hifz-study-dashboard.test.tsx`، `hifz-study-sheets.test.tsx`، `hifz-wall-removed.test.tsx`.
- **بک‌اند:** `apps/api/tests/test_recitation_timing.py`، `test_children_section.py`، `test_hifz_basmala_unscored.py`، `test_hifz_listen_sync.py`، `test_hifz_mapping.py`، `test_hifz_phase3.py` تا `test_hifz_phase12_regression.py`، `test_hifz_vad.py`، `test_hifz_stream.py`، `test_hifz_phoneme_grade.py`، `test_quran_phase5.py`، `test_quran_parity_step5/8/10.py`.
- **E2E:** هیچ فایل `*.spec.*` (Playwright/Cypress) یافت نشد؛ پوشهٔ `tests/` فقط زیرپوشه‌های `load/` و `perf/` دارد (محتوای آن‌ها بررسی نشد) — وضعیت E2E برای قرآن «مفقود/نامشخص» است. `axe-core` در `devDependencies` وب هست ولی هیچ استفاده‌ای از آن در کد نیست (grep صفر)؛ وابستگی `jsdom` هم در `package.json` وب نیست. در بازبینیِ ۲۰۲۶-۱۱-۲۸ دوباره راستی‌آزمایی شد: تنها اشارهٔ `@playwright/test` در ریپو، یک peerDependency اختیاریِ Next در `apps/web/package-lock.json:2359-2369` است و نصب نشده است (`apps/web/node_modules/@playwright` وجود ندارد)؛ هیچ کانفیگِ Playwright و هیچ پوشهٔ `e2e/` نیست.

**جمع‌بندی مرحلهٔ ۱:** هیچ موتور یکپارچه، هیچ هویت چاپ (`MushafIdentity`)، هیچ فلگ `quran.mushaf_engine` و هیچ دادهٔ ۱۴۰۵ در HEAD نیست؛ سه بخش سه مسیر رندر جدا دارند که فقط چند lib را شریک‌اند؛ بزرگ‌ترین شکاف‌های طراحی: نبود مختصات پیکسل کلمه برای هر چاپ، سه طرح هویت کلمه، نبود پخش تک‌کلمه در هر سه بخش، و بی‌اثر بودن چشم در نمای پیش‌فرض SVG عمومی.

---

## ۴. قرارداد TypeScript پیشنهادی

**تذکرهای مهم پیش از قرارداد (بازبینی‌شده):**
- در ریپو **دو کلید کلمهٔ متفاوت** وجود دارد که نباید با هم قاطی شوند: کلید V2 به‌صورت `surah:ayah:tanzil-token-index` صفرمبنا (`quran-mushaf-v2.ts:120`، تابع `v2WordKey`) و کلید V4 به‌صورت `surah:ayah:word` یک‌مبنا در میان «کلمات واقعی» آیه (`quran-mushaf-v4.ts:69`، تابع `v4WordKey`). قرارداد زیر کلید `surah:ayah:word` یک‌مبنا را هویت معناییِ کانونی می‌گیرد و نگاشتِ هر چاپ به آن را در مدلِ جدا (`EditionWordMapping`، §۴٫۴) صریح نگه می‌دارد؛ هیچ شناسهٔ مخصوصِ Providerای (QUL، تنزیل، V2) در `WordIdentity` نیست.
- در ریپو **هیچ مختصات پیکسلی/درصدی کلمه‌ای برای هیچ چاپی وجود ندارد** (تأیید PR-1 و PR-1B). پس همهٔ فیلدهای هندسه در مدل ۵ «جدید»‌اند و دستگاهِ مختصات در §۴٫۵ صریح مدل شده است (پیکسلِ واقعی / درصد / SVG viewBox / نرمال‌شده — هرگز بدون تبدیلِ صریح با هم قاطی نمی‌شوند)؛ الگوی جعبه‌های درصدی از نمونهٔ `~/workspace/mushaf-real-pages/sample/index.html` گرفته شده است، نه از کد محصول.
- هیچ‌یک از این ۱۲ مدل در کد امروز وجود ندارد (grep برای `MushafIdentity` / `UnifiedMushafEngine` / `mushaf_engine` / `playWord` در `apps/web` صفر نتیجه داد — در بازبینیِ ۲۰۲۶-۱۱-۲۸ دوباره راستی‌آزمایی شد) — همه پیشنهاد طراحی‌اند، نه توصیف وضع موجود. مدل‌های کمکیِ `EditionAssetManifest` (§۴٫۲) و `EditionWordMapping` (§۴٫۴) و `AudioAsset` (§۴٫۶) و `WordAudioController` (§۴٫۱۳) به ۱۲ مدلِ اصلی اضافه شده‌اند ولی شمارِ ۱۲ مدلِ اصلی حفظ شده است.
- نوعِ خروجیِ رندر دیگر یک Boolean آزاد (`isRealPrintedPage`) نیست؛ §۴٫۹ پنج نوعِ صریحِ Facsimile / Derived Vector / Reconstructed Layout / Text Flow / `unknown` را تعریف می‌کند و فقط Facsimile دارای منبع و مجوزِ معتبر، «تصویرِ کاملِ صفحهٔ چاپی» نامیده می‌شود. نسلِ رندرر (`RendererGeneration`: ‏`legacy` / ‏`unified`) مفهومی جدا از نوعِ خروجی است — رندررِ `legacy` می‌تواند SVG، بازسازی، خطوط یا متن بدهد و `legacy` هرگز به‌معنای «صفحهٔ واقعیِ چاپی» نیست؛ اگر رندررِ قدیمی منشأ یا نوعِ خروجی را اثبات نکند، نتیجه `unknown` است، نه حدس.

### ۴٫۱ `MushafIdentity` — هویت یکتای هر چاپ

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

**استناد ریپو:** پنج روایت از `SVG_MUSHAF_KEYS` در `quran-svg-page.ts:70-78` (`'hafs/kfqc' | 'warsh/kfqc' | 'qalon/kfqc' | 'douri/kfqc' | 'shubah/kfqc'`)؛ پیش‌فرض `'hafs/kfqc'` در `quran-svg-page.ts:80`. شمار آیات هر روایت در `SVG_MUSHAF_AYAH_COUNTS` در `quran-svg-page.ts:90-96` (حفص ۶۲۳۶، ورش ۶۲۱۴، قالون ۶۲۱۴، دوری ۶۲۱۸، شعبه ۶۲۳۶). قانون «شمارهٔ صفحه همیشه با کلید مصحف سفر می‌کند» از کامنت `quran-svg-page.ts:60-68`.

**ناورداها:**
1. `editionId` یکتاست؛ دو چاپ هرگز یک `editionId` ندارند؛ برچسب نمایشی چاپ فقط از همین هویت می‌آید.
2. `pageNumbering.totalPages === lastPage - firstPage + 1`؛ برای مدنی ۶۰۴ و برای هندوپاک ۶۱۰ است.
3. `riwaya` و `rasm` هرگز از هم جدا حمل نمی‌شوند؛ شمارهٔ صفحهٔ یک روایت هرگز روی روایت دیگر به کار نمی‌رود (ورش ص ۴۲ ≠ حفص ص ۴۲ — `quran-svg-page.ts:60-68`).
4. `wordIdentityScheme.canonical` در همهٔ چاپ‌ها یکی است (`surah:ayah:word` یک‌مبنا)؛ آنچه میان چاپ‌ها فرق می‌کند `mapping` است. اگر روشِ نگاشتِ یک چاپ عوض شد، `editionId` جدید لازم است، نه تغییرِ بی‌صدای طرح؛ `qulId` هرگز هویتِ معنایی تلقی نمی‌شود (رجوع به §۴٫۴).

**مثال:**

```typescript
const madani1421: MushafIdentity = {
  editionId: 'madani-1421',
  riwaya: 'hafs',
  rasm: 'uthmani',
  layoutVersion: 'v2',
  pageNumbering: { totalPages: 604, firstPage: 1, lastPage: 604 },
  pageAssetId: 'qcf-v2',
  wordIdentityScheme: { canonical: 'surah:ayah:word-1-based', mapping: 'v2-tanzil-token-0-based' },
  audioReferenceScheme: 'quran_com_v4',
};
```

### ۴٫۲ `EditionManifest` — رکورد کامل یک چاپ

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
 * دارایی‌های ضروریِ هر نوعِ رندر (تعریفِ کاملِ نوعِ رندر در §۴٫۹).
 * وابستگی‌ها بر اساسِ منشأ واقعیِ دارایی‌ها ثبت شده‌اند، نه فرض:
 * - `facsimile` فونتِ صفحه را لازم ندارد، چون متن داخلِ تصویر است — داراییِ ضروریِ آن تصویرِ صفحه است، نه فونت؛
 * - `derived-vector` فقط دارایی‌هایی را لازم دارد که بردار واقعاً از آن‌ها ساخته شده است؛
 * - `reconstructed-layout` چیدمان و فونتِ واقعیِ مصرف‌شده را لازم دارد؛
 *   گلیف‌های تجوید (`glyphs-tajweed`) فقط وقتی ضروری‌اند که خروجی واقعاً آن‌ها را مصرف کند
 *   (رندرِ رنگِ تجوید) — بازسازیِ بدونِ تجوید آن‌ها را لازم ندارد (رجوع به `REQUIRED_ASSETS_TAJWEED`)؛
 * - `text-flow` فقط متن و مجوزِ همان متن را مصرف می‌کند؛
 * - هیچ نوعی `word-geometry` یا `timing-audio` را لازم ندارد — هندسه و تایمینگ،
 *   قابلیت‌های تعاملی‌اند، نه پیش‌نیازِ رندرِ لایهٔ پایه.
 * هر وابستگی باید مستند و قابلِ ردیابی باشد: دارایی‌ای که خروجی واقعاً مصرف نمی‌کند،
 * در `requiredAssets` آن نوع نمی‌آید — نه کمتر، نه بیشتر.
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
   * این وضعیتِ کلی با مجوزِ یک نوعِ خروجیِ مشخص یکی نیست (رجوع به `renderEligibility`):
   * اگر حتی یک داراییِ ثبت‌شده `'unverified'` باشد، کلِ چاپ `'unverified'` است —
   * حتی وقتی `'text-flow'` (فقط متنِ تنزیل) مجاز باشد.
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
   * وضعیتِ کلیِ چاپ (`licenceStatus`) هرگز به همهٔ نوع‌های رندر تعمیم داده نمی‌شود.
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

**استناد ریپو:** تعداد صفحات ۶۰۴ از `V2MushafIndex.pageCount` (`quran-mushaf-v2.ts:146`، کامنت «604») و ۶۱۰ صفحهٔ هندوپاک از `quran-mushaf-dk-indopak.json` در `pr1-current-state.md` §۶٫۱. چیدمان ۱۵خطی V2 از سربرگ `quran-mushaf-v2.ts:1-13`. هش‌های SHA-256 فایل‌های داده در `pr1-current-state.md` §۶٫۱ ثبت شده‌اند (مثلاً `quran-mushaf-v2.json` به‌اندازهٔ ۱٬۱۲۸٬۲۵۴ بایت). وضعیت‌های مجوز از جدول §۵ گزارش PR-1B می‌آیند (DK ‏OFL 1.1 تأییدشده؛ QCF/QUL ‏«تأییدنشده»؛ مصحف التجويد و هندوپاک قدرة‌الله CC BY-NC-ND ‏«غیرقابل‌استفاده»).

**ناورداها:**
1. `licenceStatus` وضعیتِ کلیِ چاپ است (بدترینِ **همهٔ** دارایی‌های ثبت‌شده) و `renderEligibility` مجوزِ هر نوعِ رندر است (از دقیقاً دارایی‌های همان نوع)؛ `allowedRender` بالاترین نوعِ مجاز از `renderEligibility` مشتق می‌شود. مقدارِ دستی که با دارایی‌ها نخواند، خطای قرارداد است.
2. هر داراییِ ضروریِ یک نوعِ رندر باید `reviewStatus` برابر `verified` یا `conditional` داشته باشد؛ اگر حتی یکی `unverified` یا `unusable` باشد، آن نوعِ رندر مجاز نیست و دادهٔ آن چاپ برای آن نوع وارد محصول نمی‌شود. `reviewStatus` فقط یکی از چهار مقدارِ مجاز است — مقدارِ ناشناخته، null یا غایب، Fail Closed به `'unverified'` می‌رسد. `'conditional'` فقط وقتی پذیرفته می‌شود که `licenceCondition` دقیق و قابل‌اثبات باشد و `evidence` غیر-null باشد؛ عبارتِ مبهم مثل «مجوز هنوز بررسی نشده» یا «LICENSE باندل خوانده نشده» conditional نیست، بلکه `'unverified'` است.
3. ناوردای SHA-256: `hashState: 'verified'` فقط با `sha256` واقعی و معتبر (۶۴ کاراکترِ هگزِ همان فایل)؛ `hashState: 'not-computed'` باید `sha256: null` باشد — هشِ جعلی یا «تأییدشده» ممنوع است؛ `hashState: 'unavailable'` یعنی فایل در دسترس نیست و `sha256` باید `null` باشد. `bundleAllowed` و `cacheAllowed` فقط وقتی `true`‌اند که `hashState === 'verified'` **و** `reviewStatus` برابر `verified` یا `conditional` باشد؛ `remoteAllowed` فقط وقتی `true` است که مجوز صریحاً مصرفِ آنلاین را مجاز دانسته باشد — سکوتِ مجوز، جوازِ remote نیست. در غیر این صورت، مقدار باید `false` + دلیل در `bundleNote` / `cacheNote` / `remoteNote` باشد. `editionLicenceStatus` این سازگاری‌ها را مستقل راستی‌آزمایی می‌کند و به مقدارِ ثبت‌شده اعتماد نمی‌کند. تغییرِ داده بدون تغییرِ `sourceVersion` ممنوع است (همان قانون نسخه‌بندی URL در `quran-mushaf-v2.ts:38-44`).
4. `pageCount` باید با `identity.pageNumbering.totalPages` برابر باشد.
5. `geometrySource` تا وقتی `null` است، هیچ `WordGeometry`ای برای آن چاپ پذیرفته نمی‌شود.
6. ترکیبِ پیشینِ این نمونه (`licenceStatus: 'unverified'` + ‏`allowedRender: 'licensed-rebuild'`) **ممنوع** است: بازسازی تا وقتی مجوزِ چیدمانِ QUL «تأییدنشده» است، مجاز نیست و `allowedRender` فقط `'text-flow'` است.
7. جوازِ حقوقی با جوازِ تحویل جدا است: `RenderEligibility.allowed: true` به‌تنهایی تولیدی نیست؛ تا شیوهٔ واقعیِ تأمین/تحویلِ دارایی (باندل، کش، یا مصرفِ آنلاین) در `delivery` مشخص و مجاز نباشد (`delivery.method !== 'none'`)، خروجی واردِ تولید نمی‌شود. جوازِ حقوقیِ مصرفِ یک دارایی، جوازِ bundle/cache/remote آن نیست.
8. مجموعهٔ چندفایلی: یک چاپ می‌تواند ۶۰۴ فونت یا تصویرِ صفحه داشته باشد، بدونِ اینکه مدل آن را به‌اشتباه رد کند — چند رکورد با یک `kind` مجازند، فقط وقتی `assetId` هر یک یکتا باشد. رکوردِ دارایی می‌تواند در سطحِ باندلِ نسخه‌دار تعریف شود و فایلِ داخلیِ آن در `resourceKey` (مثل `'p001'`) ثبت شود؛ شناسهٔ تکراری یا مبهم همچنان ممنوع است و Fail Closed می‌شود.
9. گلیف‌های تجوید فقط وقتی در `requiredAssets` بازسازی می‌آیند که خروجی واقعاً آن‌ها را مصرف کند؛ بازسازیِ بدونِ تجوید فقط `quran-text` + `page-layout` + `font` لازم دارد و نبودِ `glyphs-tajweed` مجوزِ آن را مسدود نمی‌کند.

**مثال (اصلاح‌شده — `manifest1421` با دارایی‌های جدا):**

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
    // باندلِ ۶۰۴ فونت: یک رکورد برای کلِ باندلِ نسخه‌دار؛ فایلِ داخلیِ هر صفحه با resourceKey (مثل 'p001') جدا ثبت می‌شود، نه با رکوردِ جدا — چند رکورد با یک kind فقط با assetId یکتا مجازند.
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
    { assetId: 'qpc-v2-glyph-script', bundleId: null, resourceKey: null, kind: 'glyphs-tajweed', source: 'QPC V2 glyph script (QUL resource 61)',
      sourceUrl: 'https://qul.tarteel.ai/resources/quran-script/61/licence', sourceVersion: 'unknown',
      sha256: null, hashState: 'not-computed', licence: 'unknown', licenceVersion: null,
      licenceUrl: 'https://qul.tarteel.ai/resources/quran-script/61/licence',
      licenceCondition: null,
      rightsHolder: null, attribution: null, commercialLimits: [],
      bundleAllowed: false, bundleNote: 'licence unverified',
      cacheAllowed: false, cacheNote: 'licence unverified',
      remoteAllowed: false, remoteNote: 'licence unverified',
      reviewStatus: 'unverified', reviewedAt: '2026-11-24',
      evidence: 'QUL copyright page: no copyright information' },
    { assetId: 'madani-1421-page-image', bundleId: null, resourceKey: null, kind: 'page-image', source: 'none',
      sourceUrl: null, sourceVersion: '', sha256: null, hashState: 'unavailable', licence: 'unknown',
      licenceVersion: null, licenceUrl: null, licenceCondition: null,
      rightsHolder: null, attribution: null,
      commercialLimits: [], bundleAllowed: false, bundleNote: 'no licensed framed image source exists',
      cacheAllowed: false, cacheNote: 'no licensed framed image source exists',
      remoteAllowed: false, remoteNote: 'no licensed framed image source exists',
      reviewStatus: 'unverified', reviewedAt: '2026-11-24', evidence: null },
    { assetId: 'madani-1421-word-geometry', bundleId: null, resourceKey: null, kind: 'word-geometry', source: 'none',
      sourceUrl: null, sourceVersion: '', sha256: null, hashState: 'unavailable', licence: 'unknown',
      licenceVersion: null, licenceUrl: null, licenceCondition: null,
      rightsHolder: null, attribution: null,
      commercialLimits: [], bundleAllowed: false, bundleNote: 'no word-box dataset exists for 1421',
      cacheAllowed: false, cacheNote: 'no word-box dataset exists for 1421',
      remoteAllowed: false, remoteNote: 'no word-box dataset exists for 1421',
      reviewStatus: 'unverified', reviewedAt: '2026-11-24', evidence: null },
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
  // بازسازی نیازمند page-layout + font است → مجاز نیست (گلیف‌های تجوید فقط وقتی ضروری‌اند که بازسازی واقعاً آن‌ها را مصرف کند)؛
  // facsimile و derived-vector هم داراییِ ضروری‌شان (page-image / page-vector) را در Manifest ندارند → مجاز نیستند.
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

### ۴٫۳ `PageLayout` — چیدمان یک صفحه در یک چاپ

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
   * جایگاهِ معناییِ بسمله در §۴٫۴ ثبت شده است؛ اگر چیدمانِ یک چاپ رفتارِ بصریِ متفاوتی داشت،
   * همان تفاوت در `PageLayout` همان چاپ ثبت می‌شود، نه در قانونِ کلی.
   */
  basmala: { kind: 'separate-line' | 'ayah-1-prefix' | 'absent' };
  /** آیا خط اول صفحه سربرگ سوره است (نام سوره + شماره). */
  hasSurahHeader: boolean;
}
```

**استناد ریپو:** شکل خطوط عیناً از `V2Line` در `quran-mushaf-v2.ts:73-89` می‌آید (`t: 'h' | 'b' | 'x'`، `f/l/c/seg/lead`) و شکل خط رندرشده از `V2RenderLine` در `quran-mushaf-v2.ts:444-458` (`header | basmala | text` با `centered/leadAyah/leadSurah/words`). `V2Page` در `quran-mushaf-v2.ts:91-97` (`n/juz/hizb/lines`) با قانون «جزء/حزب صفحه = جزء/حزب آخرین آیه». `v2PageAyahs` در `quran-mushaf-v2.ts:400-414` فهرست `"surah:ayah"`های یکتا به ترتیب است. خط بسمله بدون سگمنت چیدمان است (`quran-mushaf-v2.ts:24-27`). مرزهای جزء/حزب مستقل از چیدمان‌اند و ۳۰ جزء و ۱۲۰ حزب (مقیاس نیم‌حزب) در سربرگ `quran-mushaf-v2-boundaries.ts:1-20` ثبت شده‌اند. نمونهٔ واقعی ص ۱ در `p1.json`: `{"n":1,"juz":1,"hizb":1,"lines":[{"t":"h","s":1,"x":"سورة الفاتحة"},{"t":"x","f":1,"l":5,"seg":[{"s":1,"a":1,"w":0,"n":4,"q":1,"e":1}],"c":1}, …]}` — هفت خط متنی، همه وسط‌چین (`c:1`).

**ناورداها:**
1. `lines` فقط «ترتیب و مرز» می‌دهد، نه پیکسل؛ هیچ مختصاتی در `PageLayout` نیست.
2. هر کلمهٔ آیتم‌های `items` باید دقیقاً یک‌بار در صفحه بیاید و ترتیب آن با ترتیب چاپ یکی باشد؛ عناصرِ غیرکلمه در همان آرایه و با `positionInLine` خودشان می‌آیند، پس ترتیبِ مخلوطِ «کلمه + نشان» در یک خط بدونِ ازدست‌رفتن بازسازی می‌شود. **منبعِ واحدِ ترتیب:** `positionInLine` هر آیتم — چه کلمه (`items[i].positionInLine`) و چه عنصر (`items[i].element.positionInLine`) — باید دقیقاً برابرِ ایندکسِ آن آیتم در آرایهٔ `items` باشد؛ هر ناهماهنگیِ `positionInLine` با ترتیبِ آرایه، خطای قرارداد است. پوشش سگمنت‌ها باید دقیق باشد، وگرنه expansion ناموفق است (`ok:false` در `V2Expansion`، `quran-mushaf-v2.ts:460-468` — fail-closed، هرگز صفحهٔ اشتباه نمایش داده نمی‌شود).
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
      // نگاشت به توکنِ تنزیل و شناسهٔ QUL در EditionWordMapping است (§۴٫۴)، نه در هویتِ معنایی؛
      // نگاشتِ نشانِ پایانِ آیه در EditionElementMapping است (§۴٫۳)، نه در نگاشتِ کلمه.
    // … پنج خط متنی دیگر تا پایان آیهٔ ۷
  ],
  juz: 1, hizb: 1,
  ayahRefs: ['1:1', '1:2', '1:3', '1:4', '1:5', '1:6', '1:7'],
  startsSurah: true, endsSurah: true,
  basmala: { kind: 'ayah-1-prefix' }, // در فاتحه بسمله خودِ آیهٔ ۱ است (جایگاهِ معنایی) و در خطِ متنِ آیهٔ ۱ می‌آید (جایگاهِ بصری) — نه خطِ جدا
  hasSurahHeader: true,
};
```

### ۴٫۴ `WordIdentity` — هویت معنایی کلمه، مستقل از چاپ و مستقل از Provider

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

**استناد ریپو:** معنای `word` یک‌مبنا در میان کلمات واقعی از `quran-mushaf-v4.ts:14-31` و `v4RealWordNumbers` در `quran-mushaf-v4.ts:82-101` می‌آید (نشانه‌های وقف و علامت سجده کلمه نیستند؛ پیشوند بسملهٔ آیهٔ ۱ در V4 نیست؛ استثنا: فاتحه ۱:۱ که بسمله خودِ آیه است، کلیدهای `1:1:1–4` + نشانهٔ `1:1:5`). کلید V2 (`surah:ayah:tanzil-token-index` صفرمبنا) از `quran-mushaf-v2.ts:120` و فیلدهای `V2Word` در `quran-mushaf-v2.ts:418-443` (`key/surah/ayah/index/qulId/text/pauseAfter/rubBefore/sajdaAfter/endsAyah`) می‌آید. عددِ ۸۳٬۶۶۸ شمارِ کلِ توکن‌های چیدمانِ QUL است شاملِ ۶٬۲۳۶ نشانِ پایانِ آیه (`generate-quran-mushaf-v2.py:39`؛ ‏`TOTAL_QUL_WORDS = 83668`)؛ کلماتِ معنایی ۷۷٬۴۳۲ (corpus ‏`quran-svg-elements`، سند PR-1) در برابر ۷۷٬۴۳۳ اسلاتِ V2 در خودِ ریپو (`quran-mushaf-v4.ts:15`، ‏`hifz-page-render.ts:244`) است — اختلافِ یک‌واحدی حل‌نشده و در §۱۰٫۳ ثبت شده است.

**تصمیم‌های صریحِ ثبت‌شده:**
- **بسملهٔ مستقل:** بسملهٔ خطِ جدا (سوره‌های ۲ تا ۱۱۴) هویتِ کلمه ندارد؛ در `PageLayout` از نوعِ `basmala` است (عنصرِ بصریِ `basmala-line` در §۴٫۳) و **هیچ `EditionWordMapping`ای برای آن ساخته نمی‌شود** — بسملهٔ پیشوند هویتِ معنایی ندارد، پس نگاشتِ کلمه هم ندارد؛ اگر توکنِ متناظر در دادهٔ منبع بود، نگاشتِ آن فقط در `EditionElementMapping` (§۴٫۳) ثبت می‌شود.
- **بسملهٔ واقع در آیهٔ ۱ فاتحه:** بسمله خودِ آیهٔ ۱ است؛ کلماتِ آن `1:1:1` تا `1:1:4`‌اند و نشانهٔ پایانِ آیه `1:1:5` است (کلمه نیست — عنصرِ `ayah-end-marker` با `elementId: '1:1:end'`).
- **سورهٔ ۹ بدون بسمله:** هیچ بسمله‌ای ندارد؛ `PageLayout.basmala.kind === 'absent'` و هیچ نگاشتی ساخته نمی‌شود.
- **نشانهٔ پایانِ آیه:** کلمه نیست؛ در دادهٔ V2 یک توکنِ چیدمان با `qulId` جدا دارد (مثل `1:1:5`) و نگاشتِ آن **فقط در `EditionElementMapping`** با `kind: 'ayah-end-marker'` ثبت می‌شود — هرگز در `EditionWordMapping` و هرگز به‌عنوان کلمهٔ جعلی با `WordIdentity`.
- **کلماتِ ادغام‌شده:** استثنای ۳۷:۱۳۰ یک موردِ نگاشتِ چاپی است، نه تغییرِ هویتِ معنایی: دو توکنِ تنزیل (ایندکس‌های ۲ و ۳، صفرمبنا — `MERGED_SECOND_WORD = '37:130:3'` در `quran-mushaf-v2.ts:113` توکنِ دوم است) یک `qulId` مشترک دارند (QUL id ‏۶۱۹۵۸)؛ در V4 هر دو اسلاتِ `37:130:2` و `37:130:3` در `V4_MERGED_PAIR_SLOT_KEYS`‌اند (`quran-mushaf-v4.ts:107-109`) و ورودیِ V4 ‏`37:130:3` رشتهٔ دوکاراکتریِ هر دو نیمه را دارد و کلیدِ `37:130:4` نشانِ پایانِ آیه است (`quran-mushaf-v4.ts:100-102`). پس نگاشتِ ۳۷:۱۳۰ یک رکورد با `mappingStatus: 'merged'` است که **هر دو توکن** را در `sourceTokens` دارد (ایندکسِ ۲ و ایندکسِ ۳، هر دو با `qulId: 61958`) — نه اینکه فقط یکی در تک‌فیلد بیاید و دیگری بی‌صدا گم شود. کلیدِ معناییِ کلمهٔ ادغام‌شده، اسلاتِ حاملِ رشتهٔ کامل (`37:130:3`) است؛ تستِ ۲٫۳ (§۸٫۳) باید همین را با مدرکِ کد تأیید کند.
- **تفاوت token و word:** ‏`sourceTokens[].sourceTokenIndex` صفرمبناست و پیشوندِ بسمله و نشانه‌های وقف را می‌شمرد؛ `word` یک‌مبناست و فقط کلماتِ واقعی را می‌شمرد. هیچ‌یک از دیگری ساخته نمی‌شود؛ نگاشت فقط از راه `EditionWordMapping` انجام می‌شود.
- **اختلافِ ترتیب یا شمارش بین چاپ‌ها:** ترتیبِ `(surah, ayah, word)` در V4 و V2 در هر ۶۰۴ صفحه یکسان است (مقایسهٔ کاملِ §۶٫۳)؛ ولی شمارشِ توکنِ چیدمان با شمارشِ کلمهٔ معنایی فرق می‌کند (۸۳٬۶۶۸ در برابر ۷۷٬۴۳۲/۷۷٬۴۳۳) و هر چاپ نگاشتِ خودش را دارد.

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

### ۴٫۵ `WordGeometry` — مختصات کلمه در یک چاپ (دادهٔ مفقود امروز)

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

**استناد ریپو:** هیچ‌یک از این فیلدها در ریپو نیست — تنها منبع جعبهٔ کلمهٔ واقعی (`quran-svg-elements`) فقط چاپ V4 ‏۱۴۴۱ حفص است و مستنداتش می‌گوید جعبه‌ها «به چاپ دیگر قابل انتقال نیستند» (PR-1B §۵)؛ جعبه‌ها در viewBox ‏`0 0 345 550` با `box: [x0, y0, x1, y1]` (دو رقم اعشار)‌اند. واحد درصدی و جعبهٔ چندپاره از الگوی نمونهٔ `sample/index.html` (جعبه‌های `position:absolute` درصدی + هایلایت طلایی `rgba(214,173,100,.35)`) می‌آید. فیلد `line` از شمارهٔ خط در `V2Line` (`quran-mushaf-v2.ts:73-89`) الهام گرفته شده، ولی مختصات در آن نیست.

**ناورداها:**
1. هر `WordGeometry` بدون `identity.editionId` بی‌معناست؛ جعبهٔ یک چاپ هرگز روی چاپ دیگر استفاده نمی‌شود — حتی اگر دو چاپ صفحهٔ ۱ یکسان باشند (`quran-mushaf-v4-pages/p1.json` بایت‌به‌بایت با V2 یکی است، ولی این مجوز انتقال جعبه نیست).
2. `fragments` دست‌کم یک عضو دارد؛ هر پاره در همان صفحه است و `w > 0` و `h > 0`؛ پاره‌های یک کلمه هم‌پوشانی ندارند. اگر کلمه در دو خط شکسته شده باشد، هر قسمت پارهٔ جدا با `line` خودش دارد و اجتماعِ پاره‌ها = محدودهٔ کلمه.
3. مختصات فقط در دستگاهِ اعلام‌شده (`coordinateSystem`) معنا دارند؛ تبدیلِ دستگاه فقط از راه `transform` صریح انجام می‌شود. مختصاتِ percent در بازهٔ [۰، ۱۰۰] و normalized در بازهٔ [۰، ۱]‌اند؛ جعبه‌ها نباید از قاب صفحه بیرون بزنند. **واحدِ viewBox با پیکسلِ CSS یکی نیست:** وقتی `coordinateSystem === 'svg-viewbox'` است، `basis.unit` باید `'viewbox-unit'` باشد و `viewBox` با `minX/minY/width/height` واقعی ثبت شود؛ تبدیل به CSS px فقط وقتی معتبر است که `display` (ابعادِ واقعیِ viewport + `preserveAspectRatio` + آفستِ letterboxing) معلوم باشد و `transform` از همان‌ها محاسبه شده باشد — فرضِ «۱ واحدِ viewBox = ۱ پیکسلِ CSS» یا `scaleX = scaleY = 1` بدونِ مدرک، ممنوع است.
4. چندضلعیِ آیه در SVG هندسهٔ کلمه نیست؛ جایی که جعبهٔ کلمه نیست، hit-test سطحِ کلمه `null` برمی‌گرداند (سقوط به سطحِ آیه فقط با برچسبِ «سطحِ کلمه ندارد»).
5. جعبهٔ دستی نمونه (۱۳ جعبهٔ تقریبی ص ۵۷۴) فقط نمونه است، نه دادهٔ محصول؛ `source: 'manual-sample'` هرگز وارد محصول نمی‌شود.
6. **«نامشخص»:** مبنای تبدیل دقیق (ابعاد مرجع اسکن/بردار هر چاپ) تا وقتی منبع تصویر مشخص نشود «نامشخص» است؛ اگر مختصاتِ واقعی در مخزن نیست، هندسه با `WordGeometryResult` از نوعِ `{ state: 'missing', reason }` نشان داده می‌شود، نه با `verificationStatus: 'missing'` و نه با حدس.
7. `pageAssetId` باید شناسهٔ داراییِ ثبت‌شده در `EditionAssetManifest` باشد؛ فایلِ صفحه درونِ داراییِ چندفایلی با `resourceKey` (مثل `'p001'`) جدا می‌شود — یک فایلِ صفحه هرگز دو `assetId` متفاوت ندارد.

**مثال (ص ۵۷۴، نمونهٔ دستی — فقط برای نشان‌دادن شکل، نه دادهٔ محصول؛ مقادیر illustrative):**

```typescript
const g574: WordGeometry = {
  identity: madani1421,
  page: 574,
  word: { surah: 73, ayah: 1, word: 1, key: '73:1:1' },
  fragments: [{ fragmentIndex: 0, line: 3, box: { x: 62.5, y: 18.2, w: 9.4, h: 3.1 } }],
  coordinateSystem: 'percent',
  viewBox: null,
  display: null,
  basis: { width: 1200, height: 1700, unit: 'percent', orientation: 'portrait' },
  transform: { from: 'percent', to: 'px', scaleX: 12, scaleY: 17, offsetX: 0, offsetY: 0 },
  source: 'manual-sample',
  geometryVersion: 'sample-0',
  verificationStatus: 'unverified',
  pageAssetId: 'madani-1421-page-image',
  resourceKey: 'p574',
};
```

### ۴٫۶ `WordTiming` و `AudioAsset` — تایمینگ کلمه، مستقل به‌ازای هر قاری و فایل صوتی

```typescript
/** نوعِ تایمینگ — در قرارداد استفاده می‌شود، نه فقط تعریف. `'none'` ندارد: نبودِ تایمینگ با `WordTimingResult` نشان داده می‌شود، نه با بازهٔ جعلی. */
export type TimingKind = 'real' | 'estimated';

/** نوعِ منبعِ تایمینگ — ساختارِ کنترل‌شده، نه رشتهٔ آزاد. */
export type TimingSourceKind =
  | 'quran_com_v4'      // سگمنتِ واقعی از Quran.com v4
  | 'interpolated'      // درون‌یابی از سگمنتِ آیه
  | 'manual';           // اندازه‌گیریِ دستیِ ثبت‌شده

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
  /** وضعیتِ صریحِ هش — همان سه حالتِ §۴٫۲: `'verified'` / `'not-computed'` / `'unavailable'`. */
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

**استناد ریپو (در بازبینیِ ۲۰۲۶-۱۱-۲۸ روی remote main ‏`6a2edbd2` راستی‌آزمایی شد):** شکل سگمنت عیناً از `RecitationWordTiming` در `quran-recitation-timing.ts:23-31` می‌آید (`word: number` یک‌مبنا، `startMs/endMs` نسبی به آیه) و سطح آیه از `RecitationAyahTiming` در `quran-recitation-timing.ts:32-41` (`ayah/fromMs/toMs/durationMs/words`) و سطح سوره از `RecitationTiming` در `quran-recitation-timing.ts:42-50` (`reciter/surah/audioUrl/source/ayahs`). نوع منشأ از `TimingSource = 'segments' | 'interpolated'` در `quran-recitation-timing.ts:51` می‌آید. قانون «کلمهٔ جاری = سگمنتی که `[startMs, endMs)` شامل `t` است؛ پیش از اول و پس از آخر، هیچ کلمه‌ای هایلایت نمی‌شود» از `wordIndexAtTimeMs` در `quran-recitation-timing.ts:137-145` می‌آید. تخمین با تقسیم مدت آیه به نسبت طول کلمات از `interpolateWordTimings` در `quran-recitation-timing.ts:116-135` می‌آید. اندپوینت از `fetchRecitationTiming` در `quran-recitation-timing.ts:57-114`: `GET /api/v1/quran/recitation/timing?reciter=&surah=` با مقدار پیش‌فرض `source: 'quran_com_v4'`. **مبدأ زمانیِ دقیق:** در `quran-recitation-timing.ts`، ‏`from_ms`/`to_ms` به `fromMs`/`toMs` در :۷۹-۸۱ و `ayahs.push({ ayah, fromMs, toMs, durationMs: toMs - fromMs, words })` در :۹۶ — یعنی **آفستِ آیه در فایلِ سوره مطلق است** و **سگمنتِ کلمه نسبت به شروعِ آیه** (`start_ms`/`end_ms` در :۸۷-۹۴)؛ در `quran-listen.ts` (۸۸۰ خط)، ‏`wordIndexAtTimeMs(entry.words, tMs - entry.fromMs)` در :۳۹۱ و :۴۰۵ همین را ثابت می‌کند؛ `playAyah` در رابط :۹۷ و پیاده‌سازی :۶۸۵. **تصحیح:** تابعِ `wordSegmentMs` در HEAD وجود ندارد (grep سراسری صفر نتیجه) و `playFrom` هم در `quran-listen.ts` نیست — `playFrom` کال‌بکِ کامپوننتِ کودکان است. **مهم:** ۵ قاریِ فرانت‌ند (`alafasy`, `husary`, `minshawi_mujawwad`, `minshawi`, `husary_muallim`) سگمنتِ واقعی دارند؛ بقیهٔ ۱۲ قاریِ بک‌اند فقط تایمینگِ سطحِ آیه دارند (`recitation_timing.py:65-77`).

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

مرجعِ شناسه‌های Quran.com ‏v4: ‏`RECITERS` در `recitation_timing.py:65-77`. نکته: داک‌استرینگِ روتر (`router.py:173`) هنوز فقط ۳ قاری را نام می‌برد — کهنه است و با کد نمی‌خواند. شناسهٔ edition فرانت‌ند فقط برای ساخت URL صوت استفاده می‌شود و هرگز جای شناسهٔ داخلی را در قرارداد نمی‌گیرد.

**ناورداها:**
1. مبدأ زمانی هرگز مبهم نیست: `wordRange` نسبت به شروعِ آیه است و `ayahRange` نسبت به شروعِ فایل؛ زمانِ مطلقِ کلمه در فایل = `ayahRange.fromMs + wordRange.startMs`. اگر `scope === 'ayah'` باشد، `ayahRange.fromMs` باید ۰ باشد. `wordRange.endMs > wordRange.startMs` همیشه؛ سگمنت‌های یک آیه هم‌پوشانی ندارند و به ترتیب زمان مرتب‌اند.
2. `audioAsset` همان فایلِ صوتی‌ای است که سگمنت‌ها از آن گرفته شده‌اند؛ صوت و تایمینگ هرگز از هم جدا نمی‌شوند (قانون `quran-recitation-timing.ts:1-20`). **تطبیقِ تایمینگ با فایل:** تایمینگ فقط وقتی برای پخشِ کلمه روی یک `AudioAsset` استفاده می‌شود که `alignment.kind` برابر `'same-file'` یا `'verified-alignment'` باشد (با مدرک در `alignment.evidence`)؛ در حالت `'unverified'`، کنترل‌کنندهٔ پخش Fail Closed می‌شود و دلیل گزارش می‌شود. انتقالِ تایمینگِ Quran.com به فایلِ CDN دیگر بدونِ Alignmentِ راستی‌آزمایی‌شده ممنوع است؛ یکی‌بودنِ قاری و سوره به‌تنهایی تطبیق نیست. تطبیقِ دقیق با `timingRefId` سنجیده می‌شود: `timingRefId` باید رکوردِ تایمینگی را نشان دهد که دقیقاً به همان فایلِ `audioAsset.audioAssetId` تعلق دارد؛ اگر دو شناسه به دو فایلِ متفاوت برسند، `alignment` نمی‌تواند `'same-file'` باشد.
3. `timingKind === 'real'` فقط وقتی `timingSource === 'quran_com_v4'` (یا منبعِ اندازه‌گیری‌شدهٔ ثبت‌شده) باشد؛ `timingKind === 'estimated'` فقط وقتی `timingSource === 'interpolated'` باشد و UI موظف به نمایشِ برچسبِ «تقریبی» است — فیلدِ موازیِ `estimated: boolean` در نسخهٔ پیشین حذف شد، چون `timingKind` همان معنا را می‌دهد. **نبودِ تایمینگ** با `WordTimingResult` از نوعِ `{ state: 'absent', ... }` نشان داده می‌شود — `WordTiming` هیچ‌وقت `timingKind: 'none'` با بازهٔ جعلی ندارد؛ اگر تایمینگی نیست، هیچ `startMs`/`endMs`ای ساخته نمی‌شود.
4. `word` یک‌مبنا در میان کلمات واقعی است، نه ایندکس توکن تنزیل؛ نگاشت به `WordIdentity.word` مستقیم است.
5. **«نامشخص»:** پوشش سگمنت واقعی برای هر قاریِ پیش‌فرض اندازه‌گیری نشده است (PR-1B §۸٫۵)؛ پس `confidence` برای سگمنت‌های واقعی تا وقتی اندازه‌گیری نشود `null` می‌ماند و نباید عدد ساختگی بگیرد.
6. **سیاستِ پخشِ کلمه (در کلِ سند یکسان و الزامی):** تایمینگِ واقعی و معتبر → پخشِ دقیقِ همان کلمه ممکن است؛ نبودِ تایمینگِ واقعی → پخشِ دقیقِ کلمه **غیرفعال** است و دلیل گزارش می‌شود؛ پخشِ کلِ آیه به‌جای کلمه **ممنوع** است مگر آنکه کاربر صریحاً گزینهٔ «پخشِ آیه» را انتخاب کند؛ تایمینگِ تخمینی هرگز به‌عنوان پخشِ دقیقِ کلمه معرفی نمی‌شود؛ اگر در آینده حالتِ تقریبی عرضه شود، باید انتخابِ مستقل و آگاهانهٔ کاربر با نشانِ واضحِ «تقریبی» باشد. پیش‌فرضِ محافظه‌کارانهٔ این طراحی تا تصمیمِ مالک: «بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست».

**مثال (اصلاح‌شده — `confidence` دیگر عددِ بدونِ مدرک ندارد؛ تطبیقِ تایمینگ با فایل صریح است):**

```typescript
const t: WordTiming = {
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

**توجهِ مثال:** اعدادِ میلی‌ثانیهٔ بالا illustrative هستند (شکلِ بازه‌ها را نشان می‌دهند، نه اندازه‌گیریِ واقعیِ فاتحه ۱:۱). نکتهٔ اصلیِ مثال، ناسازگاریِ منشأ است: `audioAsset.source` برابر `cdn.islamic.network` است در حالی که `timingSource` برابر `quran_com_v4` است — دو منشأ با قاری و سورهٔ یکسان، به‌معنای یک فایل و مرزهای یکسان نیستند. تا وقتی `alignment` به `'same-file'` یا `'verified-alignment'` نرسد، `WordAudioController` برای این کلمه `{ ok: false, reason: { code: 'alignment-unverified', ... } }` برمی‌گرداند و هرگز تایمینگ را روی این فایل پخش نمی‌کند. مجوزِ خودِ فایلِ صوتی هم جدا ثبت می‌شود (`licenceStatus: 'unverified'`) و پخش تا آمدنِ مدرکِ آن هم مسدود می‌ماند.

### ۴٫۷ `MushafDataProvider` — تأمین داده با منشأ روشن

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
  /** وضعیتِ صریحِ هش — همان سه حالتِ §۴٫۲: `'verified'` / `'not-computed'` / `'unavailable'`. */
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
  /** دارایی لایهٔ پایه (تصویر/بردار/فونت) برای یک صفحه + منشأِ همان داده — نوعِ دارایی با نوعِ رندرِ §۴٫۹ هم‌خوان است (raster → facsimile؛ svg → derived-vector). */
  getPageAsset(page: number): Promise<ProviderResult<{ kind: 'raster' | 'svg' | 'font'; url: string; sha256: string | null; hashState: 'verified' | 'not-computed' | 'unavailable' }>>;
  /** تایمینگ یک سوره برای یک قاری (روی fetchRecitationTiming سوار می‌شود) + منشأِ همان داده؛ `reciter` شناسهٔ داخلیِ قاری است (جدولِ §۴٫۶)، نه شناسهٔ Provider. کلمهٔ بدونِ تایمینگ در نتیجه با `{ state: 'absent', ... }` می‌آید، نه با بازهٔ جعلی. */
  getTiming(reciter: string, surah: number): Promise<ProviderResult<WordTimingResult[]>>;
  /** پاک‌کردن کش یک صفحه / همهٔ کش (پس از تغییر نسخهٔ داده). */
  invalidate(page?: number): void;
  /** آیا دادهٔ این چاپ آفلاین در دسترس است (بستهٔ هر سوره / کل قرآن). */
  isOfflineAvailable(): boolean;
}
```

**استناد ریپو:** قرارداد «fetch کن، در شکست `null` برگردان، هرگز صفحهٔ خالی یا صفحهٔ اشتباه نشان نده» از لودرهای `loadV2PageGlyphs` / `loadV2Page` در `quran-mushaf-v2.ts:192-260` و `loadV4PageGlyphs` در `quran-mushaf-v4.ts:120` می‌آید (promise-cached، fallback به فایل کامل، بعد fallback به خطوط قدیمی). کش با سقف خانواده و تخلیهٔ قدیمی‌ترین از `quran-mushaf-font.ts:191` (`MAX_LOADED_FAMILIES = 12`) و `ensureMushafFontFor` در `quran-mushaf-font.ts:252` می‌آید. آفلاین (بستهٔ هر سوره + کل قرآن با یک قاری) از §۶٫۲ PR-1B می‌آید؛ در کد امروز آفلاینِ مصحف پیاده نشده است.

**ناورداها:**
1. هر متد در شکست `ProviderResult` با `ok: false` + `errorKind` + `diagnostic` برمی‌گرداند و `throw` نمی‌کند؛ شکستِ fetch هرگز به رندرِ چاپ دیگر منجر نمی‌شود. `null` بی‌صدا به‌عنوانِ خروجی ممنوع است — شکست همیشه دلیل دارد.
2. داده‌ای که رکوردِ داراییِ مربوط به آن در `EditionAssetManifest` وضعیت `unverified` یا `unusable` دارد، از provider بیرون نمی‌آید — حتی اگر فایلش در دسترس باشد؛ نتیجه `ok: false` با `errorKind: 'licence'` است.
3. `provenance` و `assetProvenances` همیشه همراهِ همان داده حمل می‌شوند (اتمی در `ProviderResult`)؛ دادهٔ بدون منشأ قابل کش‌شدن نیست و منشأ را نمی‌توان بعداً با فراخوانیِ مستقل حدس زد. `SourceDiagnostics` (§۴٫۱۱) منشأ را از همین پاکت می‌گیرد، نه از جای دیگر.
4. تغییر `dataVersion` باید `invalidate()` را صدا بزند (همان قانون نسخه‌بندی URL در `quran-mushaf-v2.ts:39-42`).
5. دسترسی ایران به `raw.githubusercontent.com` هنوز «تأییدنشده» است (`quran-svg-page.ts:30-36`)؛ provider نباید پیش از تست به آن اتکا کند و باید مسیر همان‌مبدأ (`/api/quran-svg`) را اول امتحان کند.

**مثال (اصلاح‌شده — provider چیدمانِ ۱۴۲۱ را به‌خاطرِ مجوزِ `unverified` بیرون نمی‌دهد):**

```typescript
const provider: MushafDataProvider = /* پیاده‌سازی روی loadV2Page + loadV2PageGlyphs */;
const res = await provider.getPageLayout(1);
// چیدمانِ QUL ‏'unverified' است → provider داده را بیرون نمی‌دهد:
// { ok: false, error: 'licence unverified for asset qul-qpc-v2-layout',
//   errorKind: 'licence',
//   diagnostic: 'EditionAssetManifest: qul-qpc-v2-layout reviewStatus=unverified (QUL copyright page: no copyright information)' }
// در حالتِ موفق (داراییِ دارای مجوز)، شکلِ خروجی این است:
// { ok: true, data: PageLayout, provenance: DataProvenance, assetProvenances: [DataProvenance, ...] }
// و `SourceDiagnostics` منشأ را از همین `res.provenance` / `res.assetProvenances` می‌گیرد.
```

### ۴٫۸ `PageDataAdapter` — تبدیل دادهٔ هر منشأ به مدل مشترک موتور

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

**استناد ریپو:** قرارداد تبدیلِ سخت‌گیرانه از `V2Expansion` در `quran-mushaf-v2.ts:460-468` می‌آید: پوشش دقیق هر آیه بررسی می‌شود و هر عدم‌تطابق `ok:false` + `problems` برمی‌گرداند، نه صفحهٔ اشتباه (جمع‌آوریِ problems در :۵۰۲-۵۳۵). گلیف‌مود all-or-nothing برای هر صفحه از همان تابع می‌آید (نقشهٔ گلیف باید همهٔ QUL idهای صفحه را داشته باشد، وگرنه کل صفحه به متن تنزیل می‌افتد). نگاشت کلیدها از `v2WordKey` (`quran-mushaf-v2.ts:120`) و `v4WordKey` / `v4RealWordNumbers` (`quran-mushaf-v4.ts:69` و `82-101`) می‌آید.

**توجهِ Provider:** آداپتور فقط تبدیلِ خام می‌کند (`toWordTiming` → ‏`WordTiming[]` برای کلماتی که تایمینگ دارند)؛ Provider است که نتیجه را در `ProviderResult<WordTimingResult[]>` می‌پیچد و منشأِ همان داده را همراهش می‌دهد. کلمه‌ای که تایمینگ ندارد، در خروجیِ Provider با `{ state: 'absent', reason, blockReason }` می‌آید، نه با بازهٔ جعلی و نه با حذفِ بی‌صدا — حذفِ بی‌صدا، پوششِ ناقص را پنهان می‌کند.

**قرارداد نگاشت به‌ازای هر نوع منشأ:**

| منشأ | به `PageLayout` | به `WordGeometry` | به `WordTiming` |
|---|---|---|---|
| `qpc-v2-layout` | مستقیم از `V2Page` + `V2Segment` (`quran-mushaf-v2.ts:58-97`) | `[]` — چیدمان مختصات ندارد | `[]` |
| `qpc-v4-layout` | مستقیم از `V2Page` با همان شکل (`quran-mushaf-v4.ts:260-300`) | `[]` | `[]` |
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
const adapter: PageDataAdapter = /* آداپتور qpc-v2-layout */;
const raw = await loadV2Page(1);               // V2Page | null
const layout = raw ? adapter.toPageLayout(raw, madani1421) : null;
if (layout === null) {
  console.warn(adapter.problems()); // مثل ['1:1: layout covers 3 words, tokens have 4']
}
```

### ۴٫۹ `PageRenderer` — رندر لایهٔ پایه (چهار نوعِ صریحِ خروجی، بدون Boolean آزاد)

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

**استناد ریپو:** چهار رندرر امروز از توزیع‌کنندهٔ `QuranMushafPage` در `pr1-current-state.md` §۱٫۱ می‌آیند: `pageRenderer = 'standard' | 'digital-khatt' | 'qpc-v4' | 'digital-khatt-indopak'` با تقدم SVG → V2 → خطوط QPC1 → متن تنزیل، و قانون «برای کلید غیرحفص فقط SVG همان مصحف، و در شکست فقط یادداشت — هیچ متن حفصی جایگزین نمی‌شود». خانواده‌های فونت از `quran-mushaf-font.ts` می‌آیند (`qcfV2Provider` در :۹۸، خانوادهٔ `DigitalKhatt V2` در :۱۴۴، binding ماژول در :۱۷۲، سقف کش ۱۲ خانواده در :۱۹۱).

**قوانین رندر (در نوع کدگذاری شده):**
1. فقط **Facsimile** دارای منبع و مجوزِ معتبر، «تصویرِ کاملِ صفحهٔ چاپی» نامیده می‌شود (`uiLabel: 'صفحهٔ واقعیِ چاپی'` فقط وقتی `renderKind === 'facsimile'` و `trace.licenceStatus` برابر `'verified'` یا `'conditional'` باشد). هیچ نوعِ دیگری این برچسب را نمی‌گیرد.
2. **Derived Vector** اثرِ برداریِ مشتق‌شده از چاپ است ولی هرگز «تصویرِ کاملِ قاب‌دار» نامیده نمی‌شود؛ محدودیت‌ها (قاب/سربرگ/شمارهٔ چاپیِ حذف‌شده) در `trace.visualLimits` ثبت می‌شوند. نمونه: بردارِ `quran-svg-elements` برای V4 ‏۱۴۴۱ قاب ندارد (PR-1B §۵) → `derived-vector` است، نه `facsimile`.
3. **Reconstructed Layout** بازسازی است، حتی اگر بصری بسیار نزدیک به چاپ باشد؛ `uiLabel` آن همیشه `'بازسازی‌شده'` است.
4. اگر تصویرِ چاپ در دسترس نباشد، رندرر به `reconstructed-layout` سقوط می‌کند — فقط وقتی دارایی‌های ضروریِ آن (`REQUIRED_ASSETS` در §۴٫۲) ‏`verified` یا `conditional` باشند — و `fellBack: true` + `fallbackReason` را برمی‌گرداند؛ UI باید این سقوط را صادقانه نشان دهد («بازسازی‌شده، نه تصویر چاپی»).
5. رندرر هرگز متن را با دادهٔ چاپ دیگر نمی‌سازد؛ `renderedIdentity` همیشه چاپی است که واقعاً رندر شد — و برای Text Flow عمومیِ بدونِ چاپِ چاپی، `null` است، نه هویتِ درخواستی. نامِ چاپ در UI هرگز از `requestedIdentity` به‌عنوانِ هویتِ خروجی ساخته نمی‌شود؛ برچسبِ Text Flow همیشه `'متن'` است.
6. رندررهای legacy هرگز حذف نمی‌شوند؛ flag جدید پیش‌فرض `legacy` است (PR-1B §۶٫۴). `legacy` نسلِ رندرر است، نه نوعِ خروجی: رندررِ legacy می‌تواند `text-flow` یا `reconstructed-layout` یا `derived-vector` بدهد؛ اگر نوعِ خروجیِ رندررِ قدیمی اثبات نشد، نتیجه `unknown` است، نه `facsimile`.
7. خروجیِ رندرر یکپارچه است (`RenderOutput`): `RenderResult` به‌تنهایی منتشر نمی‌شود — همیشه همراهِ `SourceDiagnostics` همان رندر و `Provenance` همان داده در پاکتِ `ProviderResult<RenderedPage>` می‌آید. `diagnostics.provenance` و `diagnostics.assetProvenances` باید همانِ `provenance` و `assetProvenances` پاکت باشند؛ Provenance همهٔ دارایی‌های مؤثر (چیدمان، بردار/تصویر، فونتِ مصرف‌شده، متن) در `assetProvenances` ثبت می‌شود؛ Provenance یک fetch یا کشِ دیگر، جای Provenance دادهٔ واقعی را نمی‌گیرد (کش فقط وقتی معتبر است که Provenance آن با رکوردِ Manifest همان دارایی بخواند)؛ صفحه‌ای بدونِ Provenance معتبر، خروجیِ تأییدشده نیست (`ok: false` با `errorKind: 'unverified'`).

**مثال (اصلاح‌شده):**

```typescript
// هویتِ V4 ‏۱۴۴۱ — هویتِ مستقلِ خودش را دارد؛ `pageAssetId` آن 'elements-v4' است، نه 'qcf-v2' چاپِ ۱۴۲۱:
const madani1441: MushafIdentity = {
  editionId: 'madani-1441',
  riwaya: 'hafs',
  rasm: 'uthmani',
  layoutVersion: 'v4',
  pageNumbering: { totalPages: 604, firstPage: 1, lastPage: 604 },
  pageAssetId: 'elements-v4',
  wordIdentityScheme: { canonical: 'surah:ayah:word-1-based', mapping: 'v4-real-word-1-based' },
  audioReferenceScheme: 'quran_com_v4',
};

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
// چاپ V4 ‏۱۴۴۱ با جعبهٔ elements — بردارِ بدونِ قاب است، پس derived-vector است، نه facsimile.
// (این مثال illustrative است — وضعیتِ واقعیِ V4 در §۴٫۱۴، بندهای ۱ تا ۹: تا بسته‌شدنِ سؤالِ باندل (D10)، derived-vector مسدود است؛ مسیرِ موفقیت فقط در «سناریوی فرضی پس از تأیید آینده» (بندِ ۱۰) آمده است. `licenceStatus: 'conditional'` در این مثال، شرطِ دقیق ندارد و فقط شکل را نشان می‌دهد — در دادهٔ واقعی، 'conditional' فقط با شرطِ دقیق + مدرکِ غیر-null پذیرفته می‌شود (§۴٫۲).)
const r2: RenderResult = {
  renderKind: 'derived-vector',
  rendererGeneration: 'unified',
  requestedIdentity: madani1441,
  renderedIdentity: madani1441,
  fellBack: false,
  fallbackReason: null,
  trace: {
    requestedEditionId: 'madani-1441', editionId: 'madani-1441', page: 1, sourceKind: 'quran-svg-elements', assetId: 'elements-v4-page-vector',
    resourceKey: 'p001',
    publisher: 'مجمع ملک فهد', dataOrigin: 'quran-svg-elements v2.0.0', licenceStatus: 'conditional',
    rendererGeneration: 'unified', visualLimits: ['قاب حذف شده', 'سربرگ حذف شده', 'شمارهٔ چاپی حذف شده'],
    contentLimits: ['هندسهٔ کلمه فقط برای V4 ‏۱۴۴۱'],
  },
  uiLabel: 'برداریِ مشتق‌شده',
};
```

### ۴٫۱۰ `RenderingFallback` — زنجیرهٔ سقوط و قوانین منع نمایش چاپ اشتباه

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
  /** نوعِ خروجیِ مقصد (از §۴٫۹). */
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

**استناد ریپو:** زنجیره از §۱٫۱ `pr1-current-state.md` می‌آید (SVG → V2 → خطوط QPC1 → متن جاری) و از §۶٫۲ PR-1B (تصویر واقعی → SVG همان چاپ → بازسازی دارای مجوز → خطوط QPC1 → متن تنزیل).

**ماتریسِ سازگاریِ سقوط (مستقل به‌ازای چاپ و روایت — هیچ حرکتی فقط چون یک مرحله پایین‌تر است مجاز نیست):**

| # | مبدأ → مقصد | مجاز؟ | شرط / دلیل |
|---|---|---|---|
| ۱ | تصویرِ واقعیِ همان چاپ (`facsimile`) → V2 ‏(reconstructed-layout همان چاپ) | ✅ مشروط | فقط وقتی دارایی‌های ضروریِ بازسازیِ همان چاپ `verified`/`conditional` باشند؛ هندسهٔ کلمه در مقصد نیست (قابلیتِ ازدست‌رفته: hit-test سطحِ کلمه) |
| ۲ | تصویرِ واقعیِ همان چاپ → متن یا خطوطِ غیرتصویری (`qpc1-lines` / `flowing-text`) | ✅ مشروط | فقط وقتی چاپِ درخواستی حفص باشد؛ متنِ تنزیل حفص است و هویتِ چاپِ واقعی را جعل نمی‌کند — UI باید برچسب «متن» بزند، نه نامِ چاپ |
| ۳ | V2 ‏۱۴۲۱ → V1 ‏۱۴۰۵ | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ دادهٔ V1 در ریپو نیست و مجوزش «تأییدنشده» است؛ تغییرِ چاپ فقط انتخابِ مستقلِ کاربر با عملیاتِ جدا است، نه سقوط |
| ۴ | V2 ‏۱۴۲۱ → V4 ‏۱۴۴۱ | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ ۱۲۰ صفحه اختلافِ واقعیِ شکستِ خط دارند (§۶٫۳) و گلیف‌ها با فونتِ متفاوت رندر می‌شوند؛ Adapterِ آینده هم فقط برای عملیاتِ مستقلِ «تغییرِ چاپ» است، نه سقوط |
| ۵ | V4 ‏۱۴۴۱ → DK | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ فونتِ DK فقط فونت است، نه چیدمانِ V4؛ نگاشتِ هندسهٔ V4 به DK وجود ندارد |
| ۶ | مدنی → هندوپاک | ❌ رد | سقوطِ خودکار هرگز چاپ را عوض نمی‌کند؛ رسم و چیدمان و شماره‌گذاریِ صفحه متفاوت‌اند (۶۰۴ در برابر ۶۱۰)؛ هیچ نگاشتِ معناییِ راستی‌آزمایی‌شده‌ای نیست |
| ۷ | حفص → ورش یا قالون | ❌ رد | سقوطِ خودکار هرگز روایت را عوض نمی‌کند؛ متنِ آیه و شمارشِ آیات فرق می‌کند؛ فقط SVG همان مصحف مجاز است و در شکست فقط یادداشت (قانونِ امروز) |
| ۸ | چاپِ درخواستی بدونِ دادهٔ دارای مجوز | ❌ رد (Fail Closed) | اگر هیچ دادهٔ دارای مجوزی برای چاپِ درخواستی نیست، صفحه «ناموفق» اعلام می‌شود؛ هیچ چاپِ دیگری جایش را نمی‌گیرد |
| ۹ | مقصد بدونِ هندسهٔ کلمه | ✅ مشروط | سقوط به مقصدِ بدونِ هندسه مجاز است، ولی hit-test سطحِ کلمه `null` برمی‌گرداند و UI برچسب «سطحِ کلمه ندارد» می‌زند؛ هندسهٔ چاپِ دیگر هرگز جای آن را نمی‌گیرد |

**قانونِ سخت (سیاستِ نهاییِ سقوط — در کلِ سند یکسان):** سقوطِ خودکار **هرگز** چاپ یا روایتی را که کاربر درخواست کرده عوض نمی‌کند. V2→V4، V2→V1، مدنی→هندوپاک و حفص→ورش/قالون به‌عنوانِ سقوطِ خودکار همه ممنوع‌اند — حتی اگر Adapter مستقلی میانِ آن دو چاپ وجود داشته باشد. Adapterِ میانِ دو چاپ (اگر در آینده ساخته شد) فقط برای عملیاتِ مستقل و صریحِ «تغییرِ چاپ» به‌کار می‌رود — انتخابِ آگاهانهٔ کاربر، نه نتیجهٔ خرابیِ رندرر. سقوط فقط «به پایینِ» زنجیرهٔ همان چاپ و همان روایت است. سقوط به متنِ عمومی یا متنِ تنزیل نباید هویتِ یک چاپِ واقعی را جعل کند — متنِ تنزیل همیشه با برچسبِ «متن» نمایش داده می‌شود و `renderedIdentity` آن `null` است، نه نامِ چاپ.

**ناورداها:**
1. سقوط فقط «به پایینِ» همان زنجیره است؛ پرش به مرحلهٔ بالاتر یا به زنجیرهٔ چاپ دیگر ممنوع است.
2. **هرگز متن حفص زیر چاپ غیرحفص نمی‌رود** (قانون امروز در `pr1-current-state.md` §۱٫۱): اگر چاپ غیرحفص است و SVG آن خراب شد، فقط یادداشت نمایش داده می‌شود، نه متن حفص.
3. **هرگز چاپی به‌جای چاپ دیگر نشان داده نمی‌شود:** `boundIdentity.editionId` و `riwaya` در همهٔ مراحل سقوط ثابت می‌مانند؛ اگر دادهٔ همان چاپ در هیچ مرحله‌ای نبود، صفحه «ناموفق» اعلام می‌شود، نه اینکه چاپ دیگر جایش را بگیرد.
4. هر سقوط ثبت می‌شود (در `SourceDiagnostics`) و جایی که کاربر می‌بیند، نشان داده می‌شود؛ هر رکوردِ سقوط، `FallbackRule` کامل را دارد (مبدأ/مقصد، روایت، نسخهٔ چیدمان، منشأ، دلیل).
5. `flowing-text` آخرین مرحله است؛ پس از آن سقوط دیگری نیست — اگر متن تنزیل هم نبود، خطا اعلام می‌شود.
6. اگر هیچ مقصدِ سازگاری نیست، سیستم **Fail Closed** می‌شود و وضعیتِ واقعیِ خطا را گزارش می‌دهد؛ هرگز صفحهٔ چاپِ دیگر یا متنِ جعل‌شده نشان داده نمی‌شود.
7. `isAllowed` هر ۱۲ شرط را می‌سنجد (رجوع به `checkFallbackRule`) — چاپ، روایت، نسخهٔ چیدمان، شناسهٔ داراییِ صفحه، منشأ واقعیِ دادهٔ مقصد، نوعِ خروجیِ مقصد، مجوزِ نوعِ خروجیِ مقصد، سازگاریِ نگاشتِ آیه/کلمه، هندسهٔ لازم، قابلیت‌های ازدست‌رفته، ترتیبِ حرکت در زنجیره، و دلیلِ پذیرش/رد. بررسیِ فقط `editionId` و `riwaya` کافی نیست.
8. `toIdentity` برابر `null` فقط برای Text Flow عمومی مجاز است (`to` برابر `'qpc1-lines'` یا `'flowing-text'` و `renderKind` برابر `'text-flow'`)؛ در آن حالت، خروجی هیچ هویتِ چاپی ندارد (`renderedIdentity: null`) و هویتِ درخواستی هرگز به‌عنوانِ هویتِ خروجی جعل نمی‌شود. وقتی `toIdentity` غیر-null است، باید دقیقاً همان چاپ/روایت/چیدمانِ `fromIdentity` باشد.

**مثال:**

```typescript
const fallback: RenderingFallback = {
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

### ۴٫۱۱ `SourceDiagnostics` — ثبت منشأ واقعی صفحهٔ نمایش‌داده‌شده

```typescript
export interface SourceDiagnostics {
  /** هویت چاپی که واقعاً روی صفحه است؛ `null` وقتی خروجی هویتِ چاپی ندارد (Text Flow عمومی). */
  identity: MushafIdentity | null;
  /** شمارهٔ صفحهٔ چاپی. */
  page: number;
  /** نوع رندر واقعی (از RenderResult — همان PageRenderKind در §۴٫۹). */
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
  /** اگر مقدارِ نامعتبرِ flag، رندرر را به legacy واداشته، علتِ آن اینجا ثبت می‌شود (رجوع به §۷). */
  flagForcedLegacy: { forced: boolean; reason: string | null };
  /** زمان ثبت (ISO 8601). */
  recordedAt: string;
}
```

**استناد ریپو:** فیلدهای خطا/زمان از قرارداد لودرها می‌آیند (fetch ناموفق → `null` → fallback، `quran-mushaf-v2.ts:192-260`) و `problems` از `V2Expansion` (`quran-mushaf-v2.ts:460-468`). هیچ ساختار diagnosticsای در ریپو نیست — این مدل کاملاً جدید است.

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
const diag: SourceDiagnostics = {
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

### ۴٫۱۲ `MushafInteractionLayer` — لایهٔ تعامل روی صفحه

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

**استناد ریپو:** حالت‌های نمایش کلمه از `MushafWordState` در `quran-mushaf-v2.ts:648-654` می‌آیند (`'correct' | 'close' | 'wrong' | 'skipped' | 'peek' | 'recent'`) و نمای کلمه از `MushafWordView` / `MushafWordViews` در `quran-mushaf-v2.ts:656-664` (`hidden?: boolean`، `state?: MushafWordState | null`، کلید `"surah:ayah:word"`). قانون «فقط کلمهٔ جاری هایلایت می‌شود؛ پیش از اول و پس از آخر هیچ کلمه‌ای هایلایت نیست» از سربرگ `quran-listen.ts:1-20` می‌آید. منطق چشم (پیش‌فرض پنهان؛ دامنه تابع «اولین انتخاب» — صفحه/سوره/جزء/حزب؛ peek کلمه‌به‌کلمه؛ کلمات peekشده هرگز دوباره پنهان نمی‌شوند) از `pr1b-sections-4-7.md` §۵٫۲ (H2) و `QuranHifzStudy.tsx:577-610` می‌آید. ورق سه‌بعدی (دکمه + کشیدن انگشت، RTL) از حافظهٔ پروژه (PR #201/#202) می‌آید؛ در این قرارداد فقط به‌عنوان `GestureKind` ثبت شده است. رفتار اشتباه امروز کودکان (تپ کلمه → پخش آیه از ابتدا، `QuranChildren.tsx:645-654, 812-819`) در این قرارداد ممنوع است: `onWordbarTap` / `selectWord` باید به `playWord` همان کلمه در `WordAudioController` (§۴٫۱۳) برسد، نه به `playFrom(ayah)`.

**ناورداها:**
1. لایهٔ تعامل هیچ منطق رندر/صوتی ندارد؛ فقط رویداد را به مؤلفهٔ درست می‌رساند (انتخاب → `WordGeometry`، پخش → کنترل‌کنندهٔ صوت، پنهان‌کردن → وضعیت چشم).
2. hit-test فقط روی جعبه‌های همان چاپ و همان صفحه انجام می‌شود؛ بدون `WordGeometry`، hit-test سطح کلمه `null` برمی‌گرداند (سقوط به سطح آیه فقط وقتی چندضلعی آیه هست، با برچسب «سطح کلمه ندارد»).
3. کلمات peekشده هرگز دوباره پنهان نمی‌شوند؛ تغییر دامنهٔ چشم، peekهای قبلی را باطل نمی‌کند.
4. جعبه‌ها درصدی‌اند، پس hit-test با resize صفحه سالم می‌ماند (الگوی نمونه).
5. ژست ورق در هر دو جهت RTL کار می‌کند؛ کشیدن به چپ = صفحهٔ بعد (در هر سه بخش یکسان).

**مثال:**

```typescript
// تپ روی کلمهٔ «اللَّهِ» (۱:۱:۲) در ص ۱ با لمس:
const event: MushafInteractionEvent = {
  kind: 'word-select',
  word: { surah: 1, ayah: 1, word: 2, key: '1:1:2' },
  pointer: 'touch',
  point: { x: 62.5, y: 18.2 },
};
// → لایه، رویداد را به WordAudioController می‌رساند: playWord({ surah: 1, ayah: 1, word: 2, key: '1:1:2' })
//    (کنترل‌کننده به Context همان چاپ/قاری/تایمینگ وصل است — §۴٫۱۳ — و فقط همان کلمه را پخش می‌کند:
//    seek به شروع سگمنت + توقف در پایان همان کلمه؛ نه پخش آیه از ابتدا).
```

### ۴٫۱۳ `WordAudioController` — قراردادِ واقعیِ پخشِ تک‌کلمه (مدلِ کمکی)

```typescript
export type WordPlaybackState =
  | 'idle' | 'playing' | 'paused' | 'ended' | 'blocked';

export interface WordPlaybackBlockReason {
  code: 'no-real-timing' | 'no-audio-asset' | 'reciter-mismatch' | 'mapping-missing' | 'audio-error' | 'alignment-unverified';
  message: string;
}

/**
 * Context یکپارچهٔ پخشِ کلمه — همهٔ چیزی که کنترل‌کننده برای حلِ یک کلمه لازم دارد،
 * یک‌جا و صریح در زمانِ ساخت تزریق می‌شود. هیچ وابستگیِ پنهانی به Provider یا Edition نیست:
 * متدها فقط `WordIdentity` می‌گیرند و بقیه را از همین Context می‌خوانند.
 */
/**
 * مدرکِ قابلِ ردیابیِ مجوز/دسترسیِ یک داراییِ صوتی — جایگزینِ Boolean آزادِ `audioLicenceOk`
 * در نسخهٔ پیشین: یک Boolean نمی‌توانست بگوید مجوز از کجا آمده و چه شرطی دارد.
 * `status: 'unverified'` یعنی پخش مسدود است تا مدرک بیاید؛ `status: 'conditional'` فقط
 * با `condition` دقیق و `evidence` غیر-null پذیرفته می‌شود (همان قاعدهٔ §۴٫۲).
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
 */
export async function loadWordAudioContext(input: {
  identity: MushafIdentity;
  adapter: PageDataAdapter;
  resolveMapping: (word: WordIdentity) => EditionWordMapping | null;
  timingProvider: MushafDataProvider;
  audioAsset: AudioAsset;
  audioLicence: AudioLicenceEvidence;
}): Promise<WordAudioContext>;

/** ساختِ کنترل‌کننده از روی Context — یک قراردادِ یکپارچه؛ هیچ ورودیِ پنهانی نیست. */
export function createWordAudioController(context: WordAudioContext): WordAudioController;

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

**مرزِ مسئولیت با `MushafInteractionLayer` (§۴٫۱۲):** لایهٔ تعامل فقط رویداد را با شناسهٔ معناییِ کلمه مسیریابی می‌کند (`word-select` / `wordbar-tap`)؛ هیچ منطقِ صوتی ندارد. کنترل‌کننده، شناسهٔ معنایی را با `resolveMapping` همان Context به توکنِ منبع حل می‌کند، `WordTiming`ای را از `timingCache` همان Context می‌خواند که `audioAsset` آن با داراییِ صوتِ قاریِ انتخاب‌شده هم‌خوان باشد و `alignment` آن `'same-file'` یا `'verified-alignment'` باشد، `canPlayWord` را چک می‌کند و دقیقاً همان `wordRange` را پخش می‌کند (`ayahRange.fromMs + wordRange.startMs` تا `ayahRange.fromMs + wordRange.endMs`) و در پایانِ همان کلمه می‌ایستد. صرفِ وجودِ `wordbar-tap` قراردادِ پخشِ کلمه نیست — این اینترفیس قرارداد است. هیچ اطلاعاتی (چاپ، نگاشت، تایمینگ، داراییِ صوت، مجوز) از بیرونِ Context خوانده نمی‌شود.

**ناورداها:**
1. `playWord` هرگز به پخشِ آیه سقوط نمی‌کند: اگر تایمینگِ واقعی نیست، `{ ok: false, reason }` برمی‌گردد و دلیل گزارش می‌شود؛ `playAyahExplicit` یک انتخابِ صریح و جدای کاربر است، نه سقوطِ پنهانی.
2. کنترل‌کننده فقط تایمینگی را می‌پذیرد که `audioAsset` آن با قاری و فایلِ انتخاب‌شده هم‌خوان باشد و `alignment` آن `'same-file'` یا `'verified-alignment'` باشد؛ تایمینگِ قاری یا فایلِ دیگر هرگز استفاده نمی‌شود (`reciter-mismatch` → Fail Closed) و تایمینگِ بدونِ تطبیقِ اثبات‌شده هرگز پخش نمی‌شود (`alignment-unverified` → Fail Closed).
3. `stopWord` / `cancel` همیشه صوت را در وضعیتِ تمیز رها می‌کنند (بدونِ پخشِ سرگردان).
4. `repeatWord` دقیقاً همان `wordRange` را تکرار می‌کند؛ هرگز واردِ کلمهٔ بعد نمی‌شود.
5. بدونِ تایمینگِ واقعی و معتبر، پخشِ دقیقِ کلمه ممنوع است؛ تایمینگِ تخمینی (`WordTimingResult` از نوعِ `'estimated'`) هرگز به‌عنوانِ پخشِ دقیقِ کلمه معرفی نمی‌شود.
6. مرزِ همگام/ناهمگام صریح است: `getTiming` در Provider ناهمگام است (`Promise<ProviderResult<...>>`)، ولی `canPlayWord` / `whyNot` / `getState` همگام‌اند — چون فقط کشِ ازپیش‌لودشدهٔ `timingCache` را می‌خوانند. کنترل‌کننده پس از ساخت هرگز fetch نمی‌کند؛ کلمهٔ غایب در کش، مسدود است (`no-real-timing`)، نه اینکه در سکوت لود شود. تغییرِ قاری/سوره = Context و کنترل‌کنندهٔ تازه از راهِ `loadWordAudioContext`.

**مثال (اصلاح‌شده — کنترل‌کننده از روی Context ساخته می‌شود؛ متدها فقط `WordIdentity` می‌گیرند):**

```typescript
// Context فقط با لودِ ناهمگام ساخته می‌شود (تایمینگ از Provider لود و در کش قفل می‌شود)؛
// پس از آن، همهٔ بررسی‌ها (`canPlayWord` / `whyNot`) همگام و فقط روی کشِ معتبرند.
const context: WordAudioContext = await loadWordAudioContext({
  identity: madani1421,
  adapter: /* آداپتور qpc-v2-layout */,
  resolveMapping: (word) => /* EditionWordMapping همان چاپ برای word، یا null */,
  timingProvider: /* MushafDataProvider همان چاپ/قاری */,
  audioAsset: {
    audioAssetId: 'alafasy-surah-001', reciter: 'alafasy', reciterName: 'مشاری العفاسی',
    scope: 'surah', surah: 1, ayah: null,
    audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3',
    source: 'cdn.islamic.network', durationMs: null,
    sha256: null, hashState: 'not-computed',
    // مجوزِ این فایلِ صوتی تأیید نشده است — مدرک نیست، پس پخش مسدود است.
    licence: 'unknown', licenceUrl: null, licenceStatus: 'unverified',
  },
  // مدرکِ مجوزِ صوت — Boolean آزاد نیست: وضعیت 'unverified' + مدرکِ null یعنی پخش مسدود است.
  audioLicence: {
    status: 'unverified', evidence: null, condition: null,
    remoteAllowed: false, cacheAllowed: false,
  },
});
const controller: WordAudioController = createWordAudioController(context);
// با این Context، پخشِ کلمه مسدود است: تایمینگِ Quran.com با این فایل تطبیق ندارد
// (`alignment: 'unverified'`) و مجوزِ خودِ فایلِ صوتی هم تأیید نشده است.
const res = await controller.playWord({ surah: 1, ayah: 1, word: 2, key: '1:1:2' });
// → { ok: false, reason: { code: 'alignment-unverified', message: '…' } } — هرگز پخشِ آیه.
if (!res.ok) {
  // res.reason.code === 'no-real-timing' → پیام: «برای این قاری تایمینگِ واقعیِ کلمه نیست؛ پخشِ آیه را انتخاب کنید؟»
  // res.reason.code === 'alignment-unverified' → پیام: «تطبیقِ تایمینگ با این فایلِ صوتی اثبات نشده؛ پخشِ کلمه غیرفعال است.»
}
```

### جدول استفادهٔ مجدد از انواع/کلیدهای موجود (verbatim)

| قرارداد جدید | از ریپو — عیناً | مرجع |
|---|---|---|
| `WordIdentity.key` (شکل `surah:ayah:word`) | `v4WordKey`، کلید V4 یک‌مبنا در میان کلمات واقعی | `quran-mushaf-v4.ts:69` |
| نگاشت به کلید V2 | `v2WordKey` (`surah:ayah:tanzil-token-index` صفرمبنا) | `quran-mushaf-v2.ts:120` |
| `qulId` + ادغام ۳۷:۱۳۰ | `MERGED_SECOND_WORD = '37:130:3'`؛ `V4_MERGED_PAIR_SLOT_KEYS` | `quran-mushaf-v2.ts:113`؛ `quran-mushaf-v4.ts:107-109` |
| شکل خطوط `PageLayout` | `V2Line` (`h/b/x`، `f/l/c/seg/lead`) و `V2RenderLine` | `quran-mushaf-v2.ts:73-89, 444-458` |
| `juz/hizb` صفحه | `V2Page.juz/hizb` (جزء/حزب آخرین آیه) | `quran-mushaf-v2.ts:91-97` |
| فهرست آیات صفحه | `v2PageAyahs` (`"surah:ayah"` یکتا، به ترتیب) | `quran-mushaf-v2.ts:400-414` |
| `rubAyahs` / `sajdaWords` | `"surah:ayah"` (۱۹۹ مورد) / `"surah:ayah:token-index"` (۱۵ کلمهٔ سجدهٔ چاپی) | `quran-mushaf-v2.ts:100-107` |
| `MushafWordState` / `MushafWordView(s)` | `'correct' \| 'close' \| 'wrong' \| 'skipped' \| 'peek' \| 'recent'`؛ `Record<string, MushafWordView>` | `quran-mushaf-v2.ts:648-664` |
| قانون گلیف V4 | `shouldUseV4Glyph`؛ `V4_TEXT_STATUSES = {wrong, close, skipped}` | `quran-mushaf-v4.ts:157-196` |
| شکل سگمنت تایمینگ | `RecitationWordTiming` / `RecitationAyahTiming` / `RecitationTiming`؛ `TimingSource` | `quran-recitation-timing.ts:23-51` |
| اندپوینت تایمینگ | `GET /api/v1/quran/recitation/timing?reciter=&surah=` | `quran-recitation-timing.ts:57-114` |
| مبدأ زمانیِ تایمینگ | آفستِ آیه در فایلِ سوره مطلق است (`fromMs`/`toMs`)؛ سگمنتِ کلمه نسبت به شروعِ آیه (`startMs`/`endMs`) | `quran-recitation-timing.ts:79-96`؛ `quran-listen.ts:391,405` |
| سرعت/تکرار پخش | سرعت ۰٫۵× تا ۱٫۷۵×؛ تکرار آیه ۱–۲۰؛ `ListenConfig` / `ListenControls` | `quran-listen.ts:56-130` |
| خانواده‌های فونت | `QCF2NNN` (V2)، `QCF4NNN_COLOR` (V4)، `DigitalKhatt V2` / `DigitalKhatt IndoPak`، `kfgqpc-hafs`؛ سقف کش ۱۲ خانواده | `quran-mushaf-font.ts:86-191` |
| بسمله | `BASMALA_QCF_TEXT`؛ فونت `QCF_BSML`؛ خط بسمله بدون سگمنت | `quran-basmala.ts:24`؛ `quran-mushaf-v2.ts:24-27` |
| پنج روایت + شمار آیات | `SVG_MUSHAF_KEYS`؛ `SVG_MUSHAF_AYAH_COUNTS`؛ پیش‌فرض `hafs/kfqc` | `quran-svg-page.ts:70-96` |
| مرزهای جزء/حزب | ۳۰ جزء، ۱۲۰ حزب (نیم‌حزب)؛ مستقل از چیدمان | `quran-mushaf-v2-boundaries.ts:1-20` |
| قانون fail-closed | `V2Expansion.ok/problems`؛ لودرها در شکست `null` | `quran-mushaf-v2.ts:460-468, 200-260` |
| زنجیرهٔ fallback | SVG → V2 → خطوط QPC1 → متن تنزیل | `pr1-current-state.md` §۱٫۱ |

### ۴٫۱۴ نمونهٔ کاملِ زنجیرهٔ قابلِ ردیابی (یک چاپ، یک صفحه)

این نمونه، زنجیرهٔ کامل را برای یک چاپ و یک صفحه نشان می‌دهد — از `EditionManifest` تا `PageRenderer` / `SourceDiagnostics`. چاپ: `madani-1441`؛ صفحه: ۱ (فاتحه، آیهٔ ۱، کلمهٔ ۱: `بِسْمِ`). **مسیرِ اصلیِ زیر، مسیرِ واقعیِ امروز است — مسیرِ شکست:** با دارایی‌های واقعیِ امروز، `derived-vector` مسدود است و زنجیره به `text-flow` سقوط می‌کند. هیچ خروجیِ موفق و مجازی در مسیرِ اصلی نشان داده نمی‌شود؛ نمونهٔ شکست و Diagnostic آن، جای خروجیِ موفق را می‌گیرد. مسیرِ موفقیت فقط در «سناریوی فرضی پس از تأیید آینده» (بندِ ۱۰) جدا آمده است و به وضعیتِ امروزِ V4 نسبت داده نمی‌شود. مقادیرِ میلی‌ثانیه و مختصاتِ جعبه illustrative (فرضی)‌اند و فقط شکلِ زنجیره را نشان می‌دهند؛ هیچ‌یک دادهٔ واقعیِ ریپو نیست (تنها چیزی که واقعی است، ساختار و شناسه‌های چاپ/صفحه/کلمه است).

1. **`EditionManifest`** (مقادیرِ مجوز **واقعی** — نه illustrative: وضعیتِ امروزِ V4):
```typescript
const manifest1441: EditionManifest = {
  identity: madani1441,
  displayName: 'مصحف مدینه ۱۴۴۱',
  publisher: 'مجمع ملک فهد',
  printYearHijri: 1441,
  pageCount: 604,
  linesPerPage: 15,
  assets: {
    identity: madani1441,
    assets: [
      { assetId: 'tanzil-uthmani-v1.1', bundleId: null, resourceKey: null, kind: 'quran-text', source: 'Tanzil Uthmani v1.1',
        sourceUrl: 'https://tanzil.net', sourceVersion: '1.1', sha256: null, hashState: 'not-computed',
        licence: 'CC BY 3.0', licenceVersion: '3.0', licenceUrl: 'https://tanzil.net',
        licenceCondition: null,
        rightsHolder: 'Tanzil', attribution: 'CC BY 3.0 attribution', commercialLimits: [],
        bundleAllowed: false, bundleNote: 'hash not computed in this example',
        cacheAllowed: false, cacheNote: 'hash not computed',
        remoteAllowed: true, remoteNote: 'CC BY 3.0 allows online consumption from tanzil.net',
        reviewStatus: 'verified',
        reviewedAt: '2026-11-24', evidence: 'THIRD_PARTY_NOTICES.md record' },
      // داراییِ بردار: LICENSE مخزن (CC BY 4.0) مدرکِ باندل نیست — LICENSE داخلِ باندلِ دانلودی خوانده نشده (D10)
      // و هشِ واقعیِ باندل محاسبه نشده است؛ پس وضعیتِ بررسی 'unverified' است، نه 'conditional'
      // ('LICENSE باندل خوانده نشده' شرطِ دقیق نیست — رجوع به §۴٫۲).
      { assetId: 'elements-v4-page-vector', bundleId: null, resourceKey: null, kind: 'page-vector', source: 'quran-svg-elements v2.0.0',
        sourceUrl: 'https://github.com/quran-ws/quran-svg-elements', sourceVersion: '2.0.0',
        sha256: null, hashState: 'not-computed', licence: 'CC BY 4.0', licenceVersion: '4.0',
        licenceUrl: 'https://github.com/quran-ws/quran-svg-elements/blob/main/LICENSE',
        licenceCondition: null,
        rightsHolder: 'Quran Foundation (quran.ws)', attribution: 'attribution waived inside the product',
        commercialLimits: [], bundleAllowed: false, bundleNote: 'bundle LICENSE unread (D10) — repo LICENSE is not bundle evidence',
        cacheAllowed: false, cacheNote: 'bundle LICENSE unread (D10)',
        remoteAllowed: false, remoteNote: 'bundle LICENSE unread (D10) — no online consumption until the bundle LICENSE is read',
        reviewStatus: 'unverified', reviewedAt: '2026-11-24',
        evidence: 'repo LICENSE (MIT code, CC BY 4.0 data) — bundle-level LICENSE still open (PR-1B §5; D10)' },
      // چیدمانِ V4 در مسیرِ خروجی مصرف می‌شود (بندِ ۲: PageLayout از quran-mushaf-v4.json) —
      // پس داراییِ 'page-layout' آن باید در Manifest باشد و Provenance آن همراهِ خروجی بیاید (§۶).
      { assetId: 'qul-qpc-v4-layout', bundleId: null, resourceKey: null, kind: 'page-layout', source: 'QUL qpc_v4_layout',
        sourceUrl: 'https://qul.tarteel.ai/resources/19/copyright', sourceVersion: '1',
        sha256: null, hashState: 'not-computed', licence: 'unknown', licenceVersion: null,
        licenceUrl: 'https://qul.tarteel.ai/resources/19/copyright',
        licenceCondition: null,
        rightsHolder: null, attribution: null, commercialLimits: [],
        bundleAllowed: false, bundleNote: 'licence unverified — no bundle until written confirmation',
        cacheAllowed: false, cacheNote: 'licence unverified',
        remoteAllowed: false, remoteNote: 'licence unverified',
        reviewStatus: 'unverified', reviewedAt: '2026-11-24',
        evidence: 'QUL resource 19 copyright page: no copyright information' },
      { assetId: 'qcf-v4-tajweed-font', bundleId: null, resourceKey: null, kind: 'font', source: 'QCF4 tajweed fonts',
        sourceUrl: null, sourceVersion: 'unknown', sha256: null, hashState: 'not-computed',
        licence: 'unknown', licenceVersion: null, licenceUrl: null,
        licenceCondition: null,
        rightsHolder: 'King Fahd Glorious Qur’an Printing Complex', attribution: null,
        commercialLimits: [], bundleAllowed: false, bundleNote: 'licence unverified',
        cacheAllowed: false, cacheNote: 'licence unverified',
        remoteAllowed: false, remoteNote: 'licence unverified',
        reviewStatus: 'unverified', reviewedAt: '2026-11-24', evidence: 'QUL resource 240 copyright page' },
      { assetId: 'qpc-v4-glyph-script', bundleId: null, resourceKey: null, kind: 'glyphs-tajweed', source: 'QPC V4 glyph script (QUL resource 47)',
        sourceUrl: 'https://qul.tarteel.ai/resources/47/copyright', sourceVersion: 'unknown',
        sha256: null, hashState: 'not-computed', licence: 'unknown', licenceVersion: null,
        licenceUrl: 'https://qul.tarteel.ai/resources/47/copyright',
        licenceCondition: null,
        rightsHolder: null, attribution: null, commercialLimits: [],
        bundleAllowed: false, bundleNote: 'licence unverified',
        cacheAllowed: false, cacheNote: 'licence unverified',
        remoteAllowed: false, remoteNote: 'licence unverified',
        reviewStatus: 'unverified', reviewedAt: '2026-11-24',
        evidence: 'QUL resource 47 copyright page: no copyright information' },
    ],
  },
  // وضعیتِ کلیِ چاپ = بدترینِ همهٔ دارایی‌های ثبت‌شده → 'unverified' (بردار، چیدمان، فونت و گلیف 'unverified'‌اند)؛
  // مجوزِ derived-vector جدا محاسبه می‌شود: quran-text + page-vector لازم‌اند و page-vector 'unverified' است → مجاز نیست.
  // بازسازی هم مجاز نیست (page-layout + font 'unverified'‌اند؛ گلیف‌های تجوید فقط وقتی ضروری‌اند که بازسازی واقعاً آن‌ها را مصرف کند).
  licenceStatus: 'unverified',
  licenceNote: 'page-vector: bundle LICENSE unread (D10); QUL v4 layout (resource 19), QCF4 font (resource 240) and V4 glyph script (resource 47) unverified. Overall edition status is unverified; derived-vector is blocked.',
  usageLimits: [],
  verification: { checkedAt: '2026-11-24', checkedAgainst: 'QUL resource 19/47/240 copyright pages; quran-svg-elements bundle LICENSE (D10)', result: 'unverified' },
  renderEligibility: [
    { kind: 'facsimile', allowed: false, requiredAssets: ['quran-text', 'page-image'], status: 'unverified',
      reason: 'page-image asset missing from manifest',
      delivery: { bundle: false, cache: false, remote: false, method: 'none', methodNote: 'page-image asset missing — no delivery method available' } },
    { kind: 'derived-vector', allowed: false, requiredAssets: ['quran-text', 'page-vector'], status: 'unverified',
      reason: 'page-vector unverified: bundle LICENSE unread (D10); real bundle hash not computed',
      delivery: { bundle: false, cache: false, remote: false, method: 'none', methodNote: 'page-vector blocked — no delivery method available until D10 closes' } },
    { kind: 'reconstructed-layout', allowed: false, requiredAssets: ['quran-text', 'page-layout', 'font'], status: 'unverified',
      reason: 'page-layout, font are unverified (glyphs-tajweed is required only when the reconstruction actually consumes tajweed glyphs; it is also unverified)',
      delivery: { bundle: false, cache: false, remote: false, method: 'none', methodNote: 'page-layout and font unverified — no delivery method available' } },
    { kind: 'text-flow', allowed: true, requiredAssets: ['quran-text'], status: 'verified',
      reason: 'quran-text (Tanzil CC BY 3.0) verified',
      delivery: { bundle: false, cache: false, remote: true, method: 'remote', methodNote: 'Tanzil text consumed online from tanzil.net under CC BY 3.0; bundle/cache forbidden until the real SHA-256 is computed (hashState: not-computed)' } },
  ],
  allowedRender: 'text-flow',
  fontSource: 'qcf-v4-tajweed',
  geometrySource: 'quran-svg-elements',
  pageSource: 'quran-svg-elements',
};
```
2. **`PageLayout`** — چیدمانِ V4 **در ریپو vendor شده است** (`apps/web/public/quran-mushaf-v4.json`، ‏۱٬۱۱۵٬۷۴۱ بایت، ۶۰۴ صفحه — تصحیحِ ادعای پیشینِ این مثال که می‌گفت «در ریپو چیدمانِ V4 ‏vendor نشده است»):
```typescript
const layout1441p1: PageLayout = {
  identity: madani1441,
  page: 1,
  lines: [
    { kind: 'header', surah: 1, name: 'سورة الفاتحة' },
    { kind: 'text', centered: true, leadAyah: 1, leadSurah: 1,
      items: [
        { kind: 'word', word: { surah: 1, ayah: 1, word: 1, key: '1:1:1' }, positionInLine: 0 },
        { kind: 'element', element: { elementId: '1:1:end', kind: 'ayah-end-marker', surah: 1, ayah: 1, positionInLine: 1, label: '١' } },
      ] },
    // … خط‌های دیگر تا پایان آیهٔ ۷ (شمارِ خطوط در اینجا خلاصه شده است)
  ],
  juz: 1, hizb: 1,
  ayahRefs: ['1:1', '1:2', '1:3', '1:4', '1:5', '1:6', '1:7'],
  startsSurah: true, endsSurah: true,
  basmala: { kind: 'ayah-1-prefix' }, // فاتحه: بسمله خودِ آیهٔ ۱ است (معنایی) و در خطِ متنِ آیهٔ ۱ می‌آید (بصری)
  hasSurahHeader: true,
};
```
3. **`WordIdentity`** — `{ surah: 1, ayah: 1, word: 1, key: '1:1:1' }` — هویتِ معنایی، یک‌مبنا، مستقل از چاپ و Provider (§۴٫۴).
4. **`EditionWordMapping`** — `{ editionId: 'madani-1441', semanticKey: '1:1:1', sourceTokens: [{ sourceTokenIndex: 0, sourceWordId: 1, qulId: 1 }], mappingStatus: 'exact', mappingEvidence: 'quran-svg-elements by-page/001.json, key 1:1:1' }` (§۴٫۴؛ در V4 شمارهٔ کلمهٔ واقعی است، نه توکنِ صفرمبنا؛ `sourceTokenIndex: 0` یعنی اولین توکنِ دادهٔ V4).
5. **`WordGeometry`** (§۴٫۵؛ مختصاتِ جعبه illustrative است — جعبهٔ واقعی در corpus هست ولی در این‌جا اندازه‌گیری نشده است؛ viewBox واقعیِ V4 برابر `0 0 345 550` است و viewport واقعی در این مثال 390×622 CSS px با `preserveAspectRatio: 'xMidYMid meet'` فرض شده؛ `scaleX = scaleY = 390 / 345 ≈ 1.1304` و آفستِ letterboxing عمودیِ ناشی از گردکردن ≈ ۰٫۱۳ CSS px):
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
(تبدیلِ viewBox به CSS px فقط با `viewBox` + `display` واقعی مجاز است؛ فرضِ `scaleX = scaleY = 1` یا ۱ واحدِ viewBox = ۱ CSS px ممنوع است — §۴٫۵.)
6. **`WordTiming` + `AudioAsset`** (§۴٫۶؛ همهٔ اعدادِ میلی‌ثانیه illustrative است — آفستِ آیه در فایلِ سوره مطلق است و سگمنتِ کلمه نسبت به شروعِ آیه):
```typescript
const audio1441: AudioAsset = {
  audioAssetId: 'alafasy-surah-001', reciter: 'alafasy', reciterName: 'مشاری العفاسی',
  scope: 'surah', surah: 1, ayah: null,
  audioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3',
  source: 'cdn.islamic.network', durationMs: null,
  sha256: null, hashState: 'not-computed',
  // مجوزِ این فایلِ صوتی جدا ثبت می‌شود و تأیید نشده است — پخش تا مدرکِ آن مسدود است.
  licence: 'unknown', licenceUrl: null, licenceStatus: 'unverified',
};
const timing1441: WordTiming = {
  identity: madani1441,
  audioAsset: audio1441,
  word: { surah: 1, ayah: 1, word: 1, key: '1:1:1' },
  ayahRange: { fromMs: 0, toMs: 7000 },
  wordRange: { startMs: 0, endMs: 900 },
  timingKind: 'real',
  timingSource: 'quran_com_v4',
  // شناسهٔ رکوردِ تایمینگ در Quran.com v4 — به فایلِ دیگری اشاره می‌کند، نه به 'alafasy-surah-001'؛
  // صرفِ یکی‌بودنِ قاری و سوره، تطبیق نیست — پس 'same-file' رد می‌شود.
  timingRefId: 'quran_com_v4/recitation/7/1',
  confidence: null,
  // تطبیقِ تایمینگ (Quran.com v4) با این فایلِ صوتی (cdn.islamic.network) اثبات نشده است:
  // صرفِ یکی‌بودنِ قاری (`alafasy`) و سوره، تطبیق نیست — پس پخشِ کلمه روی این فایل مسدود است
  // (دلیلِ مسدودیت: 'alignment-unverified' — `whyNot` واقعی در بندِ ۷).
  alignment: { kind: 'unverified', evidence: null },
};
```
7. **`WordAudioController`** (§۴٫۱۳ — کنترل‌کننده از روی `WordAudioContext` ساخته می‌شود؛ Context با لودِ ناهمگام ساخته می‌شود و متدهای بررسی همگام‌اند):
```typescript
const context1441: WordAudioContext = await loadWordAudioContext({
  identity: madani1441,
  adapter: /* آداپتور quran-svg-elements */,
  resolveMapping: (word) => /* EditionWordMapping همان چاپ برای word، یا null */,
  timingProvider: /* MushafDataProvider همان چاپ/قاری */,
  audioAsset: audio1441,
  // مدرکِ مجوزِ صوت — Boolean آزاد نیست: وضعیت 'unverified' + مدرکِ null یعنی پخش مسدود است.
  audioLicence: {
    status: 'unverified', evidence: null, condition: null,
    remoteAllowed: false, cacheAllowed: false,
  },
});
const controller = createWordAudioController(context1441);
controller.canPlayWord({ surah: 1, ayah: 1, word: 1, key: '1:1:1' }); // → false (تطبیقِ تایمینگ با فایل اثبات نشده + مجوزِ صوت تأیید نشده)
controller.whyNot({ surah: 1, ayah: 1, word: 1, key: '1:1:1' }); // → { code: 'alignment-unverified', message: '…' }
const res = await controller.playWord({ surah: 1, ayah: 1, word: 1, key: '1:1:1' });
// → { ok: false, reason: { code: 'alignment-unverified', ... } } — هرگز پخشِ آیه.
// اگر تایمینگِ واقعی نبود: whyNot → { code: 'no-real-timing', message: '…' } و playWord → { ok: false, reason } — هرگز پخشِ آیه.
```
8. **`PageRenderer` → `RenderResult`** (§۴٫۹ — **مسیرِ واقعیِ امروز: شکستِ `derived-vector` و سقوط به `text-flow`**؛ فقط `facsimile` با منبع و مجوزِ معتبر «صفحهٔ واقعیِ چاپی» نامیده می‌شود):
```typescript
const r1441: RenderResult = {
  renderKind: 'text-flow',
  rendererGeneration: 'legacy',
  requestedIdentity: madani1441,
  renderedIdentity: null, // متنِ عمومیِ تنزیل هویتِ چاپِ ۱۴۴۱ را جعل نمی‌کند
  fellBack: true,
  fallbackReason: 'derived-vector blocked: bundle LICENSE unread (D10); QUL v4 layout unverified; fell back to Tanzil text',
  trace: {
    requestedEditionId: 'madani-1441', editionId: null, page: 1,
    sourceKind: 'qpc1-lines', assetId: 'tanzil-uthmani-v1.1', resourceKey: null,
    publisher: null, dataOrigin: 'Tanzil Uthmani v1.1', licenceStatus: 'verified',
    rendererGeneration: 'legacy',
    visualLimits: ['بدون قاب', 'بدون چیدمانِ چاپی', 'بدون هندسهٔ کلمه'],
    contentLimits: ['متنِ تنزیل، نه چیدمانِ ۱۴۴۱'],
  },
  uiLabel: 'متن',
};
```
9. **`SourceDiagnostics`** (§۴٫۱۱ — Diagnostic واقعیِ همان سقوط: `fallbackCause` کامل، `identity: null` چون خروجی متنِ عمومی است):
```typescript
const diag1441: SourceDiagnostics = {
  identity: null, // خروجی، متنِ عمومی است و هویتِ چاپی ندارد
  page: 1,
  renderKind: 'text-flow',
  rendererGeneration: 'legacy',
  uiLabel: 'متن',
  provenance: {
    assetId: 'tanzil-uthmani-v1.1', resourceKey: null, kind: 'quran-text', source: 'Tanzil Uthmani v1.1',
    sourceUrl: 'https://tanzil.net', licenceStatus: 'verified', licence: 'CC BY 3.0',
    licenceVersion: '3.0', licenceUrl: 'https://tanzil.net', version: '1.1',
    sha256: null, hashState: 'not-computed',
    fetchedAt: '2026-11-24T16:00:00Z', validationStatus: 'unchecked',
  },
  assetProvenances: [
    // فقط دارایی‌های مؤثرِ واقعی: متنِ تنزیل. بردار/چیدمان/فونتِ مسدودشده مصرف نشده‌اند،
    // پس Provenance آن‌ها همراهِ خروجی نمی‌آید — دلیلِ مسدودیت در fallbackCause ثبت شده است.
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
    from: 'derived-vector', to: 'flowing-text',
    fromIdentity: madani1441, toIdentity: null, // Text Flow عمومی هویتِ چاپی ندارد
    pageAssetId: null,
    dataOrigin: 'Tanzil Uthmani v1.1', renderKind: 'text-flow',
    targetLicence: 'verified', mappingCompatible: true, geometryAvailable: false,
    capabilitiesLost: ['hit-test سطح کلمه', 'چیدمان چاپی', 'بردارِ صفحه'],
    reason: 'derived-vector blocked: page-vector asset elements-v4-page-vector unverified — bundle LICENSE unread (D10); real bundle hash not computed',
    diagnostic: 'fallback 1441: derived-vector → flowing-text (page-vector elements-v4-page-vector: reviewStatus=unverified, bundle LICENSE unread, D10; page-layout qul-qpc-v4-layout: unverified)',
  },
  flagForcedLegacy: { forced: false, reason: null },
  recordedAt: '2026-11-24T16:00:01Z',
};
// خروجیِ یکپارچهٔ رندرر (§۴٫۹) — همان پاکت: داده + Provenance همان داده + Diagnostics همان رندر.
const out1441: RenderOutput = {
  ok: true,
  data: { render: r1441, diagnostics: diag1441 },
  provenance: diag1441.provenance,
  assetProvenances: diag1441.assetProvenances,
};
```
10. **سناریوی فرضی پس از تأیید آینده (نه وضعیتِ امروزِ V4):** مسیرِ موفقیتِ `derived-vector` فقط وقتی رخ می‌دهد که **همهٔ** پیش‌شرط‌های زیر برآورده شوند — امروز هیچ‌یک برقرار نیست و این سناریو به وضعیتِ امروزِ V4 نسبت داده نمی‌شود:
    - **P1 — حقوقیِ بردار:** `LICENSE` داخلِ باندلِ دانلودیِ `quran-svg-elements` ‏v2.0.0 خوانده و ثبت شود و با LICENSE مخزن (CC BY 4.0 + بخشودگیِ انتسابِ داخلِ محصول) بخواند (D10 بسته شود)؛
    - **P2 — حقوقیِ چیدمان:** مجوزِ چیدمانِ V4 ‏(QUL منبعِ ۱۹) با تأییدِ کتبی روشن شود — چون `PageLayout` در مسیرِ خروجی مصرف می‌شود؛
    - **P3 — هش:** هشِ واقعیِ SHA-256 باندل محاسبه و ثبت شود (`hashState: 'verified'`)، پیش از هر bundle/cache؛ هشِ محاسبه‌نشده هرگز به‌عنوانِ هشِ تأییدشده ثبت نمی‌شود؛
    - **P4 — تحویل:** شیوهٔ تحویل مشخص باشد (در این سناریو `remote` از نشانیِ نسخه‌دارِ CDN)؛
    - **P5 — صوت:** تطبیقِ تایمینگ با فایلِ صوتی راستی‌آزمایی و ثبت شود (`alignment` با مدرک) و مدرکِ مجوزِ فایلِ صوتی بیاید.
    پس از برآورده‌شدنِ پیش‌شرط‌ها، رکوردها و خروجی چنین می‌شوند (مقادیرِ «پس از تأیید» — نه امروز):
```typescript
// پس از P1: رکوردِ بردار — وضعیت فقط پس از خوانده‌شدنِ LICENSE داخلِ باندل 'verified' می‌شود.
{ assetId: 'elements-v4-page-vector', bundleId: null, resourceKey: null, kind: 'page-vector', source: 'quran-svg-elements v2.0.0',
  sourceUrl: 'https://github.com/quran-ws/quran-svg-elements', sourceVersion: '2.0.0',
  sha256: null, hashState: 'not-computed', // هشِ واقعی پس از P3 محاسبه و ثبت می‌شود؛ تا آن روز bundle/cache ممنوع است
  licence: 'CC BY 4.0', licenceVersion: '4.0',
  licenceUrl: 'https://github.com/quran-ws/quran-svg-elements/blob/main/LICENSE',
  licenceCondition: null,
  rightsHolder: 'Quran Foundation (quran.ws)', attribution: 'attribution waived inside the product',
  commercialLimits: [], bundleAllowed: false, bundleNote: 'hash not computed yet (P3 open) — bundle forbidden until the real SHA-256 is verified',
  cacheAllowed: false, cacheNote: 'hash not computed yet (P3 open)',
  remoteAllowed: true, remoteNote: 'CC BY 4.0 allows online consumption (P1 met; P4: remote delivery)',
  reviewStatus: 'verified', reviewedAt: '— date of P1 verification —',
  evidence: 'LICENSE inside downloaded bundle v2.0.0, read and recorded at approval time (P1); matches repo LICENSE (CC BY 4.0 + attribution waiver)' },
// پس از P1–P4: مجوزِ derived-vector جدا محاسبه می‌شود — quran-text + page-vector، هر دو 'verified' → مجاز.
{ kind: 'derived-vector', allowed: true, requiredAssets: ['quran-text', 'page-vector'], status: 'verified',
  reason: 'quran-text verified; page-vector verified after P1',
  delivery: { bundle: false, cache: false, remote: true, method: 'remote', methodNote: 'versioned CDN URL (P4); bundle/cache forbidden until P3 (real SHA-256) closes' } },
// پس از P1–P5: خروجیِ فرضی — فقط وقتی همهٔ پیش‌شرط‌ها برقرار باشند.
const r1441Hypothetical: RenderResult = {
  renderKind: 'derived-vector',
  rendererGeneration: 'unified',
  requestedIdentity: madani1441,
  renderedIdentity: madani1441,
  fellBack: false,
  fallbackReason: null,
  trace: {
    requestedEditionId: 'madani-1441', editionId: 'madani-1441', page: 1,
    sourceKind: 'quran-svg-elements', assetId: 'elements-v4-page-vector', resourceKey: 'p001',
    publisher: 'مجمع ملک فهد', dataOrigin: 'quran-svg-elements v2.0.0', licenceStatus: 'verified',
    rendererGeneration: 'unified',
    visualLimits: ['قاب حذف شده', 'سربرگ حذف شده', 'شمارهٔ چاپی حذف شده'],
    contentLimits: ['هندسهٔ کلمه فقط برای V4 ‏۱۴۴۱'],
  },
  uiLabel: 'برداریِ مشتق‌شده',
};
// پس از P5: پخشِ کلمه فقط وقتی مجاز است که alignment با مدرک ثبت شود و مدرکِ مجوزِ صوت بیاید؛
// تا آن روز، `canPlayWord` برابر `false` و `whyNot` برابر `{ code: 'alignment-unverified', ... }` است (بندِ ۷).
```
    در سناریوی فرضی، `assetProvenances` خروجی باید Provenance هر سه داراییِ مؤثر (متن + بردار + چیدمانِ V4) را داشته باشد — داراییِ مصرف‌شده بدونِ Provenance، خروجیِ تأییدشده نیست (§۴٫۹، قانونِ ۷). **هشدار:** این سناریو، معماری را نشان می‌دهد، نه وضعیتِ امروز را. تا وقتی P1 تا P5 بسته نشوند، مسیرِ واقعی همان بندهای ۱ تا ۹ است: `text-flow` با `renderedIdentity: null` + Diagnostic کامل. هیچ مقدارِ فرضیِ این سناریو (مجوز، هش، تطبیقِ صوت) به‌عنوانِ وضعیتِ امروزِ V4 خوانده نمی‌شود.

### جدولِ انطباقِ داخلیِ §۴٫۱۴ (فقط برای کنترلِ سازگاریِ سند — فایلِ جدا نیست)

| Interface | فیلدِ الزامی | در مثال هست؟ |
|---|---|---|
| `EditionManifest` | `identity` / `displayName` / `publisher` / `printYearHijri` / `pageCount` / `linesPerPage` / `assets` / `licenceStatus` / `licenceNote` / `usageLimits` / `verification` / `renderEligibility` / `allowedRender` / `fontSource` / `geometrySource` / `pageSource` | ✅ همه |
| `PageLayout` | `identity` / `page` / `lines` / `juz` / `hizb` / `ayahRefs` / `startsSurah` / `endsSurah` / `basmala` / `hasSurahHeader`؛ آیتم‌های خط (`word` و `element`) همه `positionInLine` دارند و با اندیسِ آرایه می‌خوانند | ✅ همه |
| `WordIdentity` | `surah` / `ayah` / `word` / `key` | ✅ همه |
| `EditionWordMapping` | `editionId` / `semanticKey` / `sourceTokens[]` (`{sourceTokenIndex, sourceWordId, qulId}`) / `mappingStatus` / `mappingEvidence` | ✅ همه |
| `WordGeometry` | `identity` / `page` / `word` / `fragments[]` (`fragmentIndex` / `line` / `box: {x,y,w,h}`) / `coordinateSystem` / `viewBox {minX,minY,width,height} \| null` / `display {viewportWidthCssPx, viewportHeightCssPx, preserveAspectRatio, letterboxOffsetXCssPx, letterboxOffsetYCssPx} \| null` / `basis {width,height,unit,orientation}` (unit با coordinateSystem می‌خواند؛ `'svg-viewbox'` → `'viewbox-unit'`) / `transform {from,to,scaleX,scaleY,offsetX,offsetY}` / `source` / `geometryVersion` / `verificationStatus` (بدونِ `'missing'` — غیبت با `WordGeometryResult`) / `pageAssetId` / `resourceKey` | ✅ همه |
| `WordTiming` | `identity` / `audioAsset` / `word` / `ayahRange {fromMs,toMs}` / `wordRange {startMs,endMs}` / `timingKind` / `timingSource` / `timingRefId` (باید دقیقاً به `audioAsset.audioAssetId` برسد) / `confidence` / `alignment {kind,evidence}` | ✅ همه |
| `AudioAsset` | `audioAssetId` / `reciter` / `reciterName` / `scope` / `surah` / `ayah` / `audioUrl` / `source` / `durationMs` / `sha256` / `hashState` / `licence` / `licenceUrl` / `licenceStatus` (`unverified` پخش را مسدود می‌کند) | ✅ همه |
| `WordAudioController` (ورودی/خروجیِ واقعی) | `loadWordAudioContext(input)` (تنها مرزِ ناهمگام؛ ورودی: `identity` / `adapter` / `resolveMapping` / `timingProvider` / `audioAsset` / `audioLicence: AudioLicenceEvidence`)؛ `createWordAudioController(context: WordAudioContext)`؛ `canPlayWord(word): boolean`؛ `playWord(word): Promise<{ok:true}\|{ok:false;reason}>`؛ `whyNot(word): WordPlaybackBlockReason \| null` | ✅ همه — بدونِ پارامترِ `audioAsset` در متدها (از Context می‌آید)؛ بدونِ `audioLicenceOk: boolean` |
| `RenderResult` | `renderKind` / `rendererGeneration` / `requestedIdentity` / `renderedIdentity` / `fellBack` / `fallbackReason` / `trace {requestedEditionId,editionId,page,sourceKind,assetId,resourceKey,publisher,dataOrigin,licenceStatus,rendererGeneration,visualLimits,contentLimits}` / `uiLabel` | ✅ همه |
| `SourceDiagnostics` | `identity` / `page` / `renderKind` / `rendererGeneration` / `uiLabel` / `provenance` / `assetProvenances` / `fetchMs` / `fetchError` / `parseError` / `fallbackCause` / `flagForcedLegacy {forced,reason}` / `recordedAt` | ✅ همه |
| `EditionAssetRecord` | `assetId` / `bundleId` / `resourceKey` / `kind` / `source` / `sourceUrl` / `sourceVersion` / `sha256` / `hashState` / `licence` / `licenceVersion` / `licenceUrl` / `licenceCondition` / `rightsHolder` / `attribution` / `commercialLimits` / `bundleAllowed` / `bundleNote` / `cacheAllowed` / `cacheNote` / `remoteAllowed` / `remoteNote` / `reviewStatus` / `reviewedAt` / `evidence` | ✅ همه |
| `RenderEligibility` | `kind` / `allowed` / `requiredAssets` / `status` / `reason` / `delivery {bundle,cache,remote,method,methodNote}` | ✅ همه |
| `FallbackRule` | `from` / `to` / `fromIdentity` / `toIdentity` (`null` فقط برای Text Flow عمومی) / `pageAssetId` / `dataOrigin` / `renderKind` / `targetLicence` / `mappingCompatible` / `geometryAvailable` / `capabilitiesLost` / `reason` / `diagnostic` | ✅ همه |
| `RenderingFallback` | `fallbackOrder: FallbackRule[]` / `boundIdentity` / `isAllowed(rule)` / `check(rule): {allowed, checks: FallbackCheck[]}`؛ `checkFallbackRule` هر ۱۲ شرط را چک می‌کند | ✅ همه |
| `RenderOutput` | `RenderOutput = ProviderResult<RenderedPage>`؛ `RenderedPage {render: RenderResult, diagnostics: SourceDiagnostics}`؛ `PageRenderer.render(): Promise<RenderOutput>` | ✅ همه |
| `WordAudioContext` | `identity` / `adapter` / `resolveMapping` / `timingCache: ReadonlyMap<string, WordTimingResult>` / `timingProvenance` / `audioAsset` / `audioLicence: AudioLicenceEvidence` | ✅ همه |
| `DataProvenance` | `assetId` / `resourceKey` / `kind` / `source` / `sourceUrl` / `licenceStatus` / `licence` / `licenceVersion` / `licenceUrl` / `version` / `sha256` / `hashState` / `fetchedAt` / `validationStatus` | ✅ همه |

**نکتهٔ زنجیره:** هر حلقه فقط به حلقهٔ پیشین ارجاع می‌دهد و هیچ حلقه‌ای شناسهٔ حلقهٔ دیگر را حدس نمی‌زند — `WordIdentity` شناسهٔ معنایی است، `EditionWordMapping` نگاشتِ چاپ است، `WordGeometry` مختصاتِ همان چاپ است، `WordTiming` به `AudioAsset` همان قاری بسته است، و `PageRenderer` فقط همان `PageRenderKind`ای را اعلام می‌کند که دارایی‌هایش اجازه می‌دهند.

### کلیدها و مفاهیم جدید در قرارداد (عمدی، با دلیل)

| جدید | چرا جدید است |
|---|---|
| `MushafIdentity.editionId` (`madani-1405` / `madani-1421` / `madani-1441` / `indopak-610`) | در ریپو هیچ شناسهٔ چاپی نیست؛ برچسب «۱۴۰۵» در کد وجود ندارد (`pr1-current-state.md` §۸٫۱). بدون آن، مختصات و fallback چاپ‌به‌چاپ قابل تفکیک نیستند. |
| `WordIdentity.word` یک‌مبنا به‌عنوان هویت کانونی + نگاشت در `EditionWordMapping` | ریپو دو کلید متفاوت دارد؛ قرارداد یکی را کانونی می‌کند و دیگری را نگاشت نگه می‌دارد تا قاطی نشوند؛ شناسه‌های QUL/تنزیل/V2 در `WordIdentity` نیستند. |
| `WordGeometry` + `fragments` + `coordinateSystem` + `basis` + `transform` + `verificationStatus` | هیچ مختصات کلمه‌ای در ریپو نیست؛ هر پاره هندسهٔ مستقلِ خودش را دارد و دستگاهِ مختصات صریح است. |
| `PageRenderKind` (facsimile / derived-vector / reconstructed-layout / text-flow / unknown) + `RendererGeneration` (`legacy` / `unified`) + `RenderResult.trace` + `uiLabel` + `requestedIdentity` / `renderedIdentity` | در ریپو هیچ پرچمی نیست که «بازسازی» را از «صفحهٔ واقعی» جدا کند؛ Boolean آزادِ نسخهٔ پیشین (`isRealPrintedPage`) این تضمین را نمی‌داد و حذف شد. `legacy` نسلِ رندرر است، نه نوعِ خروجی — رندررِ legacy می‌تواند هر نوعِ خروجی‌ای بدهد و اگر نوعِ خروجی اثبات نشد، نتیجه `unknown` است. `renderedIdentity` برای Text Flow عمومی `null` است تا هویتِ چاپ جعل نشود. |
| `EditionAssetManifest` + `EditionAssetRecord` | مجوز و منشأ در سطحِ کلِ Edition کافی نیست؛ هر دارایی (متن، چیدمان، فونت، گلیف، تصویر، بردار، هندسه، تایمینگ، دادهٔ مشتق‌شده) رکوردِ جدا دارد و وضعیتِ کلِ چاپ از آن‌ها محاسبه می‌شود. |
| `EditionWordMapping` (`sourceTokens[]` / `mappingStatus` / `mappingEvidence`) | شناسه‌های مخصوصِ Provider در `WordIdentity` نیستند؛ نگاشتِ هر چاپ جدا ثبت می‌شود. `sourceTokens` آرایه است تا ادغام (چند توکن → یک هویتِ معنایی) و تقسیم (یک توکن → چند هویتِ معنایی) بدونِ گم‌شدنِ توکن ثبت شوند — مثل ۳۷:۱۳۰ که هر دو توکن (ایندکس‌های ۲ و ۳، `qulId: 61958`) در یک رکورد با `mappingStatus: 'merged'` می‌آیند. |
| `AudioAsset` + `WordTiming.ayahRange` / `wordRange` + `TimingKind` در قرارداد | تایمینگ بدون مبدأ زمانیِ صریح مبهم بود؛ `TimingKind` در نسخهٔ پیشین تعریف شده بود ولی استفاده نمی‌شد؛ `confidence` عددیِ بدونِ مدرک (مثل `0.92`) ممنوع شد. |
| `WordAudioController` (§۴٫۱۳) | در نسخهٔ پیشین فقط نام برده شده بود و اینترفیس نداشت؛ قراردادِ واقعیِ پخشِ کلمه (قابلیت‌سنجی، پخش، توقف، مکث، تکرار، لغو، وضعیت، دلیلِ مسدودیت) اینجاست. |
| `EditionManifest.licenceStatus / renderEligibility / allowedRender / verification` + `EditionAssetManifest` | وضعیت مجوز در ریپو فقط در `THIRD_PARTY_NOTICES.md` به‌صورت متن است، نه نوع داده‌ای؛ قرارداد آن را به فیلدِ مشتق‌شده از دارایی‌ها تبدیل می‌کند — یک وضعیتِ کلی برای کلِ Edition کافی نیست؛ مجوزِ هر نوعِ رندر جدا از دارایی‌های همان نوع محاسبه می‌شود (`RenderEligibility`). |
| `PageElement` + `EditionElementMapping` + `PageLine.items` | صفحهٔ مصحف فقط کلمه نیست — نشانِ پایانِ آیه، وقف، سجده، جزء/حزب، ربع و سربرگ، عناصرِ غیرکلمه‌اند و هرگز با `WordIdentity` ثبت نمی‌شوند؛ ترتیبِ مخلوطِ «کلمه + نشان» در یک خط با آرایهٔ واحدِ `items` حفظ می‌شود. |
| `ProviderResult<T>` + `DataProvenance` کامل | منشأ در ریپو فقط در اسناد است، نه همراهِ داده؛ قرارداد، داده و منشأِ همان داده را اتمی در یک پاکت حمل می‌کند — شکست، خطای صریح با نوع و Diagnostic دارد، نه `null` بی‌صدا. |
| `WordTimingResult` (Union: ‏`real` / ‏`estimated` / ‏`absent`) + `WordTiming.alignment` | نبودِ تایمینگ در نسخهٔ پیشین با `timingKind: 'none'` و بازهٔ الزامی تناقض داشت؛ Union، غیبت را بدونِ بازهٔ جعلی نشان می‌دهد. `alignment` ثابت می‌کند تایمینگ دقیقاً برای کدام فایلِ صوتی ساخته شده — صرفِ یکی‌بودنِ قاری کافی نیست. |
| `WordAudioContext` + `loadWordAudioContext` + `createWordAudioController` | در نسخهٔ پیشین، متدهای کنترل‌کننده فقط `WordIdentity` و `AudioAsset` می‌گرفتند در حالی که متن، حلِ چاپ/نگاشت/تایمینگ/مجوز را هم می‌خواست؛ Context همهٔ آن را یک‌جا و صریح تزریق می‌کند — بدونِ وابستگیِ پنهان. `loadWordAudioContext` تنها مرزِ ناهمگام است (تایمینگ در `timingCache` قفل می‌شود) و پس از آن `canPlayWord` / `whyNot` همگام و فقط روی کشِ معتبرند؛ `audioLicenceOk: boolean` با `AudioLicenceEvidence` (وضعیت + مدرک + شرط + دسترسیِ remote/cache) جایگزین شد. |
| `SourceDiagnostics` | در ریپو هیچ ثبت منشأ/خطا/زمان fetch برای صفحهٔ نمایش‌داده‌شده نیست. |
| `MushafInteractionLayer` به‌عنوان اینترفیس جدا | منطق تپ/چشم/peek امروز در سه کامپوننت جدا پخش است؛ قرارداد آن را یک لایهٔ مشترک می‌کند. |
| `quran.mushaf_engine` (flag، پیش‌فرض `legacy`) | در ریپو نیست (grep صفر)؛ از PR-1B §۶٫۴ گرفته شده است، نه از کد. |
| `WordTiming.timingKind` / `timingSource` / `confidence` | ریپو `TimingSource` را دارد ولی پرچم «تخمینی» را روی سگمنتِ تکی نگه نمی‌دارد؛ قرارداد `TimingKind` را در `WordTiming` استفاده می‌کند، `timingSource` را ساختارِ کنترل‌شده می‌کند و `confidence` را تا اندازه‌گیری `null` نگه می‌دارد تا `playWord` هرگز تخمین را به‌عنوان سگمنت واقعی جا نزند. |

### پیوند با معماری PR-1B §۷

این قرارداد، ۱۰ مؤلفهٔ §۷ را به ۱۲ مدل نگاشت می‌کند: `MushafIdentity` (۱) و `MushafEdition` (≈ `EditionManifest`، ۲) و `PageLayout` (۳) و `PageRenderer` (۴) و `WordGeometry` (۵) و `AyahGeometry` (۶ در §۷ — در این قرارداد مدل جدا نیست، بلکه از اجتماع جعبه‌های همان آیه در `WordGeometry` مشتق می‌شود؛ جایی که جعبه نیست، چندضلعی آیهٔ SVG با برچسب «سطح کلمه ندارد» جای آن را می‌گیرد) و `WordAudioController` (۷ در §۷ — در این قرارداد اینترفیسِ مستقلِ خودش را در §۴٫۱۳ دارد و مرزِ مسئولیتش با `MushafInteractionLayer` (۱۲) صریح است) و `MushafInteractionLayer` (۸) و `MushafDataProvider` (۹) و `RenderingFallback` (۱۰)، به‌علاوهٔ `WordIdentity` (۴) و `PageDataAdapter` (۸) و `SourceDiagnostics` (۱۱) که §۷ آن‌ها را صریح مدل نکرده بود.

### موارد «نامشخص» در قرارداد — حدس زده نشد

1. **مختصات کلمه برای هر چاپ:** هیچ جعبه‌ای در ریپو نیست؛ `geometrySource` برای همهٔ چاپ‌ها `null` است.
2. **تصویر قاب‌دار دارای مجوز برای ۱۴۰۵/۱۴۲۱:** هیچ منبعی نیست؛ `pageSource` برای هر دو `null` است.
3. **چیدمان و مجوز V1 ‏۱۴۰۵:** در کد نیست؛ جزئیات منبع QUL برای v1 در PR-1 باز/تأیید نشد؛ `printYearHijri` و `publisher` برای ۱۴۰۵ «نامشخص»‌اند.
4. **مجوز فونت‌های QCF و گلیف‌های QPC V2/V4:** «تأییدنشده» (تعارض ToS ترتیل حل‌نشده)؛ `licenceStatus` آن‌ها `unverified` است.
5. **`LICENSE` داخل باندل `quran-svg-elements`:** در این مرحله راستی‌آزمایی نشد (fetch از CDN تایم‌اوت خورد — PR-1B §۵)؛ پس `licenceStatus` آن `unverified` است، نه `verified` و نه `conditional` («LICENSE باندل خوانده نشده» شرطِ دقیق و قابلِ اثبات نیست — §۴٫۲).
6. **پوشش سگمنت واقعی تایمینگ برای قاری‌های پیش‌فرض:** اندازه‌گیری نشده است؛ `confidence` سگمنت‌ها تا اندازه‌گیری «نامشخص» است.
7. **تعداد خطوط صفحهٔ هندوپاک (۶۱۰ صفحه):** در ریپو ثبت نشده بود — در §۶ این گزارش اندازه‌گیری شد: ۸ خط در ۲ صفحه، ۱۰ خط در ۱ صفحه، ۱۵ خط در ۶۰۷ صفحه؛ پس `linesPerPage` برای هندوپاک «۱۵ (با دو استثنا)» است، نه `null`.
8. **قواعد فقهیِ هر چاپ (بسملهٔ فاتحه، سجده‌ها به‌ازای مذهب):** در کد به‌صورت قاعدهٔ نسخه‌دار نیست؛ فقط فهرست ۱۵ کلمهٔ سجدهٔ چاپی (`sajdaWords`) در داده هست. پس این قواعد در `EditionManifest` به‌عنوان پیکربندیِ draft ثبت می‌شوند، نه به‌عنوان فیلد سخت‌کدشده.
9. **ابعاد مرجع (`basis`) هر چاپ:** تا منبع تصویر مشخص نشود «نامشخص» است.
10. **دسترسی ایران به `raw.githubusercontent.com`:** «تأییدنشده» (`quran-svg-page.ts:30-36`)؛ provider باید همان‌مبدأ را اول امتحان کند.
11. **اختلافِ یک‌واحدیِ شمارشِ کلماتِ معنایی:** ۷۷٬۴۳۲ (corpus ‏`quran-svg-elements`، سند PR-1) در برابر ۷۷٬۴۳۳ اسلاتِ V2 در خودِ ریپو (`quran-mushaf-v4.ts:15`، ‏`hifz-page-render.ts:244`) — علت حل‌نشده است؛ هر دو عدد با مدرکِ جدا در §۶٫۳ و §۸٫۳ (تستِ ۲٫۱) ثبت شده‌اند و ۸۳٬۶۶۸ با هیچ‌یک قاطی نمی‌شود.
12. **رندرِ واقعیِ مرورگر برای بسملهٔ QCF_BSML و محتوای زنجیرهٔ `morx` فونت:** در این بازبینی مشاهده/بررسی نشد و «تأییدنشده» می‌ماند (رجوع به §۱۱).

---

## ۵. دیاگرام معماری (Mermaid)

جریان داده از `EditionManifest` شروع می‌شود و از Provider و Adapter به Engine و Renderer می‌رسد. `WordIdentity` و `WordGeometry` و `WordTiming` مستقل‌اند و فقط در لایهٔ تعامل به هم متصل می‌شوند. سه مصرف‌کننده (عمومی، حفظ، کودکان) مستقل باقی می‌مانند و از یک Engine مشترک استفاده می‌کنند. Flag پیش‌فرض `legacy` است و رندررهای legacy در کنار موتور می‌مانند.

```mermaid
flowchart TD
    subgraph Sources["منابع داده — هر چاپ جدا"]
        QV2["QPC V2 / 1421<br/>layout + glyphs<br/>در ریپو"]
        QV1["QPC V1 / 1405<br/>❌ در ریپو نیست<br/>QUL منبع ۱۵"]
        QV4["QPC V4 / 1441<br/>layout + glyphs<br/>+ elements boxes"]
        IP["IndoPak 610<br/>DK layout + OFL font<br/>بدون جزء/حزب"]
    end

    EM["EditionManifest + EditionAssetManifest<br/>editionId · per-asset licence · per-kind eligibility · allowedRender (derived)"]
    DP["MushafDataProvider<br/>fetch · cache · ProviderResult envelope · licence gate"]
    PA["PageDataAdapter<br/>to PageLayout / WordGeometry / WordTiming<br/>fail-closed"]
    ENG["UnifiedMushafEngine<br/>MushafIdentity + PageLayout"]
    PR["PageRenderer<br/>facsimile · derived-vector · reconstructed-layout · text-flow · unknown<br/>generation: legacy / unified<br/>render(): Promise&lt;RenderOutput&gt;"]
    FB["RenderingFallback<br/>facsimile → derived-vector → reconstructed-layout → qpc1-lines → flowing-text<br/>boundIdentity: same edition + same riwaya · never changes edition/riwaya<br/>compatibility matrix, not array order"]
    SD["SourceDiagnostics<br/>منبع واقعی · خطا · علت fallback · flagForcedLegacy"]
    EC["تغییرِ چاپ (عملیاتِ مستقلِ کاربر)<br/>Adapter + نگاشتِ معناییِ راستی‌آزمایی‌شده<br/>هرگز سقوطِ خودکار نیست"]

    Sources --> DP
    EM --> DP
    DP --> PA
    PA --> ENG
    ENG --> PR
    ENG --> FB
    FB --> PR
    PR --> SD
    FB --> SD
    EC -.-> ENG

    WI["WordIdentity<br/>surah:ayah:word"]
    EWM["EditionWordMapping<br/>sourceTokens[] · mappingStatus"]
    WG["WordGeometry<br/>fragments · coordinateSystem · viewBox · display<br/>svg-viewbox → css-px (explicit only)"]
    WT["WordTiming<br/>ayahRange · wordRange · TimingKind"]
    AA["AudioAsset<br/>reciter · scope · audioUrl"]
    WAC["WordAudioController<br/>playWord · stop · repeat · whyNot<br/>never falls back to ayah playback"]
    IL["MushafInteractionLayer<br/>hit-test · highlight · hide/reveal · wordbar-tap"]

    WI -.-> IL
    EWM -.-> IL
    WG -.-> IL
    WT -.-> WAC
    AA -.-> WAC
    IL -.-> WAC
    IL -.-> ENG
    IL -.-> PR

    IL --> GEN["عمومی<br/>QuranMushafPage"]
    IL --> HIF["حفاظ<br/>renderPageSection"]
    IL --> CHI["کودکان<br/>QuranMushafV2Page"]

    FLAG["quran.mushaf_engine<br/>پیش‌فرض legacy · per-section"]
    FLAG -.-> GEN
    FLAG -.-> HIF
    FLAG -.-> CHI
    FLAG -.-> ENG

    LEG["Legacy renderers<br/>SVG · V2 · V4 · DK · QPC1 · متن تنزیل<br/>هرگز حذف نمی‌شوند"]
    LEG -.-> GEN
    LEG -.-> HIF
    LEG -.-> CHI
```

**خواندن دیاگرام:**
- پیکان‌های توپر = جریان داده؛ پیکان‌های نقطه‌چین = رویدادِ لایهٔ تعامل، یا کنترلِ flag، یا عملیاتِ مستقلِ تغییرِ چاپ.
- لایهٔ تعامل فقط رویداد می‌فرستد، داده نمی‌گیرد: `WI`/`EWM`/`WG` (داده) نقطه‌چین به `IL` می‌رسند تا hit-test انجام شود؛ `IL` رویدادِ پخش را نقطه‌چین به `WAC` می‌فرستد و رویدادِ چشم/ژست/انتخاب را نقطه‌چین به `ENG`/`PR` می‌فرستد. هیچ پیکانِ توپری از `ENG`/`PR` به `IL` نیست — موتور و رندرر به لایهٔ تعامل داده تزریق نمی‌کنند.
- `WordIdentity` و `WordGeometry` و `WordTiming` هیچ پیکانی به هم ندارند — هر سه فقط از راه `MushafInteractionLayer` و `WordAudioController` به هم می‌رسند؛ یعنی هویت معنایی، مختصات چاپی، و زمان‌بندی صوتی سه دنیای جدا هستند و فقط وقتی کاربر روی یک کلمه تپ می‌کند، در همان نقطه به هم می‌رسند. `WordAudioController` تنها جایی است که پخشِ کلمه تصمیم گرفته می‌شود؛ `wordbar-tap` فقط رویداد است، نه قراردادِ پخش.
- `RenderingFallback` و `SourceDiagnostics` کنار `PageRenderer` می‌ایستند، نه زیر آن — سقوط، تصمیم رندرر نیست؛ زنجیرهٔ جداست و diagnostics فقط ثبت می‌کند. `FB` با `boundIdentity` به موتور وصل است و مرحلهٔ حل‌شده را به `PR` می‌دهد (`FB --> PR`)؛ سقوط هرگز چاپ یا روایت را عوض نمی‌کند.
- تغییرِ چاپ، مسیرِ جدا در دیاگرام دارد (`EC -.-> ENG`): عملیاتِ مستقلِ کاربر با Adapter و نگاشتِ معناییِ راستی‌آزمایی‌شده — هرگز سقوطِ خودکار نیست و هیچ پیکانی از `FB` به `EC` نیست.
- `Legacy renderers` با پیکان نقطه‌چین به هر سه بخش وصل‌اند: موتور تازه، جایگزینِ legacy نیست؛ موازیِ آن است و flag تصمیم می‌گیرد کدام مسیر رندر شود. `legacy` نسلِ رندرر است، نه نوعِ خروجی — گرهِ `PageRenderer` دیگر `legacy` را در فهرستِ نوعِ خروجی ندارد.

---

## ۶. جدول Adapterها — چهار منبع، هیچ‌کدام معادل دیگری نیست

**یافتهٔ کلیدیِ پیشاپیش:** در هیچ‌یک از چهار چاپ، **هندسهٔ واقعی کلمه (جعبهٔ x/y) در ریپو وجود ندارد**. تنها منبع جعبهٔ کلمه، `quran-svg-elements` است (فقط V4 ‏۱۴۴۱) که اصلاً در ریپو vendor نشده است (جست‌وجوی `quran-svg-elements` در `apps/` و `docs/` صفر نتیجه). پس هر چهار آداپتور امروز «چیدمان + گلیف/فونت» دارند، نه «صفحه + جعبهٔ کلمه».

### ۶٫۱ آداپتور QPC V2 / ۱۴۲۱

**موجود / مفقود:**

| داده | وضعیت | مدرکِ خوانده‌شده |
|---|---|---|
| چیدمان کامل ۶۰۴ صفحه | ✅ موجود | `apps/web/public/quran-mushaf-v2.json` — ‏۱٬۱۲۸٬۲۵۴ بایت، `version: 1`، آرایهٔ `pages` با ۶۰۴ عضو؛ `rubAyahs` ‏۱۹۹ عضو، `sajdaWords` ‏۱۵ عضو |
| ایندکس سبک | ✅ موجود | `quran-mushaf-v2-index.json` — ‏۹٬۰۶۴ بایت، `pageCount: 604`، `pageFirstAyahs` ‏۶۰۴ عضو (اول `[1,1,1]`، آخر `[112,1,604]`) |
| چانک صفحه | ✅ موجود | `quran-mushaf-v2-pages/` — ‏۶۰۴ فایل؛ نمونهٔ خوانده‌شدهٔ p1: کلیدها `n/juz/hizb/lines`، ‏۸ خط؛ خط‌ها از نوع `h` (سربرگ سوره)، `b` (بسمله)، `x` (متن) |
| نقشهٔ گلیف کلمه‌به‌کلمه | ✅ موجود | `quran-mushaf-v2-glyphs/` — ‏۶۰۴ فایل؛ p1: ‏۳۶ ورودی، کلید = شناسهٔ QUL (رشتهٔ `"1"` تا `"36"`)، مقدار = ۱ تا ۳ کاراکتر PUA؛ مجموع کل ورودی‌ها **۸۳٬۶۶۸** (شمرده‌شده) |
| طرح کلید کلمه | ✅ موجود | کلید یکتا `surah:ayah:tanzil-token-index` + شناسهٔ QUL؛ استثنای مستند ادغام `37:130` (دو توکن تنزیل، یک شناسهٔ QUL) |
| تعداد خط در صفحه | ✅ موجود | شمارش‌شده روی هر ۶۰۴ چانک: ۸ خط در ۲ صفحه (ص ۱ و ۲)، ۱۵ خط در ۶۰۲ صفحه |
| فونت صفحه‌ای | ✅ موجود | `public/fonts/qcf-v2/` — ‏۶۰۴ فایل `p{NNN}.woff2` + ‏`EULA.txt` (‏۱٬۲۶۷ بایت)؛ قاعدهٔ نام‌گذاری `QCF2NNN` برای همهٔ ۶۰۴ صفحه (طبق رکورد THIRD_PARTY_NOTICES) |
| هندسهٔ واقعی کلمه (جعبهٔ x/y) | ❌ مفقود | در هیچ فایل V2 کلید `box`/`bbox`/مختصات `y` نیست؛ کلید `x` در این فایل‌ها **متن کلمه** است، نه مختصات. سگمنت‌ها فقط `f/l/seg` با `q` = شناسهٔ QUL و `s/a/w/n/e` دارند — یعنی ترتیب و مرز خط، نه پیکسل |
| تصویر صفحهٔ چاپی (قاب‌دار) | ❌ مفقود | هیچ فایل تصویری V2 در ریپو نیست؛ مسیر SVG زنده از `quran-svg` می‌آید (فقط چاپ‌های ۱۴۴۱–۱۴۴۳، بدون قاب) |
| بسملهٔ دارای گلیف | ❌ مفقود | چیدمان برای خط بسمله شناسهٔ گلیف نمی‌دهد؛ بسمله با فونت جداگانهٔ `QCF_BSML` رندر می‌شود |

**طرح داده (نمونهٔ واقعی p1، خط ۲):** `{"t":"x","f":1,"l":5,"seg":[{"s":1,"a":1,"w":0,"n":4,"q":1,"e":1}],"c":1}` — یعنی خط از شناسهٔ QUL ‏۱ تا ۵، یک سگمنت از سورهٔ ۱ آیهٔ ۱ با ۴ کلمه، `e=1` یعنی پایان آیه در همین خط است. `c` پرچم خط است، نه مختصات.

**لایسنس:**

| لایه | حکم | منبع رسمی + پیوند مستقیم |
|---|---|---|
| چیدمان V2 | **تأییدنشده** (تنزل از PR-1) | صفحهٔ کپی‌رایت خودِ منبع، زنده خوانده شد: «We don't have copyright information for this resource.» — https://qul.tarteel.ai/resources/10/copyright ؛ صفحهٔ Issue #596 هم زنده خوانده شد و **فقط متن سؤال** را نشان می‌دهد (۴۸ خط، بدون پاسخ نگهدارنده) — https://github.com/TarteelAI/quranic-universal-library/issues/596 . پاسخِ نقل‌شده در PR-1 («layouts free…») فقط به‌صورت نقل‌قول ثانویه در ریپو (`THIRD_PARTY_NOTICES.md` + فیلد `source` خودِ `quran-mushaf-v2.json`) باقی مانده و روی صفحهٔ زنده قابل راستی‌آزمایی نیست |
| اسکریپت گلیف QPC V2 | **تأییدنشده** | صفحهٔ کپی‌رایت منبع ۶۱ در PR-1 خوانده شد: بدون اطلاعات کپی‌رایت؛ در `quran-mushaf-v2.json` (فیلد `source`) هم صریح آمده: «The glyph script + layout data are licence-UNCLEAR» |
| فونت‌های صفحه‌ای QCF2 | **تأییدنشده** | متن کامل EULA ‏۲۰۱۰ مجمع در ریپوست: `apps/web/public/fonts/qcf-v2/EULA.txt` («…cannot be Sold, Modified, Altered, Translated, Reverse Engineered…»)؛ ولی منشأ فایل‌های Drive (دانلود QUL یا qurancomplex) نامعلوم است و صفحهٔ کپی‌رایت زندهٔ مجمع (`dm.qurancomplex.gov.sa/copyright-2/`) در ۲۰۲۶-۱۱-۰۷ خوانده نشد. تبدیل TTF→WOFF2 در `THIRD_PARTY_NOTICES.md` صریحاً «SILENT» (تأییدنشده) ثبت شده است |
| متن تنزیل (کلمات) | ✅ CC BY 3.0 | Tanzil Uthmani v1.1 — https://tanzil.net (رکورد در `THIRD_PARTY_NOTICES.md`؛ هش فایل سرور در این مرحله دوباره محاسبه نشد) |
| تعارض Tarteel ToS | ⚠️ حل‌نشده | شرایط خدمات ترتیل (`tarteel.ai/terms`، به‌روز ۲۰۲۶-۱۱-۰۳، در PR-1 خوانده شد): ممنوعیت کپی‌برداری از سرویس، جمع‌آوری انبوه، و ساخت محصول روی سرویس — اگر فایل‌های Drive از کپیِ توزیع‌شده داخل اپ ترتیل آمده باشند، تعارض پابرجاست |

**تبدیل‌های لازم / چه چیزی نباید تبدیل یا حدس زده شود:**
- **لازم:** نرمال‌سازی چانک‌ها به قرارداد `PageLayout` (خط/سگمنت/`lead`/`c`) بدون تغییر ترتیب کلمات؛ سگمنت‌سازی فعلی (`f/l/seg` + `q`) مستقیم قابل‌مصرف است. نگاشت کلید دوگانه (QUL id ↔ ‏`surah:ayah:word`) با همان قاعدهٔ موجود در `quran-mushaf-v2.ts`، شامل استثنای `37:130` و بسملهٔ بدون گلیف. پین نسخه/تاریخ چیدمان QUL (changelog چیدمان ۱۲ در PR-1 نشان داد صفحات ۴۴۳ و ۴۷۲ در ۲۰۲۶-۰۹-۳۰ اصلاح شده‌اند — داده در حال اصلاح است).
- **نباید:** از `f/l/seg` مختصات پیکسل نسازید — هیچ x/yای در داده نیست؛ جعبهٔ کلمه باید از دیتاست جدا بیاید، نه از حدس روی ترتیب خط. برچسب «۱۴۰۵» را به V2 نچسبانید (بخش ۶٫۲)؛ V2 فقط ۱۴۲۱ است. لایسنس را از اظهار #596 نتیجه نگیرید تا وقتی پاسخ روی صفحهٔ زنده دیده نشده است؛ برای انتشار عمومی تأیید کتبی لازم است.

### ۶٫۲ آداپتور QPC V1 / ۱۴۰۵

**موجود / مفقود:**

| داده | وضعیت | مدرک |
|---|---|---|
| چیدمان ۱۴۰۵ در ریپو | ❌ **کامل مفقود** | هیچ فایلی با نام/محتوای V1/1405 در `apps/web/public` نیست؛ جست‌وجوی `git grep -i 1405` در کل درخت فقط سه ارجاعِ غیر-داده‌ای می‌دهد (پایین) و بقیهٔ برخوردها شناسه‌های عددی QUL (مثل `g:1405` در چانک‌های DK) هستند، نه دادهٔ ۱۴۰۵ |
| فونت ۱۴۰۵ در ریپو | ❌ مفقود | پوشه‌های فونت فقط `qcf-v2/` و `qcf-v4-tajweed/` و `qcf-bsml/` و `digital-khatt/` و فونت‌های روایتی Uthmanic هستند؛ هیچ `qcf-v1`ای نیست |
| مسیر کد ۱۴۰۵ | ❌ مفقود | هیچ `loadV1`/`qpc-v1`/branchای در `apps/web` نیست؛ حفظ عملاً روی چیدمان V2 ‏(۱۴۲۱) + گلیف V4 است |
| اسکن/تصویر ۱۴۰۵ در ریپو | ❌ مفقود | تنها «۱۴۰۵ واقعی» در کل فضای کاری، فایل مرجعِ فقط‌خواندنی `~/workspace/mushaf-real-pages/refs/old-574.png` است (یک صفحه، مجوز اسکن بررسی‌نشده) — نه در ریپو، نه قابل‌مصرف در محصول |
| چیدمان ۱۴۰۵ **خارج ریپو** (کاتالوگ QUL) | ⚠️ موجود ولی دانلودنشده | منبع ۱۵ QUL، زنده خوانده شد: «KFGQPC V1 layout, printed in 1405H by the King Fahad Glorious Quran Printing Complex. This layout features 604 pages with 15 lines per page.» — https://qul.tarteel.ai/resources/mushaf-layout/15 ؛ منابع مرتبط همان صفحه: «QPC V1 Font Page by Page» و «QPC V1 Glyphs - Word by Word»؛ در `docs/quran/hifz-data-lineage.md` §۲۰٫۲ هم ثبت شده (منبع ۱۵ = V1 ‏۱۴۰۵، فونت ۲۳۸ = QPC V1 Font با changelog فعال اکتبر ۲۰۲۶) |

**سه ارجاع غیر-داده‌ای «۱۴۰۵» در کد (دامِ برچسب):**
- `apps/web/messages/en.json:473` — برچسب UI: `"hifzDisplayMushafDesc": "Madinah Mushaf 1405 — page by page, swipe to turn"` — در حالی که حفظ واقعاً V2 ‏۱۴۲۱ رندر می‌کند. **برچسب، داده نیست.**
- `apps/web/components/QuranChildren.tsx:14` — کامنت: «Hifz (1405) is untouched.»
- `apps/web/components/hifz-study/__tests__/hifz-page1-fidelity.test.tsx:5` — کامنت: «Madani Mushaf 1405 page 1.»

**نتیجهٔ ارزیابی:** آداپتور V1 از دادهٔ ریپو **قابل ساخت نیست** — داده کاملاً مفقود است و منبعِ ۱۴۰۵ «نامشخص» می‌ماند تا وقتی چیدمان/فونت/اسکن از یک منبع دارای مجوز تهیه شود. نزدیک‌ترین کاندیدِ خارجی فقط کاتالوگ QUL (منبع ۱۵ + فونت ۲۳۸ + گلیف V1) است که دانلودش نیازمند حساب کاربری است (HTTP ‏۴۰۱ طبق رکورد ریپو) و لایسنس ندارد. هیچ منبع ۱۴۰۵ای نباید ساخته/حدس زده شود. (تذکر: یادداشت قدیمی PR-1 از یک «منبع ۲۲» در نتایج جست‌وجوی QUL برای V1 خبر می‌دهد که صفحه‌اش هرگز باز نشد — آن را منبع دوم حساب نمی‌کنم.)

**لایسنس:**

| لایه | حکم | منبع رسمی + پیوند مستقیم |
|---|---|---|
| چیدمان V1 ‏(QUL منبع ۱۵) | **تأییدنشده** | صفحهٔ کپی‌رایت، زنده خوانده شد: «We don't have copyright information for this resource.» — https://qul.tarteel.ai/resources/15/copyright |
| فونت QPC V1 ‏(QUL منبع ۲۳۸) | **تأییدنشده** | صفحهٔ لایسنس در PR-1 باز/تأیید نشد؛ فقط وجودش در فهرست QUL ثبت است |
| اسکریپت گلیف V1 | **تأییدنشده** | فقط به‌عنوان «منبع مرتبط» در صفحهٔ ۱۵ دیده شد؛ صفحه‌اش باز نشد |
| اثر چاپی مجمع (زیرین) | ✅ قابل‌استفاده با شرط | بیانیهٔ استفادهٔ رایگان مجمع — https://qurancomplex.gov.sa/mushaf-printing (مستقیم خوانده شد در PR-1، بازخوانی PR-1B ‏۲۰۲۶-۱۱-۲۴)؛ فقط اثر/نسخهٔ برداری را پوشش می‌دهد، نه منبع تصویر یا فایل خاص را |

**تبدیل‌های لازم / چه چیزی نباید تبدیل یا حدس زده شود:**
- **لازم (پیش‌نیاز، نه ساخت):** تهیهٔ چیدمان V1 از QUL (منبع ۱۵) یا منبع جایگزینِ دارای مجوز + تأیید کتبی لایسنس + پین نسخه؛ بعد فونت صفحه‌ای V1 (منبع ۲۳۸) و گلیف V1؛ بعد دیتاست جعبهٔ کلمهٔ مخصوص ۱۴۰۵ (از صفر ساخته شود، نه منتقل‌شده از V2/V4).
- **نباید:** چیدمان V2 را با برچسب «۱۴۰۵» مصرف نکنید — ۳۶ صفحه بین QPC1 و V2 جابه‌جایی آیه دارند (فهرست PR-1B §۲) و V1 با V2 در خط‌شکست فرق می‌کند. هندسهٔ V2/V4 یا فونت QCF2/QCF4 را روی ۱۴۰۵ نگذارید؛ هر چاپ هندسه و فونت خودش را می‌خواهد. اسکن `old-574.png` را مبنای محصول نگیرید (تک‌صفحه، مجوز اسکن بررسی‌نشده).

### ۶٫۳ آداپتور QPC V4 / ۱۴۴۱

**موجود / مفقود:**

| داده | وضعیت | مدرکِ خوانده‌شده |
|---|---|---|
| چیدمان کامل ۶۰۴ صفحه | ✅ موجود | `apps/web/public/quran-mushaf-v4.json` — ‏۱٬۱۱۵٬۷۴۱ بایت، `source: "QUL qpc_v4_layout + QPC V4 glyph script (see THIRD_PARTY_NOTICES.md)"`، ‏۶۰۴ صفحه |
| چانک صفحه | ✅ موجود | `quran-mushaf-v4-pages/` — ‏۶۰۴ فایل؛ همان شکل `V2Page` (برای عبور از `expandV2Page`) |
| نقشهٔ گلیف مطالعه (تجوید) | ✅ موجود | `quran-mushaf-v4-glyphs/` — ‏۶۰۴ فایل، کلید `surah:ayah:word` (ترتیب کلمهٔ واقعی، یک‌مبنا)؛ p1: ‏۳۶ ورودی |
| نقشهٔ گلیف خواننده (re-keyed) | ✅ موجود | `quran-mushaf-v4qpc-glyphs/` — ‏۶۰۴ فایل، کلید شناسهٔ QUL؛ تولیدشده با `scripts/generate-quran-mushaf-v4.py` از روی نقشهٔ مطالعه |
| فایل کامل تجوید | ✅ موجود ولی **در زمان اجرا مصرف نمی‌شود** | `quran-mushaf-v4-tajweed.json` — ‏۷٬۸۲۴٬۹۰۴ بایت، ‏۸۳٬۶۶۸ ورودی با کلید `surah:ayah:word` و فیلدهای `{id, surah, ayah, word, location, text}`؛ جست‌وجو در کد: هیچ fetchای به آن نیست — فقط ورودیِ اسکریپت `scripts/split-quran-mushaf-v4-glyphs.py` و ذکر در کامنت سربرگ `quran-mushaf-v4.ts:5` و README فونت است |
| فونت تجوید صفحه‌ای | ✅ موجود | `public/fonts/qcf-v4-tajweed/` — ‏۶۰۴ فایل `p{NNN}.woff2` + ‏`README.md` (بدون `EULA.txt`، برخلاف qcf-v2)؛ فونت COLR با پالت ۰؛ **استثنای مستند:** `p328.woff2` در CDN نبود (HTTP ‏۴۰۴) و TTF آن با fontTools به WOFF2 تبدیل شد (تعداد گلیف ۳۶۷ پیش/پس یکسان) |
| قاعدهٔ گلیف-دربرابر-متن | ✅ موجود | `quran-mushaf-v4.ts` سربرگ کامل: گلیف فقط وقتی کلمه در حالت ساده است؛ بسملهٔ پیشوندِ آیهٔ ۱ (سوره‌های ۲–۱۱۴) در دادهٔ V4 نیست؛ نشانهٔ وقف به گلیف کلمهٔ پیشین می‌چسبد؛ آخرین ورودی هر آیه نشان پایان آیه است، نه کلمه؛ ادغام `37:130` |
| هندسهٔ واقعی کلمه در ریپو | ❌ مفقود | مثل V2 — هیچ `box`/مختصاتی در فایل‌های V4 نیست |
| هندسهٔ واقعی کلمه **خارج ریپو** | ✅ موجود — فقط برای V4 | `quran-svg-elements` (v2.0.0): سایدکار `index/by-page/001.json` با `box: [x0, y0, x1, y1]` (دو رقم اعشار) در viewBox ‏`0 0 345 550`، کلید `surah:ayah:word`؛ ‏۷۷٬۴۳۲ کلمه، ‏۶۰۴ صفحه؛ **ولی در ریپو vendor نشده و هیچ کدی آن را مصرف نمی‌کند**. توجه: ریپو ۷۷٬۴۳۳ اسلاتِ V2 می‌شمرد (`quran-mushaf-v4.ts:15`) — اختلافِ یک‌واحدی با ۷۷٬۴۳۲ حل‌نشده است (§۱۰٫۳) |
| تصویر صفحهٔ چاپی (قاب‌دار) | ❌ مفقود | باندل elements هم قاب/سربرگ/شمارهٔ چاپی را حذف کرده (استنتاج PR-1 از `PROVENANCE.md` مخزن خواهر؛ فایل SVG مستقیم در PR-1 دیده نشد) |

**ادعای p1 (راستی‌آزمایی‌شده):** `quran-mushaf-v4-pages/p1.json` بایت‌به‌بایت با V2 یکسان است (SHA-256 یکسان `84719a1c…9e1e`، هر دو خوانده شد). **اما این فقط صفحهٔ ۱ است** — مقایسهٔ کامل ۶۰۴ صفحه که PR-1 انجام نداده بود، در این مرحله اجرا شد (پایین).

**لایسنس:**

| لایه | حکم | منبع رسمی + پیوند مستقیم |
|---|---|---|
| چیدمان V4 ‏(QUL منبع ۱۹) | **تأییدنشده** | صفحهٔ کپی‌رایت منبع در PR-1: بدون اطلاعات؛ اظهار #596 فقط چیدمان V2 را می‌پوشاند، نه V4 را |
| اسکریپت گلیف V4 ‏(QUL منبع ۴۷) | **تأییدنشده** | صفحهٔ کپی‌رایت، زنده خوانده شد: «We don't have copyright information for this resource.» — https://qul.tarteel.ai/resources/47/copyright |
| فونت QCF4 ‏(QUL منبع ۲۴۰) | **تأییدنشده** | صفحهٔ کپی‌رایت، زنده خوانده شد: «We don't have copyright information for this resource.» — https://qul.tarteel.ai/resources/240/copyright ؛ در `README.md` خودِ پوشه هم صریح آمده: «License status — UNCLEAR» + «This font and data were bundled by the user's explicit order (2026-11-08), with awareness that the license is unclear.» |
| هندسهٔ کلمهٔ elements ‏(V4) | **قابل‌استفاده با شرط** | `LICENSE` مخزن، زنده خوانده شد: کد MIT، داده CC BY 4.0 با **بخشودگی دائمی انتساب داخل محصول**، حقوق KFGQPC به‌طور کامل بازتولید شده («We license only what we have the right to license») — https://github.com/quran-ws/quran-svg-elements/blob/main/LICENSE ؛ شرطِ باز: `LICENSE` داخل **باندل دانلودی** در PR-1B راستی‌آزمایی نشد (fetch از CDN تایم‌اوت خورد) — سؤال در سطح باندل، نه مخزن؛ تماس: `legal@quran.ws` — **تفکیکِ دو سطح:** «قابل‌استفاده با شرط» حکمِ سطحِ مخزن است (LICENSE مخزن خوانده شده)؛ در سطحِ باندلِ دانلودی، رکوردِ Manifest برابر `unverified` است تا وقتی LICENSE داخلِ باندل خوانده شود (§۴٫۲، §۴٫۱۴) — مجوزِ مخزن به باندل منتقل نمی‌شود |
| اثر چاپی KFGQPC ‏(زیرین) | ✅ قابل‌استفاده با شرط | https://qurancomplex.gov.sa/mushaf-printing (همان بخش ۶٫۲) |
| فونت QCF4 در برابر EULA | ⚠️ قید تبدیل | فایل `p328.woff2` با تبدیل TTF→WOFF2 ساخته شده است؛ اگر EULA مجمع (ممنوعیت «Modified/Altered») بر فونت‌های V4 حاکم دانسته شود، این تبدیل مصداق تغییر فرمت است — ولی حاکمیت EULA بر V4 خودش اثبات‌نشده است، پس به‌عنوان «ابهامِ ثبت‌شده» می‌ماند، نه حکم |

**مقایسهٔ کامل V4 با V2 (اجرا شد — نه ادعا):**

| سنجش | نتیجهٔ اندازه‌گیری‌شده (هر ۶۰۴ صفحه) |
|---|---|
| صفحات بایت‌به‌بایت یکسان (چانک‌ها) | **۲۲۹ از ۶۰۴** یکسان؛ **۳۷۵** متفاوت (p1 در میان یکسان‌هاست) |
| صفحات یکسان در فایل کامل JSON | **۲۲۹ از ۶۰۴** (همان عدد — چانک‌ها از فایل کامل مشتق شده‌اند؛ p1 فایل کامل = p1 چانک، راستی‌آزمایی شد) |
| ترتیب کلمات در هر صفحه | **۶۰۴ از ۶۰۴ یکسان** — ترتیب `(surah, ayah, word)` در V4 و V2 هیچ‌جا فرق نمی‌کند |
| تعداد خط در صفحه | یکسان: ۸ خط در ۲ صفحه، ۱۵ خط در ۶۰۲ صفحه در هر دو چاپ |
| از ۳۷۵ صفحهٔ متفاوت: فقط حسابداریِ نشان پایان آیه (`e`/`f`/`l`/`lead`/`c`) | **۲۵۵ صفحه** |
| از ۳۷۵ صفحهٔ متفاوت: کلمه(ها) روی خط دیگر | **۱۲۰ صفحه** — معمولاً ۱ تا ۸ کلمه؛ بدترین‌ها: ص ۴۱۴: **۱۱۷** کلمه، ص ۵۵۸: **۱۰۰**، ص ۴۵۳ و ۴۴۵: **۹۵**؛ نمونهٔ کوچک: ص ۷۱، کلمهٔ `3:162:4` (ٱللَّهِ) در V4 روی خط ۷ و در V2 روی خط ۸ است |
| نقشهٔ گلیف V2 در برابر V4qpc (مقایسهٔ canonical با مرتب‌سازی کلید) | **۶۰۴ از ۶۰۴ محتوای یکسان** — فایل‌ها بایت‌به‌بایت فرق می‌کنند فقط به‌خاطر ترتیب/فاصله‌گذاری JSON، نه محتوا |
| گلیف‌های V4 مطالعه در برابر V2 (چندمجموعهٔ مقادیر در هر صفحه) | **۶۰۴ از ۶۰۴ یکسان** |
| تطبیق مستقیم از راه فیلد `id` در `v4-tajweed.json` | فیلد `id` همان شناسهٔ QUL است (‏۱ تا ‏۸۳٬۶۶۸، یکتا)؛ هر **۸۳٬۶۶۸** ورودی با نقشهٔ V2 مقایسه شد: **۰ مورد گمشده، ۰ مورد اختلاف مقدار** |

**پیامد:** گلیف‌های V2 و V4 از نظر **کد PUA برای هر کلمه یکسان‌اند** — تفاوت V2 و V4 در **فونت** است (QCF2 مشکی در برابر QCF4 ‏COLR با پالت تجوید)، نه در دادهٔ گلیف. و چیدمان V4 با V2 یکی نیست: در ۱۲۰ صفحه خط‌شکست واقعی فرق می‌کند. پس آداپتور V4 نمی‌تواند چیدمان V2 را با فونت V4 ترکیب کند و اسمش را «۱۴۴۱» بگذارد؛ چیدمان V4 باید جدا مصرف شود.

**تبدیل‌های لازم / چه چیزی نباید تبدیل یا حدس زده شود:**
- **لازم:** مصرف چیدمان V4 جدا از V2 (با همان `expandV2Page`، چون شکل داده یکی است — مطابق `generate-quran-mushaf-v4.py`)؛ نگاشت گلیف از راه `id` = شناسهٔ QUL (اثبات‌شده با ۰ اختلاف). برای هندسهٔ کلمه: اتصال به سایدکار `quran-svg-elements` (فقط V4) با کلید `surah:ayah:word` و viewBox ‏`0 0 345 550`؛ پیش از مصرف، `LICENSE` داخل باندل دانلودی خوانده شود. رندر COLR فقط با پالت ۰ فونت؛ قانون `shouldUseV4Glyph` (در `quran-mushaf-v4.ts`) حفظ شود — کلمات مخفی/درجه‌بندی‌شده/زنده باید به متن تنزیل برگردند.
- **نباید:** جعبه‌های V4 را روی V2 یا ۱۴۰۵ یا هندوپاک نگذارید — مستندات elements صریح می‌گوید جعبه‌ها «به چاپ دیگر قابل انتقال نیستند». `p328.woff2` تبدیل‌شده را «بدون تغییر» معرفی نکنید — تبدیلش در README ثبت است. فایل کامل `v4-tajweed.json` را در زمان اجرا fetch نکنید — مصرف‌کنندهٔ زمان اجرا فقط چانک‌های `v4-glyphs/pN.json` هستند.

### ۶٫۴ آداپتور IndoPak ۶۱۰

**موجود / مفقود:**

| داده | وضعیت | مدرکِ خوانده‌شده |
|---|---|---|
| چیدمان کامل ۶۱۰ صفحه | ✅ موجود | `apps/web/public/quran-mushaf-dk-indopak.json` — ‏۴٬۴۰۹٬۹۸۲ بایت، فقط کلید `pages` (‏۶۱۰ عضو)؛ **هیچ فیلد منشأ/لایسنسی داخل فایل نیست** — منشأ فقط در docstring ژنراتور و `THIRD_PARTY_NOTICES.md` است |
| چانک صفحه | ✅ موجود | `quran-mushaf-dk-indopak-pages/` — ‏۶۱۰ فایل؛ نمونهٔ p1 و p610 خوانده شد: کلیدها `n/juz/hizb/basmala/lines`؛ خط‌ها `words` با `{k, g, x}` + نشان `{m: 1}` |
| تعداد خط در صفحه | ✅ موجود | شمارش‌شده روی هر ۶۱۰ صفحه: ۸ خط در ۲ صفحه، **۱۰ خط در ۱ صفحه**، ۱۵ خط در ۶۰۷ صفحه (برخلاف مدنی که فقط ۸/۱۵ است) |
| کلِ توکن‌های چیدمان | ✅ موجود | شمارش‌شده: **۸۳٬۶۶۸** توکن (همان تعداد مدنی — شامل ۶٬۲۳۶ نشانِ پایانِ آیه)؛ کلماتِ معنایی ۷۷٬۴۳۲/۷۷٬۴۳۳‌اند (اختلافِ یک‌واحدیِ حل‌نشده، §۱۰٫۳)؛ کلید کلمه `surah:ayah:word` + شناسهٔ QUL (`g`) |
| نگاشت جزء/حزب | ❌ مفقود | `juz` و `hizb` در **هر ۶۱۰ صفحه null** است (شمارش‌شده)؛ در `QuranMushafDKPage.tsx:203-207` برچسب جزء/حزب فقط وقتی `page.juz !== null` نشان داده می‌شود — پس در هندوپاک اصلاً برچسبی نیست |
| فونت هندوپاک | ✅ موجود | `DigitalKhattIndoPak.otf` — ‏۴٬۸۳۳٬۰۱۶ بایت، SHA-256 ‏`6a048ce9…`؛ WOFF2 ‏۴۴۹٬۲۱۶ بایت؛ فونت متغیر با محور SCLX |
| متن کلمات | ✅ موجود ولی **متفاوت از مدنی** | نمونهٔ خوانده‌شده: مدنی DK ‏`ٱللَّهِ` در برابر هندوپاک DK ‏`اللّٰهِ` (الف/الف خنجری متفاوت) — رسم/املا یکی نیست، هرچند شمار کلمات یکی است |
| هندسهٔ واقعی کلمه | ❌ مفقود | هیچ `box`/مختصاتی در فایل‌های DK نیست؛ هیچ منبع جعبهٔ کلمهٔ هندوپاک در ریپو یا در quran.ws نیست |
| تصویر صفحهٔ چاپی دارای لایسنس | ❌ مفقود | دو اسکن archive.org هست ولی هیچ‌کدام قابل‌مصرف نیستند (پایین)؛ لینک «Download images» چیدمان ۱۲ QUL در PR-1 بررسی نشد |

**لایسنس:**

| لایه | حکم | منبع رسمی + پیوند مستقیم |
|---|---|---|
| فونت Digital Khatt IndoPak | ✅ **OFL 1.1 — تأییدشده** | متن کامل در ریپو: `apps/web/public/fonts/digital-khatt/OFL.txt` (سربرگ خوانده شد: «Copyright (c) 2020-2024 Amine Anane, Copyright (c) 2024 Tarteel Inc. … licensed under the SIL Open Font License, Version 1.1»)؛ متن رسمی: https://openfontlicense.org/ ؛ صفحهٔ فونت در QUL: منبع ۵۶۸ — https://qul.tarteel.ai/resources/font/568 |
| چیدمان هندوپاک (QUL منبع ۱۲، قدرة‌الله) | **تأییدنشده** | صفحهٔ کپی‌رایت، زنده خوانده شد: «We don't have copyright information for this resource.» — https://qul.tarteel.ai/resources/12/copyright |
| اسکریپت/فونت نستعلیق هندوپاک QUL ‏(منابع ۸/۱۴/۲۴۲) | **تأییدنشده** | صفحات لایسنس در PR-1: بدون اطلاعات کپی‌رایت (در این مرحله بازخوانی نشد) |
| اسکن قدرة‌الله (archive.org) | ❌ **غیرقابل‌استفاده** | آیتم `QuranMajeed-15Lines-PakistaniPrint` — https://archive.org/details/QuranMajeed-15Lines-PakistaniPrint — متادیتا (خوانده‌شده در PR-1): `licenseurl: http://creativecommons.org/licenses/by-nc-nd/3.0/` — **فقط ادعای آپلودکننده** (`khawaja001@gmail.com`)؛ حقوق چاپخانهٔ قدرة‌الله (لاهور) پاک نشده؛ NC تجاری را می‌بندد و ND هر مشتق (از جمله لایهٔ پوشش روی صفحه) را می‌بندد |
| اسکن هندوپاک KFGQPC ‏(archive.org) | **تأییدنشده** | آیتم `Quran-indopak-script` — https://archive.org/details/Quran-indopak-script — متادیتا (خوانده‌شده در PR-1): سازنده «King Fahd Printing Press»، **هیچ فیلد `licenseurl` نیست**؛ از نظر منشأ اثر تمیزترین کاندید تصویری است ولی بدون بیانیهٔ لایسنس برای اسکن قابل توصیه نیست |
| اثر چاپی KFGQPC ‏(زیرین، فقط برای چاپ مجمع) | ✅ قابل‌استفاده با شرط | https://qurancomplex.gov.sa/mushaf-printing — توجه: این بیانیه چاپ هندوپاکِ قدرة‌الله را پوشش نمی‌دهد |

**نکتهٔ صفحه‌بندی (اندازه‌گیری‌شده در PR-1، با دادهٔ DK همین ریپو):** محتوای عکس مرجع ص ۵۲۰ در چاپ هندوپاک روی صفحهٔ **۵۲۱** است، نه ۵۲۰ (آفست +۱ در سه نقطه راستی‌آزمایی شد)؛ شمارهٔ صفحهٔ هندوپاک را نمی‌توان با شمارهٔ مدنی یکی گرفت — هر جزء هندوپاک ۲۰ صفحه است.

**تبدیل‌های لازم / چه چیزی نباید تبدیل یا حدس زده شود:**
- **لازم:** نگاشت جزء/حزب برای ۶۱۰ صفحه باید از منبع مستقل ساخته شود (در داده null است)؛ تا آن روز، نبودِ برچسب صادقانه است، نه اینکه جزء/حزب مدنی قرض گرفته شود. املای هندوپاک (`اللّٰهِ` و مانند آن) همان‌طور که هست مصرف شود؛ نرمال‌سازی به املای مدنی ممنوع است. فونت DK IndoPak با محور SCLX برای توجیه خط مصرف شود (همان قرارداد DK مدنی).
- **نباید:** **هرگز** هندسهٔ V2/V4 (یا جعبه‌های elements) را روی صفحات هندوپاک نگذارید — خط نستعلیق، خط‌شکست و صفحه‌بندی (۶۱۰ در برابر ۶۰۴) کاملاً متفاوت‌اند. شمارهٔ صفحهٔ مدنی را روی هندوپاک نگذارید (آفست +۱ اثبات‌شده)؛ `pageAssetId` هندوپاک جدا باشد. اسکن CC BY-NC-ND را با «لایسنس دارد» اشتباه نگیرید — NC/ND دقیقاً همان کارهایی را می‌بندد که موتور می‌خواهد بکند (میزبانی + لایهٔ تعاملی = مشتق).

### ۶٫۵ تایمینگ صوت به‌ازای هر منبع

**تصحیح یک عدد در بریف:** بریف می‌گوید «سگمنت واقعی فقط برای ۵ قاری» — این عدد در کد امروز **نادرست** است. واقعیتِ خوانده‌شده:

| مسیر | پوشش واقعی | مدرک |
|---|---|---|
| `GET /api/v1/quran/recitation/timing?reciter=&surah=` (سگمنت واقعی) | بک‌اند **۱۲ قاری** را می‌پذیرد (`RECITERS` در `apps/api/app/modules/quran/recitation_timing.py`): alafasy ‏(۷)، abdul_basit ‏(۲)، husary ‏(۶)، abdul_basit_mujawwad ‏(۱)، sudais ‏(۳)، shatri ‏(۴)، hani_rifai ‏(۵)، minshawi_mujawwad ‏(۸)، minshawi ‏(۹)، shuraym ‏(۱۰)، tablawi ‏(۱۱)، husary_muallim ‏(۱۲) — شناسه‌های Quran.com API v4 | اعتبارسنجی فقط `reciter not in RECITERS` است؛ docstring روتر فقط ۳ قاری اول را نام می‌برد (ناهماهنگیِ مستند با کد). منبع: `GET /api/v4/chapter_recitations/{id}/{surah}?segments=true`؛ صوت فایل کامل سوره از QuranicAudio، استریم، هرگز باندل نمی‌شود |
| کیفیت سگمنت | برای قاریِ مجود/معلم «زمان‌بندی کلمه‌ای ممکن است در بعضی سوره‌ها ناقص باشد» (کامنت کد) — نبودِ سگمنت یعنی **۵۰۳ صادقانه** (`recitation_timing_unavailable`)، نه fallback بی‌صدا | `recitation_timing.py` + روتر `router.py:171` |
| fallback درون‌یابی | وقتی تایمینگ نیست، مدت صوت آیه به نسبت طول کلمات تقسیم می‌شود و UI صریح می‌گوید تخمینی است | `apps/web/lib/quran-recitation-timing.ts` (`interpolateWordTimings`)؛ رشتهٔ فارسی در `apps/web/messages/fa.json:485`: «زمان‌بندی واقعی در دسترس نبود؛ هایلایت تخمینی است (بر اساس طول کلمات).» |
| تایمینگ تولیدشده (`/recitation/timing/generated`) | فقط **`ar.husary`**، فقط سوره‌های **۱ و ۶۷ کامل** (‏۱۸۷ آیه)، سورهٔ ۲ ناقص (۱۵۰ از ۲۸۶ آیه)؛ مانیفست به‌روز ۲۰۲۶-۱۱-۱۲ | `apps/api/app/modules/quran/data/timings/manifest.json` + پوشهٔ `ar.husary/` (۳ فایل: ‏`001/002/067.json`)؛ منبع: تراز واجی روی صوت آیه‌به‌آیهٔ EveryAyah؛ کلمهٔ جاافتاده سگمنت ندارد — «زمان ساختگی هرگز ساخته نمی‌شود» |
| فرانت‌اند | `useQuranListen` (حفظ + کودکان) شناسهٔ قاریِ فعال سایت را مستقیم به تایمینگ می‌فرستد؛ قاری‌ای که در ۱۲ تای بالا نیست → ۵۰۳ → حالت interpolated | `apps/web/lib/quran-listen.ts:586,624-626`؛ عمومی از `useQuranPlayback` استفاده می‌کند و تایمینگ کلمه‌ای نمی‌گیرد |

**قاعدهٔ آداپتور برای تایمینگ:**
- تایمینگ هیچ پارامتر `edition`ای ندارد (فقط `reciter` + ‏`surah`) و ترتیب کلمه‌اش بر مبنای تقسیم‌بندی Quran.com/تنزیل است. نگاشت `word` (ترتیب ۱-مبنا در آیه) به کلید کلمهٔ هر چاپ (V2/V4/DK/IndoPak) باید **به‌ازای هر آداپتور جدا تعریف و راستی‌آزمایی** شود — به‌ویژه برای بسملهٔ پیشوندِ آیهٔ ۱، نشانه‌های وقفِ چسبیده، و ادغام `37:130` که شمارش کلمات را بین منابع جابه‌جا می‌کند.
- مبدأ زمانی: آفستِ آیه در فایلِ سوره مطلق است (`fromMs`/`toMs`) و سگمنتِ کلمه نسبت به شروعِ آیه (`startMs`/`endMs`) — رجوع به §۴٫۶.
- در حالت interpolated، `playWord` واقعی وجود ندارد (مرز کلمه تخمینی است)؛ هرگز نباید هایلایت تخمینی به‌عنوان سگمنت واقعی ارائه شود. سیاستِ کاملِ پخشِ کلمه در §۴٫۶ (ناوردای ۶) است و در کلِ سند یکسان است: بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست و پخشِ آیه به‌جای کلمه ممنوع است مگر انتخابِ صریحِ کاربر.
- تایمینگ یک چاپ را نمی‌توان به چاپ دیگر منتقل کرد، همان‌طور که مختصات را نمی‌توان منتقل کرد.

### ۶٫۶ قاعدهٔ فراگیر (برای هر چهار آداپتور)

**هویت مقدم بر هندسه:** مختصات/جعبهٔ یک چاپ هرگز روی چاپ دیگر نمی‌رود — نه جعبه‌های V4 ‏(elements) روی V2/۱۴۰۵/هندوپاک، نه چیدمان V2 روی ۱۴۰۵، نه شمارهٔ صفحهٔ مدنی روی هندوپاک. هر آداپتور باید `editionId + layoutVersion + pageAssetId + wordIdentityScheme` خودش را داشته باشد و دادهٔ بدون مجوز وارد محصول نشود.

**خلاصهٔ وضعیت هر آداپتور در یک سطر:**

| آداپتور | چیدمان | گلیف/فونت | جعبهٔ کلمه | تصویر قاب‌دار دارای مجوز | حکم کلی |
|---|---|---|---|---|---|
| V2 ‏/ ۱۴۲۱ | ✅ در ریپو | ✅ در ریپو، لایسنس تأییدنشده | ❌ هیچ‌جا در ریپو | ❌ | قابل ساخت به‌عنوان «بازسازی» مشروط به تأیید کتبی QUL/مجمع |
| V1 ‏/ ۱۴۰۵ | ❌ در ریپو نیست؛ در کاتالوگ QUL هست (منبع ۱۵) | ❌ در ریپو نیست؛ در QUL هست (فونت ۲۳۸) | ❌ | ❌ | **قابل ساخت نیست** تا تهیهٔ داده + مجوز |
| V4 ‏/ ۱۴۴۱ | ✅ در ریپو | ✅ در ریپو، لایسنس تأییدنشده | ✅ فقط از elements (خارج ریپو؛ در سطحِ مخزن «قابل‌استفاده با شرط»، در سطحِ باندلِ دانلودی `unverified` تا خوانده‌شدنِ LICENSE داخلِ باندل) | ❌ (بدون قاب) | تنها چاپی که جعبهٔ کلمهٔ دارای مجوزِ مشروط (در سطحِ مخزن) دارد |
| IndoPak ‏۶۱۰ | ✅ در ریپو (بدون جزء/حزب) | ✅ فونت OFL تأییدشده؛ چیدمان تأییدنشده | ❌ | ❌ (اسکن‌ها NC/ND یا بدون لایسنس) | قابل ساخت به‌عنوان «بازسازی» با فونت OFL؛ تصویر ندارد |

**هیچ‌یک از این چهار چاپ «آمادهٔ تولید» نیستند.** V4 فقط نخستین **کاندیدِ فنی** برای بررسیِ تعامل و هندسه است — چون تنها چاپی است که جعبهٔ کلمهٔ دارای مجوزِ مشروط (در سطحِ مخزن؛ در سطحِ باندلِ دانلودی `unverified` است، §۴٫۱۴) دارد — ولی تا وقتی مجوزِ همهٔ دارایی‌های ضروری‌اش (چیدمان، فونت، گلیف) روشن نشود، وضعیتِ تولیدی‌اش «تأییدنشده» است (رجوع به §۹٫۴، PR-3 و گیتِ مجوز).

**کارهای باز که این ارزیابی باز گذاشت (نیازمند تصمیم/اقدام بیرون از این مرحله):**
1. تأیید کتبی QUL/Tarteel برای چیدمان‌ها (V2/V1/هندوپاک) + اسکریپت گلیف + فونت‌های صفحه‌ای — یا کامنت قابل‌مشاهده روی Issue #596 (که امروز فقط سؤال را نشان می‌دهد) یا ایمیل رسمی؛ تا آن روز، چیدمان QUL «تأییدنشده» می‌ماند.
2. خواندن `LICENSE` داخل باندل دانلودی `quran-svg-elements` ‏v2.0.0 (یا ایمیل `legal@quran.ws`) — تنها قیدِ باقی‌مانده روی تنها منبع جعبهٔ کلمه.
3. تأیید کتبی KFGQPC (`developer@qurancomplex.gov.sa`) برای سرو فونت‌های QCF شامل تبدیل WOFF2 (وضعیت `p328.woff2` تبدیل‌شده را هم روشن کند) + اسکن هندوپاک KFGQPC.
4. تهیهٔ دادهٔ V1 ‏۱۴۰۵ (چیدمان منبع ۱۵ + فونت ۲۳۸ + گلیف V1) پس از مجوز — دانلود مستقیم نیازمند حساب QUL است.
5. ساخت دیتاست جعبهٔ کلمه برای ۱۴۰۵ و ۱۴۲۱ (و هندوپاک) — هیچ منبعی ندارد؛ روش (OCR + QA یا اندازه‌گیری DOM + کالیبراسیون هر صفحه) باید اول روی چند صفحهٔ نمونه سنجیده شود.
6. نگاشت جزء/حزب برای ۶۱۰ صفحهٔ هندوپاک از منبع مستقل.
7. تعریف نگاشت تایمینگ → کلید کلمه به‌ازای هر چاپ (بسمله/وقف/`37:130`) پیش از ساخت `playWord` واقعی.

**این بخش مشاورهٔ حقوقی نیست؛** هر `LICENSE`/`NOTICE` متن مرجع است و در صورت تردید، تأیید کتبی ناشر لازم است.

---

## ۷. Feature Flag و Rollback

### ۷٫۱ اصل‌ها

- پیش‌فرض در همهٔ PRها `legacy` است؛ هیچ کاربری ناخواسته به موتور تازه نمی‌رود.
- هر بخش (عمومی / حفظ / کودکان) مستقل فعال می‌شود (عرضهٔ مرحله‌ای PR-1B §۶٫۴: اول عمومی، بعد حفظ، بعد کودکان).
- بازگشت، یک عملیات CRM است، نه deploy؛ و دادهٔ کاربر عوض نمی‌شود.
- هیچ سازوکار flagای امروز در ریپو نیست — جست‌وجوی `FEATURE_*` و `NEXT_PUBLIC_*` هیچ flagای نمی‌دهد؛ flag باید روی لوله‌کشیِ موجودِ تنظیمات ساخته شود، نه سازوکار تازه. مقدار flag **نباید** از متغیر محیطی خوانده شود — مقدارِ env در زمان build پخته می‌شود و rollbackش deploy می‌خواهد.

### ۷٫۲ نام و مقادیر flag

| کلید (پیشنهادی، تازه — امروز در ریپو نیست) | نوع در `SETTING_DEFS` | مقادیر مجاز | پیش‌فرض |
|---|---|---|---|
| `quran.mushaf_engine` | `json` (رشته) | `"legacy"` \| `"unified"` | `"legacy"` |
| `quran.mushaf_engine.general` | `json` (رشته) | `"legacy"` \| `"unified"` \| `null` (= ارث از کلید اصلی) | `null` |
| `quran.mushaf_engine.hifz` | `json` (رشته) | `"legacy"` \| `"unified"` \| `null` | `null` |
| `quran.mushaf_engine.children` | `json` (رشته) | `"legacy"` \| `"unified"` \| `null` | `null` |

**قاعدهٔ حل (به ترتیب):** override بخشی (اگر غیر-`null`) → کلید اصلی → `legacy`. مقدار نامعتبر → `legacy` (هرگز فعال‌سازیِ موتورِ تازه با مقدارِ نامعتبر) و علتِ واداشتن به `legacy` در `SourceDiagnostics` ثبت می‌شود (`flagForcedLegacy`، §۴٫۱۱). این سیاستِ داخلیِ انتخابِ رندرر است و در کلِ سند یکسان است (رجوع به §۷٫۷، تصمیمِ ۲).

**توجهِ قراردادی:** مقادیرِ این flag (`"legacy"` / `"unified"`) نسلِ رندرر (`RendererGeneration` در §۴٫۹) هستند، نه نوعِ خروجی (`PageRenderKind`). `legacy` هرگز به‌معنای `facsimile` یا «صفحهٔ واقعیِ چاپی» نیست — رندررِ legacy می‌تواند `text-flow` یا `reconstructed-layout` بدهد و نوعِ خروجیِ آن فقط از داده و مجوزِ همان خروجی خوانده می‌شود.

**چرا ۴ کلید به‌جای ۱ کلید؟** چون فعال‌سازیِ مستقلِ هر بخش لازم است و یک کلید تکی نمی‌تواند «عمومی unified، حفظ legacy» را بیان کند. جایگزینِ بررسی‌شده و ردشده: یک دیکشنریِ تکی `quran.mushaf_engine = {general, hifz, children}` — رد شد چون اعتبارسنجِ هر فیلد و نوشتنِ جزئیِ یک بخش از CRM با الگوی موجود `useWriteQuranKeys` سخت‌تر می‌شود و خطای یک بخش، ذخیرهٔ بخشِ دیگر را خراب می‌کند. چهار کلید جدا با همان الگوی ۲۶ کلیدِ موجودِ `quran.*` سازگار است.

### ۷٫۳ flag کجا زندگی می‌کند (و کجا زندگی نمی‌کند)

**لوله‌کشیِ موجود که باید استفاده شود (خوانده‌شده از کد — در بازبینیِ ۲۰۲۶-۱۱-۲۸ دوباره راستی‌آزمایی شد):**
- تعریف: `SETTING_DEFS` در `apps/api/app/core/platform_settings.py:30` + اعتبارسنجِ اختصاصی در همان فایل (نمونه: `_validate_highlight_mode` در سطرهای ۵۱۹–۵۲۱؛ `_validate_font_size` در سطرهای ۵۲۵–۵۲۹؛ `SETTINGS_CACHE_TTL = 60.0` در سطر ۲۲۶).
- نوشتن: فقط از CRM با `PUT /api/v1/admin/settings` با مجوز `platform.settings` (`apps/api/app/modules/admin/router.py:43-47` — `require_permission("platform.settings")` در سطر ۴۷) — **CRM تنها محلِ نوشتن است**؛ flag هرگز از فرانت‌اندِ عمومی یا env نوشته نمی‌شود.
- خواندنِ وب: `GET /api/v1/settings/public` با سفیدلیست `_PUBLIC_SETTING_KEYS` در `apps/api/app/modules/meta/router.py:18` (روت در سطرهای ۱۰۹–۱۱۰؛ بدون کشِ سمت‌سرور، هر ریکوئست). هر چهار کلید باید به این سفیدلیست اضافه شوند — کلیدِ خارج از سفیدلیست به وب نمی‌رسد و flag بی‌اثر می‌ماند (شایع‌ترین علتِ «تنظیم CRM اثر نکرد» در تاریخچهٔ همین فایل، کامنتِ سطرهای ۳۰–۳۴).
- وب در SSR با `getSiteConfig()` در `apps/web/lib/settings.ts` می‌خواند (`revalidate: 120`) و `QuranSettings` در همان فایل (سطرهای ۸۶–۱۰۷) امروز فیلدهای ترجمه/تفسیر/قاری/مذهب/سرعت/عکس/موج/فونت/تم/تکرار را دارد — **بدون هیچ فیلدِ مصحف/موتور**.
- کشِ سروریِ تنظیمات با TTL ‏۶۰ ثانیه و شمارندهٔ نسخه که با هر نوشتن بالا می‌رود (`platform_settings.py`، ‏`SETTINGS_CACHE_TTL = 60.0`).

**CRM:** چهار کلید تازه در `SETTING_DEFS` + اعتبارسنجِ هر کلید + چهار ورودیِ تازه در `QURAN_SETTINGS_KEYS` (`apps/crm/src/lib/quran.ts:53-75`) + چهار تابع `parseMushafEngine*` به سبک `parseAsrEngine` + یک بخشِ تازه در **تب display** صفحهٔ `apps/crm/src/pages/Quran.tsx` (نه تبِ جدا — flag نمایشِ قرآن است، مثل `display_font`/`display_theme` که همان‌جا هستند).

**تأخیرِ اثرِ flag (باید مستند شود، نه اینکه «آنی» وعده داده شود):** حداکثر TTL کشِ سروری (۶۰ ثانیه) + `revalidate: 120` وب. کاربرانی که صفحه‌شان باز است، flag تازه را تا رفرش نمی‌گیرند — **عمدی است**: هرگز نباید موتور زیرِ دستِ کاربری که دارد مطالعه می‌کند عوض شود.

### ۷٫۴ رویهٔ عرضه و بازگشت، گام‌به‌گام

**عرضهٔ یک بخش:**
1. flag بخشیِ همان بخش = `"unified"` (کلیدِ اصلی در `"legacy"` می‌ماند تا بخش‌های دیگر تکان نخورند).
2. راستی‌آزمایی با نشانگرِ منبعِ PR-2B + شاتِ طلایی در هر سه اندازه.
3. فقط پس از تأیید، بخشِ بعدی به همین ترتیب. کلیدِ اصلی فقط وقتی به `"unified"` می‌رود که هر سه بخش جداگانه تأیید شده باشند — و حتی آن‌وقت هم overrideهای بخشیِ صریح، بر کلیدِ اصلی تقدم دارند.

**بازگشت (سه مسیر):**
1. **مسیرِ اول (اصلی):** در CRM همان کلیدِ بخشی را به `"legacy"` برگردانید (یا `null` کنید تا از کلیدِ اصلیِ `"legacy"` ارث ببرد) — یک `PUT /api/v1/admin/settings`، با همان مجوز `platform.settings`. بدون deploy.
2. **مسیرِ دوم:** redeploy به نسخهٔ پیش از PR (وقتی مشکل در کدِ موتور است، نه در مقدارِ flag).
3. **مسیرِ سوم:** شاخهٔ پشتیبان `backup/pre-unified-mushaf` + تگ `pre-unified-mushaf-v1` (در PR-1 به‌صورتِ محلی در `6a2edbd28d...` ساخته شد، **هنوز push نشده** — باید پیش از اولین فعال‌سازیِ `unified` push شود، وگرنه این مسیر در عمل وجود ندارد).

### ۷٫۵ بوکمارک‌ها، دیپ‌لینک‌ها و آخرین موقعیت — بدون تغییر

- **هیچ migration داده‌ای نیست.** اسکمای `ReadingBookmark`/`ReadingLastRead` و کلیدهای localStorage (`quran-bookmarks-v1`، ‏`quran-last-read-v1`) هیچ فیلدی نمی‌گیرند و هیچ رکوردی بازنویسی نمی‌شود. دلیل: این رکوردها مرجعِ قرآنی (سوره، آیه، صفحه، مصحف) را ذخیره می‌کنند، نه موتورِ رندر را؛ موتور فقط *چگونگیِ نمایشِ* همان مرجع است.
- **همهٔ دیپ‌لینک‌های قدیمی معتبر می‌مانند.** `/fa/quran/2?view=page&target=42`، ‏`?ayah=255`، ‏`?tab=hifz`، ‏`?tab=children&cview=study` و `?mushaf=warsh/kfqc` دقیقاً همان‌طور که امروز resolve می‌شوند، فردا هم resolve می‌شوند — فقط رندررِ صفحه عوض می‌شود. موتورِ یکپارچه **باید** همان ورودی‌ها (`surah`, `ayah`, `page`, `mushaf`, `view`, `target`) را بپذیرد؛ اگر قراردادی این ورودی‌ها را نپذیرد، قرارداد رد می‌شود.
- **شمارهٔ صفحه، per-mushaf می‌ماند.** قانونِ موجود (`QuranMushafPicker.tsx`: «switching rows keeps the page NUMBER but re-resolves it under the new key — Warsh p42 is not Hafs p42») برای موتورِ یکپارچه هم برقرار است؛ موتور نباید صفحهٔ یک چاپ را با شمارهٔ چاپِ دیگر نشان دهد. بوکمارکِ `page:hafs/kfqc:42` با موتورِ `unified` همان صفحهٔ ۴۲ همان مصحف را نشان می‌دهد، نه صفحهٔ ۴۲ چاپِ دیگر.
- **آخرین موقعیت (resume) دست نمی‌خورد.** `LastRead` فقط `{surah, view, target, ayah, mushaf}` دارد؛ resume با موتورِ تازه همان‌جا فرود می‌آید که با موتورِ legacy فرود می‌آمد.
- **یک استثنای ثبت‌شده:** بوکمارکِ آیهٔ غیرحفص، صفحهٔ همان آیه را هم ذخیره می‌کند (`bookmarkHref` در `quran-bookmarks.ts:157-163`) چون نمای آیه، نمای متنِ حفص است. این منطق با موتورِ یکپارچه هم باید همان بماند؛ اگر موتورِ یکپارچه نمای آیهٔ غیرحفص را عوض کرد، آن تغییر یک تصمیمِ جدا با PRِ جدا می‌خواهد، نه بخشی از flag.

### ۷٫۶ چه چیزی در API تغییر نمی‌کند

- هیچ endpoint عمومیِ تازه‌ای برای flag لازم نیست — `GET /api/v1/settings/public` همان مسیرِ خواندن است.
- هیچ تغییری در endpointهای تایمینگ، بوکمارک، یا `quran-svg` پروکسی لازم نیست (مگر اینکه PR-2B تشخیصِ سروری بخواهد — آن‌وقت endpointِ تشخیص یک تصمیمِ جدا است).
- هیچ تغییری در payload تایمینگ (`startMs`/`endMs` به میلی‌ثانیه؛ `reciter` شناسهٔ داخلیِ قاری است، مثل `alafasy` — نه شناسهٔ edition ‏`ar.alafasy` که فقط برای ساخت URL صوت است، رجوع به جدولِ §۴٫۶) لازم نیست — قراردادِ تایمینگ روی همان payload سوار می‌شود.

### ۷٫۷ تصمیم‌های بازِ flag (پیش از PR-2B، با مالک)

1. آیا کلیدِ اصلیِ `quran.mushaf_engine` اصلاً لازم است، یا فقط سه override بخشی کافی است؟ (توصیهٔ این طراحی: هر چهار کلید؛ ولی اگر مالک سه کلید را کافی بداند، کلیدِ اصلی حذف می‌شود و قاعدهٔ حل به «override بخشی، وگرنه legacy» ساده می‌شود.)
2. **سیاستِ مقدارِ نامعتبر — یکپارچه در کلِ سند (تصحیحِ تناقضِ نسخهٔ پیشین):** سیاستِ **داخلیِ انتخابِ رندرر** ثابت است و در همهٔ بخش‌ها یکی است: مقدارِ پیش‌فرض `legacy`؛ مقدارِ ناشناخته/نامعتبر → انتخابِ امنِ `legacy`؛ علتِ واداشتن به `legacy` در `SourceDiagnostics` ثبت می‌شود (`flagForcedLegacy`)؛ رندررِ تازه با مقدارِ نامعتبر فعال نمی‌شود؛ هیچ تغییرِ بی‌صدای چاپ یا رندرر رخ نمی‌دهد؛ مقدارِ نامعتبر هرگز به حرکت به چاپِ دیگر منجر نمی‌شود. این سیاست با **اعتبارسنجیِ لایهٔ API** جداست: در `PUT /api/v1/admin/settings`، مقدارِ نامعتبر **توصیه می‌شود ۴۰۰** با پیامِ روشنِ اعتبارسنجی بدهد (الگوی موجودِ `_validate_*` در `platform_settings.py`)، چون سکوت در برابرِ مقدارِ نامعتبر، خطایِ تایپیِ CRM را پنهان می‌کند. ۴۰۰ِ لایهٔ API، سیاستِ داخلیِ انتخابِ رندرر را عوض نمی‌کند — اگر مقداری به هر دلیل به لایهٔ انتخاب برسد و نامعتبر باشد، همان‌جا `legacy` + ثبتِ دلیل اعمال می‌شود. هرگز ۵۰۰ و هرگز فعال‌شدنِ موتورِ تازه با مقدارِ نامعتبر.

---

## ۸. ماتریس تست (۱۴ ناحیه)

**این بخش فقط طراحیِ تست است؛ در PR-2A هیچ تستی نوشته یا اجرا نشده است.** همهٔ مکان‌های فایلِ پیشنهادی، محلِ پیشنهادیِ نوشتن در PR-2B و بعد از آن‌اند؛ هیچ‌یک در این مأموریت ساخته نشده‌اند. عبارتِ «این تست روی HEAD امروز FAIL می‌شود» در چند تست، **پیش‌بینیِ طراحی** است، نه نتیجهٔ اجرای تست.

**دو گروهِ تست — تفکیکِ الزامی (سیاستِ کلِ سند):**
- **گروه A — تست‌های تشخیصیِ وضعیتِ امروز:** ابزار یا تستی که وضعیتِ امروز را شناسایی و گزارش می‌دهد، بدونِ اینکه CI را به‌خاطرِ باگی که در مرحلهٔ بعد حل می‌شود قرمز کند. این تست‌ها در PR-2B نوشته می‌شوند و PASS آن‌ها یعنی «تشخیص درست کار می‌کند و وضعیتِ امروز صادقانه گزارش شد» — نه «باگ حل شده است». هیچ تستِ تشخیصی، باگِ امروز را به‌عنوانِ FAILِ CI گزارش نمی‌کند.
- **گروه B — تست‌های پذیرشیِ قابلیتِ آینده:** تستی که فقط پس از پیاده‌شدنِ قابلیت سبز می‌شود؛ در PRِ همان قابلیت نوشته و فعال می‌شود (۶٫۱-B و ۶٫۴-B و ۸٫۱-B در PR-8) و سبزبودنِ آن شرطِ مرجِ همان PR است. هیچ تستِ پذیرشی به‌عنوانِ تستِ الزام‌آورِ CI در PR-2B گذاشته نمی‌شود — PR-2B مرحلهٔ تشخیص و هارنس است، نه پیاده‌سازیِ `playWord` و نه حلِ بسمله. **هیچ تستِ قرمزی خروجیِ قابلِ مرجِ هیچ PRای نیست** (§۹٫۲).

### ۸٫۱ قراردادهای هارنس (خوانده‌شده از ریپو، نه فرض‌شده)

| هارنس | وضعیت امروز |
|---|---|
| وب، واحد/یکپارچه‌سازی | `node:test` + `node:assert/strict`، اجرا با کامپایل `tsc` به `/tmp` + `node --test` با cwd = ریشهٔ ریپو (الگوی همهٔ تست‌های `apps/web/lib/__tests__/`، مثل `quran-mushaf-v2.test.ts`). تست‌های داده که فایلِ غایب دارند، skip می‌کنند نه fail (همان الگو) |
| وب، کامپوننت | تستِ قفلِ سطحِ منبع (`readFileSync` + assert روی رشتهٔ کد، بدون DOM) — الگوی `apps/web/components/hifz-study/__tests__/hifz-eye-toggle.test.tsx` و `apps/web/components/__tests__/quran-reader-prefs-hydration.test.tsx`. رفتارِ واقعیِ کلیک/ورق در این هارنس اثبات نمی‌شود |
| وب، مرورگر واقعی | در ریپو **نیست** — هیچ Playwright، هیچ jsdom، هیچ اسکریپت E2E. `axe-core` فقط یک `devDependency` استفاده‌نشده است. در بازبینیِ ۲۰۲۶-۱۱-۲۸ دوباره راستی‌آزمایی شد: تنها اشارهٔ `@playwright/test` در ریپو، یک peerDependency اختیاریِ Next در `apps/web/package-lock.json:2359-2369` است و نصب نشده است (`apps/web/node_modules/@playwright` وجود ندارد)؛ هیچ کانفیگِ Playwright و هیچ پوشهٔ `e2e/` نیست. پس هر تستی که زیر «نیازمند مرورگر واقعی» علامت خورده، پیش‌نیازش **ساختنِ هارنس Playwright** (نصب، کانفیگ، اسکریپت، و جابِ CI) است و تا آن هارنس نیاید، آن تست‌ها قابل اجرا نیستند — این را به‌عنوان بدهیِ PR-2B ثبت کنید، نه اینکه فرض کنید Playwright هست. |
| API | `pytest` در `apps/api/tests/` با `conftest.py` موجود؛ در CI اجرا می‌شود (`python -m pytest tests/ -q`) |
| CI وب | امروز هیچ تستِ وبی در CI نیست (فقط typecheck + build). اگر تست‌های وبِ تازه فقط محلی اجرا شوند، رگرسیونِ آن‌ها در PR قفل نمی‌شود؛ **پیشنهاد: در PR-2B یک گامِ `node --test` وب به جابِ `web` در `.github/workflows/ci.yml` اضافه شود** (تصمیم با مالک/هماهنگ‌کننده، چون تغییرِ CI است) |

**اعدادِ مرجع:** همهٔ آستانه‌های زیر یا از PR-1B آمده‌اند یا صریحاً «پیشنهادی/تأییدنشده» علامت خورده‌اند؛ هیچ عددِ تازه‌ای اختراع نشده است.

### ۸٫۲ جدول خلاصه

| # | ناحیه | تست‌های واحد | نیازمند مرورگر واقعی | محلِ پیشنهادی |
|---|---|---|---|---|
| ۱ | هویتِ چاپ | ۳ | — | `apps/web/lib/__tests__/mushaf-identity.test.ts` |
| ۲ | تطبیقِ آیه و کلمه | ۳ | — | `apps/web/lib/__tests__/mushaf-word-identity.test.ts` |
| ۳ | هندسه و hit-test | ۲ | ۱ | `apps/web/lib/__tests__/mushaf-geometry.test.ts` |
| ۴ | آیه‌های چندتکه | ۳ | — | `apps/web/lib/__tests__/mushaf-multifragment.test.ts` |
| ۵ | تایمینگِ صوت | ۳ | — | `apps/web/lib/__tests__/mushaf-word-timing.test.ts` + `apps/api/tests/test_quran_word_timing.py` |
| ۶ | بدون پخشِ کلِ آیه به‌جای کلمه | ۳ | ۱ | `apps/web/lib/__tests__/mushaf-play-word.test.ts` |
| ۷ | fallback و تشخیصِ منبع | ۳ | — | `apps/web/lib/__tests__/mushaf-fallback.test.ts` + `apps/api/tests/test_quran_mushaf_diagnostics.py` |
| ۸ | بسمله | ۲ | ۱ | `apps/web/lib/__tests__/mushaf-basmala.test.ts` |
| ۹ | چشمِ حفظ | ۲ | ۱ | `apps/web/components/hifz-study/__tests__/mushaf-eye.test.tsx` |
| ۱۰ | عملکردِ موبایل | ۱ | ۲ | E2E + اسکریپتِ شات |
| ۱۱ | RTL | ۲ | ۱ | `apps/web/lib/__tests__/mushaf-rtl.test.ts` + E2E |
| ۱۲ | دسترسی‌پذیری | — | ۳ | E2E با Playwright + `axe-core` |
| ۱۳ | کش و آفلاین | ۲ | ۱ | `apps/api/tests/test_quran_mushaf_cache.py` + E2E |
| ۱۴ | rollback | ۳ | — | `apps/api/tests/test_quran_mushaf_engine_flag.py` + E2E |

**توجهِ جدول:** تست‌های ۶٫۱، ۶٫۴ و ۸٫۱ هر یک دو نسخه دارند — تشخیصی (گروه A، در PR-2B) و پذیرشی (گروه B، در PR-8)؛ شمارِ «تست‌های واحد» در ردیف‌های ۶ و ۸، هر دو نسخه را با هم می‌شمرد (۶٫۱-A/B، ‏۶٫۴-A/B، ‏۸٫۱-A/B + تست‌های دیگرِ همان ناحیه).

### ۸٫۳ تست‌ها — هر ناحیه

**۱ — هویتِ چاپ**
- **۱٫۱ — `MushafIdentity` یکتا و کامل است.** مکان: `apps/web/lib/__tests__/mushaf-identity.test.ts`. ورودی: ساختِ هویت برای هر چاپِ ثبت‌شده (۱۴۴۱ V4، ‏۱۴۲۱ V2، ‏۱۴۰۵ V1، ایندوپاک ۶۱۰). خروجیِ مورد انتظار: هر هویت شامل `editionId` + روایت + رسم + `layoutVersion` + شماره‌گذاریِ صفحه + `pageAssetId` + طرحِ هویتِ کلمه + نگاشتِ مرجعِ صوتی است و هیچ دو هویتی `editionId` یکسان ندارند. PASS وقتی همهٔ فیلدها غیرخالی و یکتا باشند؛ FAIL اگر دو چاپ یک `editionId` بگیرند یا فیلدی خالی باشد. (چاپِ ۱۴۰۵ امروز داده ندارد — تست باید با دادهٔ غایب skip کند، نه اینکه هویتِ جعلی بسازد؛ الگوی skip در `quran-mushaf-v2.test.ts`.)
- **۱٫۲ — چاپِ ۱۴۰۵ با ۱۴۲۱ قاطی نمی‌شود.** ورودی: `editionId` های «۱۴۰۵» و «۱۴۲۱» با همان شمارهٔ صفحه (مثلاً ۱۲۰ — یکی از ۳۶ صفحهٔ متفاوتِ PR-1B). خروجیِ مورد انتظار: `pageAssetId` و `layoutVersion` متفاوت؛ تابعِ resolve صفحه برای ۱۴۰۵ هرگز داراییِ ۱۴۲۱ را برنمی‌گرداند. PASS وقتی resolve هر چاپ فقط داراییِ خودش را بدهد؛ FAIL اگر حتی یک صفحه cross-edition resolve شود.
- **۱٫۳ — سجده‌ها و بسملهٔ فاتحه per-edition است.** ورودی: هویتِ هر چاپ + فهرستِ سجده‌های حنفی (۱۴ مورد، بدون ۲۲:۷۷، با ۳۸:۲۴) در برابر شافعی (۱۴ مورد، با ۲۲:۷۷، بدون ۳۸:۲۴). خروجیِ مورد انتظار: هر چاپ سجده‌های مذهبِ پیش‌فرضِ خودش (حنفی) را بدهد و بسملهٔ فاتحه شماره‌نخورده + آیهٔ آخرِ دوقسمتی (۶/۷) باشد. PASS وقتی هر دو فهرست دقیق باشند؛ FAIL اگر سجدهٔ یک مذهب زیر چاپِ مذهبِ دیگر بیاید.

**۲ — تطبیقِ آیه و کلمه**
- **۲٫۱ — کلیدِ کلمه `surah:ayah:word` یکتا و پیوسته است؛ ۸۳٬۶۶۸ با شمارِ کلماتِ معنایی قاطی نمی‌شود.** مکان: `apps/web/lib/__tests__/mushaf-word-identity.test.ts`. ورودی: چیدمانِ یک چاپِ کامل (برای ۱۴۴۱: دادهٔ `quran-svg-elements` با ۷۷٬۴۳۲ کلمه؛ برای ۱۴۲۱: `quran-mushaf-v2.json` با ۸۳٬۶۶۸ شناسهٔ QUL). خروجیِ مورد انتظار: (۱) هر شناسهٔ QUL دقیقاً یک بار، به ترتیب، در همهٔ صفحه‌ها بیاید (همان assertای که `quran-mushaf-v2.test.ts` در `describe('word-id continuity (۱ تا ۸۳٬۶۶۸)')` دارد)؛ (۲) عددِ ۸۳٬۶۶۸ به‌عنوان **شمارِ کلِ توکن‌های چیدمان شاملِ ۶٬۲۳۶ نشانِ پایانِ آیه** بررسی شود، نه شمارِ کلماتِ معنایی؛ (۳) شمارِ کلماتِ معنایی جدا بررسی شود: ۷۷٬۴۳۲ (corpus ‏`quran-svg-elements`) در برابر ۷۷٬۴۳۳ اسلاتِ V2 در ریپو — اختلافِ یک‌واحدیِ این دو، موردِ باز است و تست باید آن را به‌عنوان «نامشخص» گزارش دهد، نه اینکه یکی را درست فرض کند؛ (۴) تست، کلماتِ معنایی را از نشان‌های چاپی (پایانِ آیه، وقف، بسملهٔ پیشوند) جدا کند. PASS وقتی پیوستگی کامل و هر سه شمارش با مدرکِ جدای خودشان بررسی شده باشند؛ FAIL اگر شناسه‌ای تکرار یا گم شود یا شمارِ کلمه با شمارِ توکن قاطی شود.
- **۲٫۲ — تعدادِ کلماتِ هر آیه با تنزیل می‌خواند.** ورودی: هر آیه + شمارشِ کلماتِ تنزیل (مکث/سجده/توکن‌های بسمله دقیقاً مثل generator مستثنا شوند). خروجیِ مورد انتظار: شمارش برابر. PASS وقتی همهٔ آیه‌ها برابر باشند؛ FAIL اگر حتی یک آیه اختلاف داشته باشد. (رگرسیونِ ثبت‌شده: ۵:۵۲ = ۲۹ کلمه، ۱۸:۱ = ۱۱ کلمه + ۜ — همان R-16 در `quran-mushaf-v2.test.ts`.)
- **۲٫۳ — ادغامِ ۳۷:۱۳۰.** ورودی: آیهٔ ۳۷:۱۳۰. خروجیِ مورد انتظار: دو توکنِ تنزیل (ایندکس‌های ۲ و ۳، صفرمبنا) یک شناسهٔ QUL مشترک دارند (`MERGED_SECOND_WORD`، ‏`qulId: 61958`) و **هر دو در یک رکوردِ `EditionWordMapping` با `mappingStatus: 'merged'` در `sourceTokens` ثبت می‌شوند** — نه اینکه فقط یکی در تک‌فیلد بیاید و دیگری بی‌صدا گم شود. PASS وقتی هر دو توکن در همان رکورد باشند و به همان شناسه resolve شوند و کلیدِ معنایی، اسلاتِ حاملِ رشتهٔ کامل (`37:130:3`) باشد؛ FAIL اگر یکی گم شود یا شناسهٔ جدا بگیرد یا فقط یک توکن در نگاشت بیاید.

**۳ — هندسه و hit-test**
- **۳٫۱ — جعبهٔ کلمه در محدودهٔ صفحه است.** مکان: `apps/web/lib/__tests__/mushaf-geometry.test.ts`. ورودی: دیتاستِ هندسهٔ یک چاپ (وقتی رسید) برای صفحاتِ ۱، ۲، ۵۷۴ و یک صفحهٔ مشترک. خروجیِ مورد انتظار: هر جعبه `{x, y, w, h}` با دستگاهِ مختصاتِ اعلام‌شده در `coordinateSystem` (§۴٫۵) در محدودهٔ صفحه باشد (برای percent: `0 ≤ x`، ‏`0 ≤ y`، ‏`x+w ≤ 100`، ‏`y+h ≤ 100` و مساحتِ مثبت) و تبدیلِ صریحِ دستگاه (`transform`) هم بررسی شود. تبدیلِ viewBox به CSS px فقط وقتی معتبر است که `viewBox` صریح + viewport واقعی + `preserveAspectRatio` معلوم باشند و `transform` از همان‌ها محاسبه شده باشد؛ فرضِ «۱ واحدِ viewBox = ۱ پیکسلِ CSS» یا `scaleX = scaleY = 1` بدونِ مدرک، FAIL است. PASS وقتی همهٔ جعبه‌ها در صفحه باشند؛ FAIL اگر حتی یک جعبه بیرونِ صفحه یا مساحتِ صفر داشته باشد. **امروز این تست داده ندارد و باید skip شود** — نوشتنِ آن با دادهٔ جعلی، بدتر از ننوشتن است.
- **۳٫۲ — جعبه‌های یک آیه هم‌پوشانیِ نادرست ندارند؛ اعراب و علائم از جعبهٔ کلمه جدا می‌شوند.** ورودی: همهٔ جعبه‌های یک صفحه. خروجیِ مورد انتظار: جعبه‌های دو کلمهٔ متفاوت (به‌جز کلماتِ ادغام‌شدهٔ ۳۷:۱۳۰) هم‌پوشانی ندارند و ترتیبِ x آن‌ها در خط، ترتیبِ خواندنِ RTL را می‌دهد؛ اجزای چسبیده به حروف، اعراب و علائم از جعبهٔ کلمه جدا محاسبه می‌شوند (اعراب، بخشی از جعبهٔ کلمه نیست و هم‌پوشانیِ ظاهریِ آن با جعبهٔ همسایه، هم‌پوشانیِ کلمه نیست). تستِ چندپاره/چندخطی هم باید باشد: کلمه‌ای که در دو خط شکسته شده، به‌ازای هر پاره جعبهٔ جدا با `line` خودش دارد و اجتماعِ پاره‌ها = محدودهٔ کلمه است (رجوع به §۴٫۵ و تست‌های ۴٫۱–۴٫۳). PASS وقتی هیچ هم‌پوشانیِ ناخواسته‌ای نباشد و هر پاره در خطِ خودش باشد؛ FAIL در غیر این صورت. (آستانهٔ هم‌پوشانی: **پیشنهادِ تأییدنشده** — صفر، به‌جز ادغامِ ثبت‌شده؛ این آستانه بدونِ بررسیِ اعراب/علائمِ عربی تصویب نمی‌شود و تصمیمِ آن با PR-2B است.)
- **۳٫۳ — hit-test تپ (E2E، مرورگر واقعی).** ورودی: تپ در مرکزِ جعبهٔ یک کلمهٔ مشخص (مثلاً بقره ۲:۱، کلمهٔ ۱) در viewport ‏۳۹۰×۸۴۴. خروجیِ مورد انتظار: همان کلمه هایلایت شود، نه کلمهٔ همسایه و نه کلِ آیه. PASS وقتی کلیدِ انتخاب‌شده دقیقاً `2:1:1` باشد؛ FAIL اگر کلمهٔ دیگری یا سطحِ آیه انتخاب شود. بدون مرورگر واقعی قابل اجرا نیست (jsdom چیدمان را اندازه نمی‌گیرد — همان نکتهٔ کامنتِ `hifz-eye-layout-shift.test.tsx`).

**۴ — آیه‌های چندتکه**
- **۴٫۱ — آیه‌ای که روی دو صفحه تقسیم شده، در هر دو صفحه کامل است.** مکان: `apps/web/lib/__tests__/mushaf-multifragment.test.ts`. ورودی: یک آیهٔ چندتکه (مثلاً آیه‌ای که از صفحهٔ ۱۲۰ به ۱۲۱ می‌رود — از فهرستِ ۳۶ صفحهٔ PR-1B). خروجیِ مورد انتظار: تکهٔ صفحهٔ اول + تکهٔ دوم = همهٔ کلماتِ آیه، بدون تکرار و بدون گم‌شدگی؛ شمارهٔ آیه در هر دو تکه یکی است. PASS وقتی اجتماعِ تکه‌ها دقیقاً کلماتِ آیه باشد؛ FAIL اگر کلمه‌ای تکرار یا گم شود.
- **۴٫۲ — هایلایتِ آیهٔ چندتکه، هر دو تکه را می‌گیرد.** ورودی: انتخابِ همان آیه. خروجیِ مورد انتظار: چندضلعیِ آیه (مشتق از اجتماعِ جعبه‌های همان آیه، در هر دو صفحه) هر دو تکه را پوشش دهد. PASS وقتی هر دو تکه هایلایت شوند؛ FAIL اگر فقط یک تکه هایلایت شود.
- **۴٫۳ — پخشِ آیهٔ چندتکه، مرزِ صفحه را رد می‌کند.** ورودی: پخشِ همان آیه از صفحهٔ اول. خروجیِ مورد انتظار: پخش بدون قطع‌شدن ادامه یابد و صفحه ورق بخورد (یا تکهٔ دوم هم پخش شود). PASS وقتی پخش کامل شود؛ FAIL اگر در مرزِ صفحه متوقف شود یا از اولِ آیهٔ بعد شروع شود.

**۵ — تایمینگِ صوت**
- **۵٫۱ — سگمنت‌ها مرتب و ناهم‌پوشان‌اند (تستِ CI با پاسخِ کنترل‌شده).** مکان: `apps/web/lib/__tests__/mushaf-word-timing.test.ts`. ورودی: **پاسخِ ثبت‌شدهٔ کنترل‌شده و قطعی (fixture)** از `GET /api/v1/quran/recitation/timing?reciter=alafasy&surah=2` (با شناسهٔ کوتاهِ `alafasy` — نه `ar.alafasy` که `unknown reciter` می‌دهد؛ `pr-1b-issue-diagnostics.md` §۴) — نه بک‌اندِ زنده؛ اتصالِ زنده به سرویسِ خارجی تستِ جدا (۵٫۳) است و در CI اجرا نمی‌شود. خروجیِ مورد انتظار: برای هر آیه، `words` مرتب بر `startMs`، هر سگمنت `endMs > startMs`، و سگمنت‌ها در `[fromMs, toMs]` آیه باشند؛ و `wordRange` نسبت به شروعِ آیه و `ayahRange` نسبت به شروعِ فایلِ سوره باشد (§۴٫۶). PASS وقتی همهٔ سگمنت‌ها این شروط را داشته باشند؛ FAIL اگر حتی یک سگمنت معکوس یا بیرونِ بازه باشد.
- **۵٫۲ — حالت interpolated برچسبِ «تخمینی» می‌خورد.** ورودی: قاری/سوره‌ای بدون سگمنتِ واقعی. خروجیِ مورد انتظار: `TimingSource === 'interpolated'` و UI برچسبِ تخمینی را نشان دهد (نه اینکه مرزِ تخمینی را مرزِ واقعی جا بزند). PASS وقتی برچسب حاضر باشد؛ FAIL اگر مرزِ تخمینی بدون برچسب نمایش داده شود. (الگوی موجود: `quran-recitation-timing.ts:112-129` و برچسبِ `:1009-1010` در `QuranChildren.tsx`.)
- **۵٫۳ — تایمینگِ API برای قاری‌های دارای سگمنت، ۲۰۰ با `audio_url` غیرخالی می‌دهد (تستِ اتصالِ زنده — جدا از CI؛ در CI با fixture اجرا نمی‌شود).** مکان: `apps/api/tests/test_quran_word_timing.py` (تازه). ورودی: سوره‌های ۱، ۲، ۳۶، ۱۱۴ برای قاریِ پیش‌فرض `alafasy`. خروجیِ مورد انتظار: ۲۰۰ + `audio_url` غیرخالی + دست‌کم یک آیه با `words.length > 0`؛ و `fetch(audio_url)` هم ۲۰۰ با `Content-Length > 0` بدهد. PASS وقتی همهٔ سوره‌ها این شروط را داشته باشند؛ FAIL در غیر این صورت. (همان پذیرشِ §۴(هـ) در سند تشخیص. **تصحیح:** بک‌اند ۱۲ قاری را می‌پذیرد (§۶٫۵) — «۵ قاری» در نسخهٔ پیشینِ این تست، عددِ نادرست بود.)

**۶ — بدون پخشِ کلِ آیه به‌جای کلمه**
- **۶٫۱-A — تستِ تشخیصی (گروه A، نوشته‌شده در PR-2B): `playWord` امروز به `playFrom(ayah)` سقوطِ خاموش می‌کند — تشخیص، نه FAIL.** مکان: `apps/web/lib/__tests__/mushaf-play-word.test.ts`. ورودی: تپِ کلمه در مطالعهٔ کودکانِ بقره (همان مسیرِ `QuranChildren.tsx:812-819` → ‏`playFrom` در `:645-654`). خروجیِ مورد انتظار: ابزارِ تشخیص گزارش دهد که تپِ کلمه، `playFrom(ayah)` را صدا می‌زند (پخشِ کلِ آیه از ابتدا) و هیچ `playWord`ای در HEAD نیست (grep سراسری صفر نتیجه — §۳). PASS وقتی تشخیص، وضعیتِ امروز را درست گزارش کند؛ این تست CI را قرمز نمی‌کند — باگِ امروز، بدهیِ PR-8 است، نه FAILِ PR-2B.
- **۶٫۱-B — تستِ پذیرشی (گروه B، نوشته و فعال‌شده در PR-8): `playWord` هرگز به `playFrom(ayah)` سقوطِ خاموش نمی‌کند.** مکان: همان فایل. ورودی: فراخوانیِ `playWord({ surah: 2, ayah: 1, word: 3, key: '2:1:3' })` از راهِ `WordAudioController` (§۴٫۱۳) در حالتی که سگمنتِ واقعی نیست (interpolated) یا تایمینگ لود نشده. خروجیِ مورد انتظار: **خطایِ صریحِ «تایمینگِ واقعیِ کلمه در دسترس نیست»** با دلیلِ قابلِ نمایش (`WordPlaybackBlockReason` در §۴٫۱۳) — **هرگز** پخشِ آیه از ابتدا؛ پخشِ آیه فقط وقتی رخ می‌دهد که کاربر صریحاً گزینهٔ «پخشِ آیه» را انتخاب کرده باشد (`playAyahExplicit`). پخشِ تخمینیِ کلمه با برچسبِ «تقریبی» فقط در صورتی مجاز است که مالک، حالتِ تقریبی را به‌عنوان انتخابِ مستقل و آگاهانه تصویب کرده باشد؛ پیش‌فرضِ این طراحی: بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست. PASS وقتی هیچ مسیری به `playAyah(ayah)` نرسد مگر با انتخابِ صریحِ کاربر؛ FAIL اگر فراخوانی به `playAyah` برسد. **این تست فقط در PR-8 سبز می‌شود و سبزبودنِ آن شرطِ مرجِ PR-8 است** — در PR-2B نوشته نمی‌شود.
- **۶٫۲ — تستِ زمان: پخشِ کلمه در پایانِ همان کلمه می‌ایستد.** مکان: همان فایل + E2E. ورودی: `playWord({ surah: 2, ayah: 1, word: 1, key: '2:1:1' })` با سگمنتِ واقعی (مثلاً `startMs=0`، ‏`endMs=900` در مقیاسِ آیه). خروجیِ مورد انتظار: پخش از `seekSeconds = startMs / 1000` (ثانیه) شروع شود و حداکثر در `endMs / 1000 + تحملِ کوچک` (ثانیه) متوقف شود (نه اینکه تا پایانِ آیه ادامه یابد). **تبدیلِ واحد صریح است:** `audio.currentTime` بر حسبِ **ثانیه** است و `startMs`/`endMs` بر حسبِ **میلی‌ثانیه**؛ هیچ مقایسه‌ای میانِ ثانیه و میلی‌ثانیه بدونِ تقسیمِ بر ۱۰۰۰ مجاز نیست (`seekSeconds = startMs / 1000`؛ `stopSeconds = endMs / 1000`). PASS وقتی زمانِ توقف در بازهٔ همان کلمه باشد؛ FAIL اگر پخش از `endMs` بگذرد و واردِ کلمهٔ بعد شود. (تحملِ توقف: **پیشنهادِ تأییدنشده** — ۱۵۰ میلی‌ثانیه، چون `timeupdate` مرورگر دانه‌درشت است؛ این آستانه بدونِ مدرکِ عملی تصویب نمی‌شود و دقتِ زمانی باید به‌ازای مرورگر، دستگاه، `AudioAsset` و روشِ توقفِ صوت تعریف شود. تصمیمِ آن با PR-2B است.)
- **۶٫۳ — تستِ E2E (مرورگر واقعی): تپِ کلمه، آیه را از اول پخش نمی‌کند.** ورودی: در مطالعهٔ کودکانِ بقره، تپ روی کلمهٔ سومِ آیهٔ ۱. خروجیِ مورد انتظار: صدای پخش‌شده از وسطِ آیه (سگمنتِ کلمهٔ سوم) شروع شود، نه از `currentTime` ابتدای آیه. PASS وقتی `audio.currentTime` (ثانیه) در شروعِ پخش، در بازهٔ `[startMs / 1000, endMs / 1000]` سگمنتِ کلمهٔ سوم باشد (تبدیلِ واحد صریح: میلی‌ثانیه تقسیم بر ۱۰۰۰)؛ FAIL اگر برابرِ ابتدای آیه باشد. این تست، همان چیزی را می‌گیرد که تستِ ۶٫۱-B در سطحِ قرارداد می‌گیرد، ولی در سطحِ رفتارِ واقعی.
- **۶٫۴-A — تستِ تشخیصی (گروه A، نوشته‌شده در PR-2B): تایمینگِ فایلِ دیگر به `AudioAsset` وصل است؟** مکان: همان فایل. ورودی: `AudioAsset` از `cdn.islamic.network` با `timingSource: 'quran_com_v4'` (همان مثالِ §۴٫۶). خروجیِ مورد انتظار: ابزارِ تشخیص گزارش دهد که `alignment.kind` برابر `'unverified'` است و هیچ Alignmentِ راستی‌آزمایی‌شده‌ای میانِ تایمینگ و این فایل ثبت نشده است. PASS وقتی تشخیص درست گزارش کند؛ CI قرمز نمی‌شود.
- **۶٫۴-B — تستِ پذیرشی (گروه B، نوشته و فعال‌شده در PR-8): تایمینگِ فایلِ دیگر هرگز روی این فایل پخش نمی‌شود.** مکان: همان فایل. ورودی: `playWord` با `WordTiming`ای که `alignment.kind === 'unverified'` است. خروجیِ مورد انتظار: `{ ok: false, reason: { code: 'alignment-unverified', ... } }` — هرگز پخش؛ فقط وقتی `alignment.kind` برابر `'same-file'` یا `'verified-alignment'` باشد، پخش مجاز است. PASS وقتی پخشِ بدونِ تطبیق مسدود شود؛ FAIL اگر تایمینگِ فایلِ دیگر روی این فایل پخش شود. سبزبودنِ آن شرطِ مرجِ PR-8 است.

**۷ — fallback و تشخیصِ منبع**
- **۷٫۱ — زنجیرهٔ fallback قطعی و صادقانه است.** مکان: `apps/web/lib/__tests__/mushaf-fallback.test.ts`. ورودی: چاپِ ۱۴۴۱ با تصویرِ غایب، با SVGِ غایب، با بازسازیِ غایب. خروجیِ مورد انتظار: به ترتیب `facsimile` → `derived-vector` → `reconstructed-layout` → `qpc1-lines` → `flowing-text`؛ هر حرکت با ماتریسِ سازگاریِ §۴٫۱۰ سنجیده شود (نه ترتیبِ آرایه) و **هر حرکت باید هر ۱۲ شرطِ `checkFallbackRule` (§۴٫۱۰) را بگذراند** (چاپ و روایتِ مبدأ/مقصد، نسخهٔ چیدمان، شناسهٔ داراییِ صفحه، منشأِ واقعیِ دادهٔ مقصد، نوعِ خروجیِ مقصد، مجوزِ نوعِ خروجیِ مقصد، سازگاریِ نگاشتِ آیه/کلمه، هندسهٔ لازم، قابلیت‌های ازدست‌رفته، ترتیبِ معتبر در زنجیره، دلیل) — چک‌کردنِ فقط `editionId` + `riwaya` کافی نیست و FAIL است؛ **سقوطِ خودکار هرگز چاپ یا روایت را عوض نکند** (V2→V4، V2→V1، مدنی→هندوپاک، حفص→ورش همه رد شوند، حتی اگر Adapter مستقلی باشد — Adapter فقط برای عملیاتِ مستقلِ «تغییرِ چاپ» است)؛ هرگز متنِ حفص زیرِ چاپِ غیرحفص نرود و چاپی به‌جای چاپِ دیگر نشان داده نشود؛ سقوط به `flowing-text` هویتِ چاپی را جعل نکند (`renderedIdentity: null`، برچسبِ «متن»)؛ هر سقوط، `FallbackRule` کامل را در `SourceDiagnostics` ثبت کند. PASS وقتی هر مرحله فقط به مرحلهٔ سازگارِ همان چاپ سقوط کند؛ FAIL اگر مرحله‌ای به چاپِ دیگر بپرد یا متنِ حفص زیرِ غیرحفص بیاید یا سقوطی بدونِ ثبت بماند یا Text Flow با هویتِ چاپِ درخواستی برچسب بخورد.
- **۷٫۲ — منبعِ حقیقیِ صفحهٔ رندرشده قابل‌مشاهده است (درسِ §۵ سند تشخیص).** ورودی: باز کردنِ نمای صفحهٔ مصحفِ عمومی در مرورگرِ هایدریت‌شده (`/fa/quran/1?view=page&target=1`) و صبر تا ۱۰ ثانیه. خروجیِ مورد انتظار (سه assert جدا، هر کدام علتِ شکستِ خودش را بگوید): (۱) در لاگِ شبکه یک `GET /api/quran-svg/hafs/kfqc/svg/001.svg` با ۲۰۰ دیده شود؛ (۲) در DOM عنصرِ `.quran-svg-page svg` با دست‌کم یک `.ayahPolygon` باشد؛ (۳) اسکرین‌شات artwork برداری (نه متنِ HTML) را نشان دهد. PASS وقتی هر سه برقرار باشند؛ FAIL با ذکرِ اینکه کدام حلقه شکست (fetch پراکسی؟ parse؟ `svgFailed`؟). این تست دقیقاً همان چیزی است که در PR-1 گم شد (شاتِ طلاییِ PR-1 در واقع fallback متنیِ V2 بود، نه SVG راه‌دور).
- **۷٫۳ — تشخیصِ سروری (PR-2B).** مکان: `apps/api/tests/test_quran_mushaf_diagnostics.py` (تازه). ورودی: درخواستِ تشخیص برای هر چاپِ ثبت‌شده. خروجیِ مورد انتظار: پاسخ شامل رکوردِ کاملِ هر دارایی (`EditionAssetRecord` در §۴٫۲: شناسه، نوع، منبع + نشانیِ مستقیم، نسخه، SHA-256 + وضعیتِ صریحِ هش، مجوز + نسخهٔ مجوز + پیوندِ مستقیمِ مجوز، دارندهٔ حقوق، انتساب، محدودیت‌ها، امکانِ bundle، وضعیتِ بررسی + تاریخِ بررسی، مدرک) + وضعیتِ هر حلقهٔ fallback باشد؛ و منشأِ هر صفحه، از پاکتِ `ProviderResult` همان داده بیاید (نه از فراخوانیِ مستقل) و منشأِ **همهٔ** دارایی‌های مؤثرِ همان خروجی ثبت شود. PASS وقتی همهٔ دارایی‌ها رکوردِ کامل داشته باشند و منشأ همراهِ همان داده باشد؛ FAIL اگر دارایی‌ای بدون منشأ/هش/مجوز برگردد (دادهٔ بدون مجوز وارد محصول نمی‌شود) یا منشأِ صفحه از دادهٔ دیگری حدس زده شده باشد.

**۸ — بسمله**
- **۸٫۱-A — تشخیصِ فونت (گروه A، نوشته‌شده در PR-2B): بسملهٔ امروز توفو است — تشخیص، نه FAIL.** مکان: `apps/web/lib/__tests__/mushaf-basmala.test.ts` (واحدِ پایتونی/فونتی در کنارِ آن — محلِ دقیقِ هارنسِ fontTools در PR-2B مشخص می‌شود؛ امروز هیچ تستِ fontTools در ریپو نیست). ورودی: فایلِ فونتِ باندل‌شدهٔ بسمله + رشتهٔ بسملهٔ رندرشده (`BASMALA_QCF_TEXT` در `apps/web/lib/quran-basmala.ts:24`). خروجیِ مورد انتظار: ابزارِ تشخیص گزارش دهد که همهٔ ۳۵ کاراکترِ غیرفاصلهٔ رشته به گلیف‌هایی با outline عیناً `.notdef` نگاشت می‌شوند (۳۴۳ گلیف با همان امضای outline: ۸ نقطه، bbox ‏`(142, 226, 842, 1588)`، ‏advance ‏۹۹۲) و `U+0670` در cmap نیست. PASS وقتی تشخیص، وضعیتِ امروز را درست گزارش کند؛ این تست CI را قرمز نمی‌کند — توفو، بدهیِ PR-8 است، نه FAILِ PR-2B.
- **۸٫۱-B — تستِ پذیرشی (گروه B، نوشته و فعال‌شده در PR-8): assert روی هویتِ outline با `.notdef`، نه روی `document.fonts.check` و نه روی شمارِ نقطه.** مکان: همان فایل. ورودی: فایلِ فونتِ باندل‌شدهٔ بسمله + رشتهٔ بسملهٔ رندرشده. خروجیِ مورد انتظار: برای هر کدپوینتِ رشته، (۱) کدپوینت در cmap نگاشت داشته باشد؛ (۲) گلیفِ متناظر از نظرِ outline (کانتورها + مختصات + bbox + advance) با گلیفِ `.notdef` **یکسان نباشد**؛ (۳) نگاشتِ Unicode، شناسهٔ گلیف، outline و نتیجهٔ رندر جدا ارزیابی شوند. **«دست‌کم ۲۰ نقطه در هر گلیف» به‌تنهایی معیارِ درستی نیست** و کنار گذاشته شد — جعبهٔ فرضیِ ۲۵ نقطه‌ای هم توفو است؛ معیارِ درست، هویت با `.notdef` است. PASS وقتی همهٔ گلیف‌ها این شروط را داشته باشند؛ FAIL اگر حتی یک گلیف outline توخالیِ `.notdef` داشته باشد. **این تست فقط در PR-8 سبز می‌شود و سبزبودنِ آن شرطِ مرجِ PR-8 است** — در PR-2B نوشته نمی‌شود. رندرِ واقعیِ مرورگر در §۱۱ مشاهده نشد و «تأییدنشده» می‌ماند — تستِ ۸٫۲ (پیکسلیِ E2E) آن را می‌گیرد. صریحاً ممنوع: assert روی `document.fonts.check` — در این ایراد `true` دروغین می‌دهد (`pr-1b-issue-diagnostics.md` §۱(هـ)).
- **۸٫۲ — تستِ پیکسلیِ مرورگری (E2E).** ورودی: مطالعهٔ کودکانِ بقره (صفحهٔ ۲) در مرورگرِ واقعی. خروجیِ مورد انتظار: عنصرِ `.mushaf-bismillah` پیکسلِ غیرسفیدِ «جوهر» داشته باشد و هیچ مستطیلِ توخالیِ `.notdef` در ناحیهٔ آن نباشد (assert روی canvas/pixel). PASS وقتی جوهرِ واقعی دیده شود؛ FAIL اگر ناحیه خالی یا پر از جعبه باشد. این تست در فاتحه (صفحهٔ ۱) معنا ندارد، چون آن‌جا بسمله خطِ جدا نیست و از مسیرِ کلمه رندر می‌شود.
- **۸٫۳ — بسملهٔ فاتحه رگرسیون نمی‌خورد.** ورودی: صفحهٔ ۱ با موتورِ یکپارچه. خروجیِ مورد انتظار: بسملهٔ آیهٔ ۱:۱ مثلِ امروز از مسیرِ کلمه رندر شود (نه از مسیرِ خطِ جدا) و شماره‌نخورده بماند. PASS وقتی بسملهٔ فاتحه سالم و شماره‌نخورده باشد؛ FAIL اگر به خطِ جدا تبدیل شود یا شماره بگیرد.

**۹ — چشمِ حفظ**
- **۹٫۱ — پیش‌فرضِ چشم، بسته است.** مکان: `apps/web/components/hifz-study/__tests__/mushaf-eye.test.tsx` (تازه؛ کنارِ `hifz-eye-toggle.test.tsx` و `hifz-eye-layout-shift.test.tsx` موجود). ورودی: منبعِ `QuranHifzStudy.tsx` + `buildV2PageRender` در `apps/web/lib/hifz-page-render.ts` (کلماتِ پنهان با `hidden: written === null` ساخته می‌شوند، سطرهای ۱۲۵، ۱۵۴، ۳۳۶، ۳۸۹). خروجیِ مورد انتظار: حالتِ اولیهٔ چشم «بسته» (چشمِ خط‌خورده) و کلماتِ پنهان placeholder نامرئی (بدون جعبهٔ نقطه‌چین، بدون خطِ نقطه‌چین) باشند. PASS وقتی پیش‌فرض بسته و placeholder نامرئی باشد؛ FAIL در غیر این صورت.
- **۹٫۲ — دامنهٔ چشم از اولین انتخاب پیروی می‌کند.** ورودی: انتخابِ صفحه، سوره، جزء، حزب (هر کدام جداگانه). خروجیِ مورد انتظار: چشم فقط همان واحد را پنهان/آشکار کند (صفحه = همان صفحه؛ سوره = کلِ سوره؛ جزء/حزب = همان بازه)؛ انتخابِ تازه = دامنهٔ تازه + برگشت به بسته. PASS وقتی دامنه در هر چهار حالت درست باشد؛ FAIL اگر دامنه نشت کند (مثلاً چشمِ صفحه، سورهٔ کامل را پنهان کند).
- **۹٫۳ — کلماتِ peekشده هرگز با چشم دوباره پنهان نمی‌شوند + جایگاهِ کلمات تکان نمی‌خورد (E2E).** ورودی: peek یک کلمه، بعد بستنِ چشم؛ و ورق‌زدنِ صفحه با چشمِ باز و بسته در viewport ‏۳۹۰×۸۴۴. خروجیِ مورد انتظار: کلمهٔ peekشده آشکار بماند؛ و `getBoundingClientRect()` همهٔ کلماتِ آشکار پیش و پس از تغییرِ چشم یکسان باشد (layout shift صفر). PASS وقتی هر دو برقرار باشند؛ FAIL اگر peek دوباره پنهان شود یا حتی یک کلمه جابه‌جا شود. (این همان قفلِ `hifz-eye-layout-shift.test.tsx` موجود است، ولی در سطحِ رفتارِ واقعی با مرورگر.)

**۱۰ — عملکردِ موبایل**
- **۱۰٫۱ — زمانِ رندرِ صفحهٔ اول.** ورودی: باز کردنِ صفحهٔ ۱ مصحف با موتورِ یکپارچه در viewport ‏۳۹۰×۸۴۴ روی بیلدِ production (نه dev — بجِ «11 Issues» در dev روی نوارِ حفظ می‌نشیند و اندازه‌گیری را خراب می‌کند؛ `pr-1b-issue-diagnostics.md` §۲). خروجیِ مورد انتظار: صفحهٔ رندرشده (نه «در حال بارگذاری…») در زمانِ قابل‌قبول دیده شود. PASS/FAIL: آستانهٔ زمانی **نامشخص** — باید در PR-2B با اندازه‌گیریِ خطِ مبنای legacy تعیین شود (نمی‌توان عدد اختراع کرد؛ امروز حتی اولین fetch پراکسیِ SVG حدود ۴ ثانیه طول می‌کشد و تکرارِ آن ۰٫۶ ثانیه است — همان سند، §۵). تا وقتی خطِ مبنا اندازه‌گیری نشده، این تست فقط «رندر می‌شود / نمی‌شود» را assert می‌کند، نه عدد را.
- **۱۰٫۲ — حافظه و اسکرولِ بدون گیر.** ورودی: ورق‌زدنِ ۲۰ صفحهٔ پیاپی در موبایل. خروجیِ مورد انتظار: بدون رشدِ بی‌رویهٔ حافظه و بدون گیرِ اسکرول؛ صفحهٔ حفظِ بدون‌اسکرول در موبایل حفظ شود (هدر + صفحه + نوار در یک نما). PASS/FAIL: آستانهٔ حافظه **نامشخص** — در PR-2B با خطِ مبنا تعیین می‌شود.
- **۱۰٫۳ — شاتِ موبایلِ رندرشده، نه خالی.** ورودی: اسکریپتِ گرفتنِ شات. خروجیِ مورد انتظار: پیش از عکاسی، وجودِ `.quran-svg-page svg` **یا** `.mushaf-v2-word` در DOM assert شود (و تا ۱۵ ثانیه صبر شود)؛ شاتِ ۳۹۰×۸۴۴ باید صفحهٔ رندرشده را نشان دهد و در `INDEX.md` ثبت شود. PASS وقتی شات محتوا داشته باشد؛ FAIL اگر «در حال بارگذاری…» عکاسی شود (همان اتفاقِ Gap-1 در PR-1B).

**۱۱ — RTL**
- **۱۱٫۱ — جهتِ ورق در هر دو بخش RTL است.** مکان: `apps/web/lib/__tests__/mushaf-rtl.test.ts` + E2E. ورودی: ورق‌زدن به صفحهٔ بعد در عمومی و در حفظ. خروجیِ مورد انتظار: صفحهٔ بعد از لبهٔ چپ بلند شود و راست‌به‌چپ بچرخد؛ drag به چپ = صفحهٔ بعد (همان رفتارِ PR #201/#202). PASS وقتی جهت در هر دو بخش RTL باشد؛ FAIL اگر حتی یک بخش LTR ورق بخورد.
- **۱۱٫۲ — شمارهٔ صفحه و سربرگ، RTL و خوانا می‌مانند.** ورودی: صفحهٔ ۵۷۴ و صفحهٔ ۱ در موتورِ یکپارچه. خروجیِ مورد انتظار: شمارهٔ چاپیِ صفحه و سربرگِ سوره در جایِ درستِ RTL باشند و آینه نشده باشند (نرمال‌سازیِ SSIM آینه‌کردن را ممنوع می‌کند — PR-1B §۹). **قاعدهٔ وفاداریِ بصری:** SSIM ‏۰٫۹۹ فقط با مرجعِ معتبرِ همان چاپ و همان اندازهٔ صفحه و فونت و شرایطِ رندر معنا دارد؛ اگر مرجعِ تصویریِ معتبر نیست، نتیجه «وفاداریِ بصریِ تأییدنشده» است، نه Pass؛ تمایزِ Facsimile / Derived Vector / Reconstructed Layout در ارزیابیِ بصری حفظ می‌شود. PASS وقتی چیدمان آینه نشده باشد؛ FAIL اگر متن/شماره آینه‌ای شود.
- **۱۱٫۳ — نوارِ تلاوتِ حفظ در RTL نمی‌شکند.** ورودی: نوارِ سبز در viewport ‏۳۹۰×۸۴۴ (همان اندازه‌گیریِ §۲ سند تشخیص: نوار `x=0, w=390`؛ pill در `x=85-141`؛ چشم در `x=264-306`). خروجیِ مورد انتظار: `rect.left >= 0` و `rect.right <= 390` برای هر کنترلِ داخلِ نوار. PASS وقتی همهٔ کنترل‌ها داخل باشند؛ FAIL اگر حتی یک کنترل بیرون بزند. (اندازه‌گیری روی بیلدِ production، بدون بجِ dev.)

**۱۲ — دسترسی‌پذیری**
- **۱۲٫۱ — axe روی صفحهٔ مصحف، خطای critical ندارد.** مکان: E2E با Playwright + `axe-core` (که امروز فقط `devDependency` استفاده‌نشده است). ورودی: صفحهٔ مطالعهٔ هر سه بخش در موتورِ یکپارچه. خروجیِ مورد انتظار: صفر خطای `critical` و صفر خطای `serious` در axe. PASS وقتی صفر باشند؛ FAIL در غیر این صورت. (آستانهٔ `moderate`: **نامشخص** — در PR-2B تصویب شود.)
- **۱۲٫۲ — کلمه قابل‌تپ، با صفحه‌کلید هم قابل‌انتخاب است.** ورودی: فوکوس با Tab روی کلمه و زدنِ Enter. خروجیِ مورد انتظار: همان رفتاری که تپ می‌دهد (هایلایت/پخشِ همان کلمه) رخ دهد و فوکوس دیده شود. PASS وقتی مسیرِ صفحه‌کلید با مسیرِ تپ یکی باشد؛ FAIL اگر کلمه فقط با تپ کار کند.
- **۱۲٫۳ — متنِ جایگزین و نقش‌ها.** ورودی: تصویرِ صفحهٔ واقعی (وقتی آمد) + دکمه‌های ورق. خروجیِ مورد انتظار: تصویر `role="img"` با `aria-label` شاملِ شمارهٔ صفحه و سوره داشته باشد؛ دکمه‌ها برچسبِ خوانا داشته باشند. PASS وقتی همهٔ کنترل‌ها برچسب داشته باشند؛ FAIL اگر دکمه‌ای بی‌برچسب باشد.

**۱۳ — کش و آفلاین**
- **۱۳٫۱ — داراییِ مصحف با نسخه کش می‌شود، نه با زمان.** مکان: `apps/api/tests/test_quran_mushaf_cache.py` (تازه) + E2E. ورودی: دو درخواستِ پیاپی برای همان داراییِ صفحه (SVG/JSON/فونت). خروجیِ مورد انتظار: پاسخِ دوم از کش (یا `304`/`ETag`/`sha256` یکسان) باشد و هشِ دارایی با رکوردِ `MushafDataProvider` (`source + licence + version + sha256`) بخواند. PASS وقتی هش‌ها یکسان باشند؛ FAIL اگر دارایی بدون هش سرو شود یا هش بین دو درخواست عوض شود.
- **۱۳٫۲ — آفلاین: صفحهٔ کش‌شده بدون شبکه باز می‌شود.** ورودی: باز کردنِ صفحهٔ ۱، قطعِ شبکه، رفرش. خروجیِ مورد انتظار: صفحهٔ کش‌شده رندر شود (نه صفحهٔ خالی) و خطایِ صادقانهٔ «آفلاین — نسخهٔ کش‌شده» نشان داده شود؛ **نه** اینکه سکوت کند یا صفحهٔ چاپِ دیگر را نشان دهد. PASS وقتی نسخهٔ کش‌شده با برچسبِ صادقانه بیاید؛ FAIL اگر صفحهٔ خالی یا چاپِ اشتباه بیاید. (توجه: QF Content Sync هفت‌روزهٔ زنده برای مسیرِ QF الزامی است و بستهٔ آفلاینِ یک‌باره مجاز نیست — PR-1B پاسخِ ۷، مورد ۱۰؛ این تست نباید بستهٔ آفلاینِ غیرمجاز را قفل کند.)
- **۱۳٫۳ — کشِ تنظیمات بیش از ۶۰ ثانیه دادهٔ قدیمی نمی‌دهد.** ورودی: تغییرِ flag در CRM و خواندنِ `GET /api/v1/settings/public`. خروجیِ مورد انتظار: حداکثر پس از TTL کش (۶۰ ثانیه) + `revalidate: 120` وب، مقدارِ تازه دیده شود. PASS وقتی مقدارِ تازه در این پنجره بیاید؛ FAIL اگر پس از آن هم مقدارِ قدیمی سرو شود.

**۱۴ — rollback**
- **۱۴٫۱ — برگرداندنِ flag به `legacy`، رندررِ قدیمی را برمی‌گرداند.** مکان: `apps/api/tests/test_quran_mushaf_engine_flag.py` (تازه) + E2E. ورودی: `PUT /api/v1/admin/settings` با `{"quran.mushaf_engine.general": "unified"}`، بعد همان کلید = `"legacy"`؛ در هر دو حالت `GET /api/v1/settings/public` خوانده شود. خروجیِ مورد انتظار: مقدارِ عمومی دقیقاً همان چیزی باشد که نوشته شد؛ و وب پس از رفرش، در حالتِ اول موتورِ `unified` و در حالتِ دوم موتورِ legacy را رندر کند (با نشانگرِ منبعِ PR-2B). PASS وقتی هر دو جهت درست کار کنند؛ FAIL اگر برگرداندنِ flag موتور را برنگرداند.
- **۱۴٫۲ — مقدارِ نامعتبر، legacy می‌دهد نه ۵۰۰ (سیاستِ یکپارچه با §۷).** ورودی: `PUT` با مقدارِ `"banana"` برای `quran.mushaf_engine` (یا عدد/آبجکت). خروجیِ مورد انتظار (دو لایهٔ جدا): (۱) لایهٔ API: **۴۰۰** با پیامِ روشنِ اعتبارسنجی (الگوی موجودِ `_validate_*` در `platform_settings.py`) — این ۴۰۰ **توصیهٔ** §۷٫۷ است، نه حکمِ قطعی؛ تصمیمِ نهایی با مالک در D2 است و اگر مالک تصمیمِ دیگری گرفت، این assert با همان تصمیم عوض می‌شود؛ (۲) لایهٔ انتخابِ رندرر: اگر مقداری نامعتبر به هر دلیل به لایهٔ انتخاب برسد، انتخابِ امنِ `legacy` + ثبتِ علت در `SourceDiagnostics` (`flagForcedLegacy`). **هرگز** ۵۰۰ و **هرگز** فعال‌شدنِ موتورِ تازه با مقدارِ نامعتبر و **هرگز** تغییرِ بی‌صدای چاپ یا رندرر. PASS وقتی هر دو لایه این رفتار را داشته باشند؛ FAIL اگر ۵۰۰ بدهد یا موتورِ تازه فعال شود یا تغییرِ بی‌صدا رخ دهد.
- **۱۴٫۳ — rollback داده را عوض نمی‌کند.** ورودی: بوکمارک + آخرین‌خوانده + تنظیماتِ حفظِ کاربر، پیش و پس از یک چرخهٔ کاملِ `legacy → unified → legacy`. خروجیِ مورد انتظار: هر سه دقیقاً یکسان بمانند (هشِ رکوردها عوض نشود). PASS وقتی هیچ رکوردی تغییر نکند؛ FAIL اگر حتی یک رکورد جابه‌جا شود.

---

## ۹. نقشهٔ PR

### ۹٫۱ نکتهٔ شماره‌گذاری

توالیِ زیر، توالیِ **این مأموریت** است (PR-2A تا PR-9). با §۱۰ گزارشِ PR-1B فرق می‌کند: آن‌جا PR-2 بنیانِ موتور، PR-3 مدنیِ واقعی، PR-4 ایندوپاک، PR-5 عمومی، PR-6 حفظ، PR-7 کودکان و PR-8 پذیرشِ موبایل/دسکتاپ بود — بدونِ PR-2B تشخیص و بدونِ جداکردنِ V4/V2/V1. نگاشت: PR-2 در PR-1B ≈ PR-2A + PR-2B در این‌جا؛ PR-3 در PR-1B ≈ PR-3 + PR-4 + PR-5 در این‌جا (به تفکیکِ چاپ)؛ PR-5/6/7 در PR-1B ≈ PR-6/7/8 در این‌جا؛ PR-8 در PR-1B ≈ PR-9 در این‌جا. هر جا تضادی باشد، **توالیِ این مأموریت ملاک است.**

### ۹٫۲ قوانینِ حاکم بر همهٔ PRها

- هیچ PRای رندررهای legacy را حذف نمی‌کند؛ هیچ PRای مستقیم به main مرج نمی‌شود (قانونِ پروژه: push/merge فقط از مسیرِ مرورگرِ لاگین‌شده؛ مرج با merge commit، هرگز squash/rebase، هرگز حذفِ شاخه).
- هر PR مستقل mergeable و rollback-able است؛ هر PR فقط وقتی مرج می‌شود که CI آن کاملاً سبز باشد (اگر حتی یک job قرمز بود، بدونِ مرج — خواندنِ لاگ و گزارش).
- هیچ فعال‌سازی برای همهٔ کاربران، پیش از تأییدِ مالک پروژه نیست (flag پیش‌فرض `legacy` در همهٔ PRها).
- هر PR باید `git diff` خودش را با diff محلی مقایسه کند پیش از اینکه «تمیز» گزارش شود (درسِ ۲۰۲۶-۱۱-۲۰).
- **هیچ گیتِ مجوزی با وجودِ فایل در مخزن یا موفقیتِ فنی دور زده نمی‌شود.** هر مرحله که دادهٔ تازه وارد محصول می‌کند، گیتِ مجوزِ مستقل دارد؛ موفقیتِ فنی (تستِ سبز، رندرِ درست) مجوز نیست.

### ۹٫۳ جدولِ توالی

| PR | نام | منتظرِ چیست | ریسک |
|---|---|---|---|
| PR-2A | قراردادِ داده + معماری | تأییدِ این گزارش | پایین (فقط سند) |
| PR-2B | تشخیصِ منبع + تستِ تشخیصِ رندرر | **تأییدِ رسمیِ طراحیِ PR-2A توسط مالک** + PR-2A (قرارداد) | پایین–متوسط |
| PR-3 | نمونهٔ آزمایشیِ V4 ‏۱۴۴۱ (کاندیدِ فنی، نه چاپِ آمادهٔ تولید) | گیتِ مجوزِ مستقل: بسته‌شدنِ سؤالِ LICENSE باندلِ `quran-svg-elements` | متوسط |
| PR-4 | مدنی V2 / ۱۴۲۱ | تأییدِ کتبیِ QUL/Tarteel برای چیدمان + تأییدِ KFGQPC برای فونت‌های QCF | بالا (مجوز) |
| PR-5 | مدنی V1 / ۱۴۰۵ | **وجودِ اصلِ یک منبعِ ۱۴۰۵** (امروز هیچ‌کدام نیست) + مجوزِ آن | بالا (منبع) |
| PR-6 | عمومی | PR-3 (موتورِ کارا با یک چاپ) + PR-2B | متوسط |
| PR-7 | حفظ | PR-6 + دادهٔ ۱۴۰۵ (PR-5) یا تصمیمِ مالک برای ماندن روی V2 | بالا (چشم/ASR) |
| PR-8 | کودکان | PR-6 + تایمینگِ سالمِ کلمه (§۶٫۵) | متوسط–بالا |
| PR-9 | responsive + بهینه‌سازی | PR-6/7/8 | پایین–متوسط |

### ۹٫۴ هر PR — جزئیات

**PR-2A — قراردادِ داده و معماری (این گزارش)**
- **تعریفِ اصلاح‌شدهٔ PR-2A:** فقط بازبینی و طراحی؛ **تنها خروجی همین فایلِ واحد** (`PR-2A-EXECUTIVE-DESIGN.md`) است. در PR-2A هیچ تستی نوشته یا اجرا نشده است؛ هیچ فایلِ قراردادِ جدایی (`docs/quran/unified-mushaf-contract.md`) ساخته نشده است — قراردادِ ۱۲ مدل در §۴ همین سند است؛ شاخهٔ پشتیبان و تگ دست‌نخورده‌اند و push آن‌ها جزو PR-2A نیست؛ هیچ commit/push/merge/PRای انجام نشده است. هر نیازِ آینده (تست‌ها، فایلِ قراردادِ جدا، push شاخهٔ پشتیبان، هارنسِ Playwright) به مرحلهٔ آینده منتقل شده و وابستگی‌اش در §۱۱ ثبت شده است.
- وابستگی: تأییدِ PR-1B توسط مالک (که در ۲۰۲۶-۱۱-۲۴ ~۱۷:۲۱ برای PR-1 و ~۱۷:۴۴ برای PR-1B داده شد — «تأیید می‌کنم، ادامه بده»).
- ریسک: پایین — فقط سند است؛ ریسکِ اصلی، تصویبِ قراردادی است که بعداً با واقعیتِ کد نخواند (برای همین هر مسیرِ قرارداد باید به فایلِ موجود ارجاع دهد، نه به کدِ فرضی).
- تست‌های لازم: **هیچ تستی در PR-2A نوشته یا اجرا نمی‌شود.** بازبینیِ قرارداد در برابرِ کدِ واقعی (هر مسیرِ فایل در قرارداد باید `ls` شود)؛ تست‌های ۶٫۱ و ۸٫۱ به دو گروه تقسیم شده‌اند (§۸): نسخهٔ **تشخیصی** (گروه A: ‏۶٫۱-A، ‏۶٫۴-A، ‏۸٫۱-A) در PR-2B نوشته می‌شود و وضعیتِ امروز را گزارش می‌دهد بدونِ قرمزکردنِ CI؛ نسخهٔ **پذیرشی** (گروه B: ‏۶٫۱-B، ‏۶٫۴-B، ‏۸٫۱-B) در PR-8 نوشته و فعال می‌شود و فقط پس از پیاده‌سازی سبز می‌شود. هیچ تستِ قرمزی خروجیِ قابلِ مرجِ هیچ PRای نیست (§۹٫۲).
- پذیرش: مالک، قرارداد + این گزارش را تأیید کند؛ هیچ «نامشخص»ِ بدونِ صاحب در گزارش نماند (هر مورد یا تصمیم گرفته شده یا صریحاً به PR بعدی ارجاع داده شده).
- شرطِ توقف: اگر مالک قرارداد را تأیید نکرد، هیچ PR کدی شروع نمی‌شود.
- rollback: ندارد (سند است) — ولی سندِ PR-2A نباید به‌عنوانِ «تصمیمِ نهاییِ موتور» خوانده شود تا وقتی PR-2B تشخیص را نیاورده است.

**PR-2B — تشخیصِ منبع (Source Diagnostics) + تستِ تشخیصِ رندرر**
- فایل‌های احتمالی: `apps/web/lib/mushaf-diagnostics.ts` (تازه؛ `source + licence + version + sha256` هر دارایی) + `apps/web/lib/__tests__/mushaf-fallback.test.ts` (§۸٫۳٫۷٫۱) + `apps/api/tests/test_quran_mushaf_diagnostics.py` (§۸٫۳٫۷٫۳) + نشانگرِ منبعِ رندر در dev (لاگ/بجِ کوچک که بگوید صفحهٔ فعلی SVG است یا V2 fallback — درسِ §۵ سند تشخیص) + گامِ `node --test` وب در `.github/workflows/ci.yml` + هارنسِ Playwright (نصب + کانفیگ + اسکریپتِ شاتِ طلایی با assertِ پیش از عکاسی، §۸٫۳٫۱۰٫۳) + تست‌های تشخیصیِ ۶٫۱-A و ۶٫۴-A و ۸٫۱-A (§۸٫۳٫۶ و §۸٫۳٫۸ — گزارشِ وضعیتِ امروز، بدونِ قرمزکردنِ CI).
- وابستگی: **تأییدِ رسمیِ طراحیِ PR-2A توسط مالک** + قراردادِ PR-2A (`MushafDataProvider` و `RenderingFallback`). به **هیچ** مجوزِ تازه‌ای نیاز ندارد (تشخیص، دادهٔ تازه وارد محصول نمی‌کند).
- ریسک: پایین–متوسط؛ ریسکِ اصلی، هارنسِ Playwright است (وابستگیِ تازه + CI) و اینکه نشانگرِ منبع در production دیده نشود (فقط dev).
- تست‌های لازم: §۸٫۳٫۷ (هر سه تست)، §۸٫۳٫۱۳٫۱ (کشِ دارایی)، §۸٫۳٫۱۴٫۱ (flag در هر دو جهت)، §۸٫۳٫۳٫۱ (جعبه‌ها — skip تا وقتی داده نیست)، §۸٫۳٫۶ (فقط ۶٫۱-A و ۶٫۴-A تشخیصی) و §۸٫۳٫۸ (فقط ۸٫۱-A تشخیصی).
- پذیرش: برای هر صفحهٔ رندرشده، منبعِ حقیقی (SVG/V2/DK/V4/متن) با سه assertِ §۸٫۳٫۷٫۲ قابلِ اثبات باشد؛ خطِ مبنای موبایلِ نمای صفحهٔ مصحفِ عمومی (که در PR-1B خالی ماند) با شاتِ رندرشده بسته شود؛ CI وب تست‌ها را اجرا کند.
- شرطِ توقف: اگر تشخیص نشان داد منبعی که «زنده» فرض می‌شد، در عمل fallback است (مثل SVG در PR-1)، PR-3 شروع نمی‌شود تا علتِ ریشه‌ای (fetch/parse/زمان‌بندی) معلوم شود؛ اگر هارنسِ Playwright در CI پایدار نشد، تست‌های E2E به‌صورتِ محلیِ مستند باقی می‌مانند و PR-3 با تست‌های واحدِ قفل‌شده جلو می‌رود (تصمیم با هماهنگ‌کننده).
- rollback: حذفِ نشانگرِ dev + برگرداندنِ گامِ CI؛ هیچ رفتارِ محصولی عوض نمی‌شود، پس rollbackِ آن حذفِ کدِ تشخیص است.

**PR-3 — نمونهٔ آزمایشیِ V4 ‏۱۴۴۱ (نخستین کاندیدِ فنیِ روی موتور، به‌عنوان «بازسازی‌شده» — نه چاپِ آمادهٔ تولید)**
- فایل‌های احتمالی: `apps/web/lib/mushaf-editions/v4-1441.ts` (تازه؛ `EditionManifest` + آداپتورِ `quran-svg-elements`) + دادهٔ باندلِ elements (vendorشده یا CDN نسخه‌دار — تصمیم با PR-2B) + `apps/web/lib/__tests__/mushaf-identity.test.ts` (§۸٫۳٫۱)، `mushaf-word-identity.test.ts` (§۸٫۳٫۲)، `mushaf-geometry.test.ts` (§۸٫۳٫۳) + شات‌های طلاییِ صفحاتِ ۱، ۲، شروع/پایانِ سوره، صفحهٔ مشترک + برچسبِ صادقانهٔ «بازسازی‌شده» در UI (نه «تصویرِ واقعیِ چاپی»).
- وابستگی: **بسته‌شدنِ سؤالِ LICENSE داخلِ باندلِ دانلودیِ `quran-svg-elements`** (دانلودِ باندلِ v2.0.0 و خواندنِ `LICENSE` داخلِ آن، یا پاسخِ `legal@quran.ws`) + PR-2B (موتورِ بنیان + تشخیص). این وابستگیِ مجوزی است، نه فنی — بدونِ آن، PR-3 شروع نمی‌شود. V4 نخستین **کاندیدِ فنی** برای بررسیِ تعامل و هندسه است، نه «اولین چاپِ آمادهٔ تولید»؛ تا وقتی مجوزِ همهٔ دارایی‌های ضروری‌اش (چیدمان، فونت، گلیف) روشن نشود، وضعیتِ تولیدی‌اش «تأییدنشده» است. پیش‌نویسِ درخواست در `docs/quran/license-requests/` هست (فقط پیش‌نویس — ارسال فقط با تأییدِ صریحِ مالک).
- ریسک: متوسط؛ ریسکِ اصلی، مجوز (اگر باندل LICENSE نداشته باشد، PR-3 به «بازسازی با چیدمانِ QUL + فونتِ DK» می‌افتد — که آن هم امروز «تأییدنشده» است؛ پس مسیرِ جایگزین هم مسدود است و PR-3 متوقف می‌ماند) + اینکه جعبه‌های V4 ‏۱۴۴۱ به هیچ چاپِ دیگری قابلِ انتقال نیستند (مستنداتِ خودِ elements).
- تست‌های لازم: §۸٫۳٫۱، §۸٫۳٫۲، §۸٫۳٫۳ (با دادهٔ واقعیِ elements)، §۸٫۳٫۷ (fallback)، §۸٫۳٫۸ (بسمله — با رشتهٔ کدگذاری‌شده یا فونتِ متنی، نه با همان فونتِ خراب)، §۸٫۳٫۹٫۳ (SSIM ≥ ۰٫۹۹ در برابرِ مرجعِ همان چاپ — فقط وقتی مرجعِ واقعیِ ۱۴۴۱ در دست باشد؛ در غیر این صورت «غیرقابل اندازه‌گیری» ثبت شود، نه عددِ ساختگی).
- پذیرش: نمونهٔ چندصفحه‌ایِ ۱۴۴۱ روی موتور رندر شود؛ هر کلمه جعبهٔ خودش را داشته باشد؛ SSIM در برابرِ مرجعِ همان چاپ ≥ ۰٫۹۹ (یا «غیرقابل اندازه‌گیری» با ذکرِ دقیقِ کمبود)؛ برچسبِ «بازسازی‌شده» دیده شود؛ flag در `"legacy"` بماند و هیچ کاربری موتورِ تازه را نبیند.
- شرطِ توقف: اگر LICENSE باندل بسته نشد، PR-3 متوقف می‌شود (نه اینکه با دادهٔ بدونِ مجوز جلو برود)؛ اگر SSIM زیر ۰٫۹۹ بود، PR-3 به PR-2B برمی‌گردد (مشکلِ موتور است، نه داده)؛ اگر جعبهٔ حتی یک کلمه بیرونِ صفحه بود، PR-3 متوقف می‌شود.
- rollback: حذفِ آداپتورِ V4 + برگرداندنِ flag به `"legacy"` (که از اول هم `"legacy"` بوده)؛ legacy دست‌نخورده باقی می‌ماند.

**PR-4 — مدنی V2 / ۱۴۲۱**
- فایل‌های احتمالی: `apps/web/lib/mushaf-editions/v2-1421.ts` (تازه؛ آداپتورِ چیدمانِ V2 موجودِ `quran-mushaf-v2.json` + چانک‌های `quran-mushaf-v2-pages/` + گلیف‌های `quran-mushaf-v2-glyphs/`) + دیتاستِ هندسهٔ کلمهٔ ۱۴۲۱ (تازه — روشِ ساخت: OCR + QA یا اندازه‌گیریِ DOM از رندرِ دیجیتال + کالیبراسیونِ هندسیِ هر صفحه؛ اول روی چند صفحهٔ نمونه سنجیده شود) + تست‌های §۸٫۳٫۱–۶٫۳ برای ۱۴۲۱ + شات‌های طلاییِ ۳۶ صفحهٔ متفاوت (۱۲۰، ۱۲۱، ۱۲۲، ۱۲۳، ۱۴۴، ۱۴۵، ۵۳۱–۵۳۴، ۵۶۴، ۵۶۵، ۵۶۷–۵۷۰، ۵۷۵، ۵۷۶، ۵۸۳–۶۰۰ — فهرستِ بسته‌شدهٔ PR-1B).
- وابستگی: **تأییدِ کتبیِ Tarteel/QUL برای چیدمان‌ها** (کامنتِ قابل‌مشاهده روی Issue #596 یا ایمیلِ رسمی — پاسخِ نقل‌شدهٔ PR-1 قابلِ بازتولید نیست) **و** تأییدِ کتبیِ KFGQPC برای فونت‌های صفحه‌ایِ QCF (شاملِ تبدیلِ TTF→WOFF2). هر دو امروز «تأییدنشده»اند. بدونِ هر دو، PR-4 شروع نمی‌شود. (توجه: چیدمانِ V2 در ریپو هست، ولی بودنِ داده با مجوزِ استفاده یکی نیست — همان تفکیکِ PR-1B: «لایسنسِ فونت، لایسنسِ گلیف/تصویر نیست؛ لایسنسِ دادهٔ چیدمان، لایسنسِ صفحهٔ چاپی نیست».)
- ریسک: بالا (مجوز + دیتاستِ هندسه که برای ۶۰۴ صفحه باید ساخته شود). ریسکِ فنیِ دومِ پیشین (مقایسهٔ ناقصِ V2/V4) در §۶٫۳ همین گزارش بسته شد — مقایسهٔ کاملِ ۶۰۴ صفحه اجرا شد: ۲۲۹ یکسان، ۳۷۵ متفاوت، ۱۲۰ با خط‌شکستِ واقعی؛ PR-4 باید این ۱۲۰ صفحه را با چیدمانِ درستِ خودشان رندر کند، نه اینکه از p1 تعمیم دهد.
- تست‌های لازم: §۸٫۳٫۱–۸٫۳٫۴ برای ۱۴۲۱؛ §۸٫۳٫۷ (fallback)؛ §۸٫۳٫۱۰ (عملکردِ موبایل با ۶۰۴ صفحهٔ ۱۴۲۱)؛ SSIM در برابرِ `refs/new-574.png` (اسکنِ واقعیِ ۱۴۲۱) — فقط ممیزیِ داخلی، چون مجوزِ اسکن‌های archive.org هنوز بررسی نشده است.
- پذیرش: ۱۴۲۱ روی موتور رندر شود؛ هندسهٔ کلمه برای همهٔ ۶۰۴ صفحه باشد؛ ۳۶ صفحهٔ متفاوت با چیدمانِ درستِ خودشان رندر شوند؛ flag بخشیِ عمومی هنوز `"legacy"` باشد.
- شرطِ توقف: اگر مجوزِ QUL یا QCF نرسید، PR-4 متوقف می‌ماند (نه بازسازیِ بدونِ مجوز)؛ اگر دیتاستِ هندسه روی صفحاتِ نمونه QA را رد کرد، ساختِ ۶۰۴ صفحه شروع نمی‌شود.
- rollback: حذفِ آداپتورِ V2؛ flag در `"legacy"` می‌ماند.

**PR-5 — مدنی V1 / ۱۴۰۵**
- فایل‌های احتمالی: `apps/web/lib/mushaf-editions/v1-1405.ts` (تازه) + دیتاستِ چیدمانِ V1 + دیتاستِ هندسهٔ کلمهٔ ۱۴۰۵ (تازه) + تست‌های §۸٫۳٫۱–۸٫۳٫۳ برای ۱۴۰۵ + شات‌های طلاییِ صفحاتِ ۱، ۲، ۵۷۴ (در برابرِ `refs/old-574.png` — فقط ممیزیِ داخلی تا وقتی مجوزِ اسکن روشن شود).
- وابستگی: **وجودِ اصلِ یک منبعِ ۱۴۰۵.** امروز هیچ‌کدام نیست: نه چیدمانِ V1 در کد هست، نه فونتِ V1، نه اسکنِ دارای مجوز. این یک وابستگی است، نه یک پیش‌فرض. مسیرهایِ نامزد: چیدمانِ V1 در QUL (منبعِ ۱۵ — نیازمندِ حساب، ۴۰۱) + تأییدِ کتبیِ QUL برای همان منبع + بررسیِ مجوزِ اسکن‌های archive.org (`refs/old-574.png`). تا وقتی حتی یک منبعِ ۱۴۰۵ پیدا و تأیید نشود، PR-5 **قابلِ شروع نیست** — و این را باید صریح گفت، نه اینکه PR-5 را «در نوبت» گذاشت. اگر مالک تصمیم بگیرد حفظ روی V2 بماند، PR-5 حذف می‌شود و PR-7 با V2 جلو می‌رود (تصمیمِ مالک، نه تصمیمِ عامل).
- ریسک: بالا (منبع + مجوز + دیتاست). ریسکِ مضاعف: «مصحفِ ۱۴۰۵» در ذهنِ کاربر، چاپِ هدفِ حفظ است؛ هر بازسازیِ ناقصِ ۱۴۰۵ بدتر از نداشتنِ آن است، چون توقعِ «دقیقاً مثلِ عکسِ چاپی» را می‌سازد.
- تست‌های لازم: §۸٫۳٫۱–۸٫۳٫۴ برای ۱۴۰۵؛ مقایسهٔ کاملِ ۱۴۰۵ در برابرِ ۱۴۲۱ روی ۳۶ صفحهٔ متفاوت؛ §۸٫۳٫۹ (چشم) روی چیدمانِ واقعیِ ۱۴۰۵.
- پذیرش: منبعِ ۱۴۰۵ با مجوزِ تأییدشده + هندسهٔ کامل + SSIM ≥ ۰٫۹۹ در برابرِ مرجعِ همان چاپ؛ در غیر این صورت «غیرقابل اندازه‌گیری».
- شرطِ توقف: اگر هیچ منبعِ ۱۴۰۵ پیدا نشد، PR-5 بسته می‌شود و به مالک گزارش می‌شود (نه اینکه با دادهٔ ۱۴۲۱ و برچسبِ ۱۴۰۵ جلو برود — آن تقلب است).
- rollback: حذفِ آداپتورِ V1؛ حفظ روی رندررِ امروز (V2 + V4) می‌ماند.

**PR-6 — عمومی (General Reader Integration)**
- فایل‌های احتمالی: `apps/web/components/QuranMushafPage.tsx` (شاخهٔ موتور)، `apps/web/components/QuranReader.tsx` (عبورِ flag + غیرفعال‌کردنِ picker رندررِ legacy وقتی `unified` است)، `apps/web/components/QuranMushafPicker.tsx` (برچسبِ حالتِ `unified`)، `apps/web/lib/settings.ts` (فیلدِ flag)، `apps/api/app/core/platform_settings.py` (۴ کلید + اعتبارسنج)، `apps/api/app/modules/meta/router.py` (سفیدلیستِ عمومی)، `apps/crm/src/lib/quran.ts` + `apps/crm/src/pages/Quran.tsx` (UI flag)، `apps/api/tests/test_quran_mushaf_engine_flag.py` (§۸٫۳٫۱۴)، `apps/api/tests/test_admin_settings_empty_values.py` (توسعه — کلیدهای تازه نباید ذخیرهٔ گروه را بشکنند).
- وابستگی: PR-3 (موتورِ کارا با دست‌کم یک چاپ) + PR-2B (تشخیص + هارنس). به PR-4/PR-5 وابسته نیست — عمومی با هر چاپی که آماده باشد شروع می‌شود (پیشنهادِ PR-1B §۶٫۴: عمومی با ۱۴۲۱؛ ولی اگر ۱۴۲۱ مجوز نداشت و ۱۴۴۱ داشت، عمومی با ۱۴۴۱ شروع می‌شود — تصمیم با مالک در زمانِ PR-6).
- ریسک: متوسط؛ ریسکِ اصلی، `QuranReader.tsx` با ۴٬۴۵۳ خط است (خواندنِ کاملِ آن در PR-1 انجام نشد — فقط grep هدفمند + نمونه‌خوانی) و شاخهٔ موتور باید دقیقاً همان‌جایی باشد که `QuranMushafPage` صدا زده می‌شود (`:2263`، `:3590`، `:3711`، `:4081`)، نه در مسیرِ کارتِ آیه (حالتِ `surah` صفحهٔ مصحف ندارد).
- تست‌های لازم: §۸٫۳٫۷٫۲ (تشخیصِ منبعِ زنده)، §۸٫۳٫۱۱ (RTL)، §۸٫۳٫۱۲ (axe)، §۸٫۳٫۱۳ (کش/آفلاین)، §۸٫۳٫۱۴ (rollback)، §۸٫۳٫۱–۸٫۳٫۳ برای چاپِ انتخاب‌شده، §۸٫۳٫۸ (بسمله در عمومی — همان الگوی توفو در `QuranMushafPage.tsx:579-589`).
- پذیرش: عمومی با `quran.mushaf_engine.general = "unified"` رندرِ موتورِ یکپارچه را نشان دهد و با `"legacy"` دقیقاً رندرِ امروز را (شاتِ طلاییِ PR-1B در هر سه اندازه)؛ بوکمارک/دیپ‌لینک/آخرین‌خوانده بی‌تغییر؛ پلیر، ترجمه (فقط `en.sahih` + `fa.makarem`)، تفسیر و تنظیماتِ نمایش کار کنند.
- شرطِ توقف: اگر شاتِ طلاییِ عمومی با legacy پس از PR-6 حتی یک پیکسلِ ناخواسته فرق کرد، PR-6 متوقف می‌شود (رگرسیونِ legacy ممنوع است)؛ اگر SSIM زیر ۰٫۹۹ بود، عرضه متوقف و به PR-2B برمی‌گردد.
- rollback: flag بخشیِ عمومی به `"legacy"` (بدونِ deploy)؛ یا برگرداندنِ deploy به نسخهٔ پیش از PR-6.

**PR-7 — حفظ (Hifz Integration)**
- فایل‌های احتمالی: `apps/web/components/QuranHifzStudy.tsx` (شاخهٔ موتور در `renderPageSection`، سطرِ ۳۶۷۶)، `apps/web/lib/hifz-page-render.ts` (اتصالِ `buildV2PageRender` به هندسهٔ موتور)، `apps/web/components/hifz-study/HifzNassScroll.tsx` (نصِ کلِ قرآن، ۶۰۴ صفحه)، تست‌های `apps/web/components/hifz-study/__tests__/mushaf-eye.test.tsx` (§۸٫۳٫۹) + تست‌های موجودِ چشم/peek (که باید سبز بمانند).
- وابستگی: PR-6 (الگوی اتصالِ بخش به موتور) + PR-5 (دادهٔ ۱۴۰۵) **یا** تصمیمِ صریحِ مالک که حفظ فعلاً روی V2 بماند (در آن صورت PR-7 با آداپتورِ PR-4 جلو می‌رود و PR-5 بعداً می‌آید). بدونِ یکی از این دو، PR-7 شروع نمی‌شود.
- ریسک: بالا؛ حساس‌ترین بخش است: چشم/ASR/SRS/داشبوردِ طرحِ ۴ نباید تکان بخورند؛ آستانه‌های سبز ۰٫۸/کهربایی ۰٫۵ و VAD انرژی‌محور دست نمی‌خورند؛ محدودیتِ شناخته‌شده: حزبِ ۵۴ (شروعِ ۱۶:۱ وسطِ صفحهٔ ۲۶۷) روی صفحهٔ مرزی کاری نمی‌کند — موتور نباید این را بدتر کند.
- تست‌های لازم: §۸٫۳٫۹ (هر سه تست، شاملِ layout shift صفر)، §۸٫۳٫۴ (آیه‌های چندتکه در نصِ ۶۰۴ صفحه‌ای)، §۸٫۳٫۵ (تایمینگ — حفظ از همان `useQuranListen` استفاده می‌کند)، تست‌های رگرسیونِ موجودِ حفظ (`apps/api/tests/test_hifz_*.py` و `apps/web/lib/__tests__/hifz-*.test.ts` — همه باید سبز بمانند).
- پذیرش: با موتورِ یکپارچه، جایگاهِ هیچ کلمه‌ای تکان نخورد (تستِ ۹٫۳)؛ چشم/peek/SRS/ASR دقیقاً مثلِ امروز کار کنند؛ ناوبریِ میان‌سوره‌ای تا ۱۱۴:۶ حفظ شود؛ flag بخشیِ حفظ هنوز `"legacy"` باشد تا وقتی مالک تأیید کند.
- شرطِ توقف: اگر حتی یک کلمه جابه‌جا شد، PR-7 متوقف می‌شود؛ اگر نمره‌دهیِ ASR روی همان صوت، نمرهٔ متفاوت داد، PR-7 متوقف می‌شود (تغییرِ موتورِ رندر نباید نمره را عوض کند).
- rollback: flag بخشیِ حفظ به `"legacy"`؛ حفظ به `buildV2PageRender` امروز برمی‌گردد.

**PR-8 — کودکان (Children Integration)**
- فایل‌های احتمالی: `apps/web/components/QuranChildren.tsx` (جایگزینیِ `QuranMushafV2Page` مستقیمِ `:804-824` با موتور + پیاده‌سازیِ واقعیِ `playWord`/`pauseWord`/`repeatWord` + وردبار — که امروز فقط در شاخهٔ v5 ادغام‌نشده‌اند و در HEAD نیستند)، `apps/web/lib/quran-listen.ts` (افزودنِ `playWord` به هوکِ مشترک — با احتیاط، چون حفظ هم از همین هوک استفاده می‌کند)، تست‌های §۸٫۳٫۶ (۶٫۱-B و ۶٫۲ و ۶٫۳ و ۶٫۴-B — همه باید در این PR سبز شوند)، تست‌های موجودِ `apps/api/tests/test_children_section.py`.
- وابستگی: PR-6 (الگوی اتصال) + تایمینگِ سالمِ کلمه (§۶٫۵ — سلامتِ `GET /api/v1/quran/recitation/timing` باید پیش از PR-8 با تستِ خودکار قفل شود، نه با مشاهدهٔ دستی؛ `pr-1b-issue-diagnostics.md` §۴(د)) + چاپِ ۱۴۲۱ (PR-4) برای مطالعهٔ کودکان (تصمیمِ ثبت‌شده: کودکان = مدنی ۱۴۲۱). اگر PR-4 مجوز نگرفت، PR-8 با ۱۴۴۱ شروع نمی‌شود مگر با تصمیمِ صریحِ مالک.
- ریسک: متوسط–بالا؛ ریسکِ اصلی، `playWord` واقعی است (نیازمندِ هندسه + تایمینگِ واقعی + توقفِ دقیق در پایانِ کلمه) و اینکه تغییرِ `useQuranListen` حفظ را هم تکان دهد.
- تست‌های لازم: §۸٫۳٫۶ (۶٫۱-B و ۶٫۲ و ۶٫۳ و ۶٫۴-B — همه باید سبز شوند)، §۸٫۳٫۸ (بسمله — ۸٫۱-B پذیرشی باید سبز شود؛ باگِ واقعیِ امروز در همین بخش است؛ PR-8 بدونِ حلِ بسمله مرج نمی‌شود)، §۸٫۳٫۵ (تایمینگ)، آزمون‌های چندگزینه‌ای/جورکردنی و ستارهٔ ۰–۳ و داشبوردِ کودکان (رگرسیون).
- پذیرش: تپِ کلمه فقط همان کلمه را پخش کند و در پایانِ آن بایستد (تستِ ۶٫۲ و ۶٫۳)؛ در نبودِ سگمنتِ واقعی، خطایِ صریح با دلیل باشد (هرگز سقوطِ خاموش به `playFrom(ayah)`)؛ حالتِ تقریبی فقط اگر مالک آن را به‌عنوان انتخابِ مستقل و آگاهانه تصویب کرده باشد (D16)؛ بسملهٔ بقره سالم باشد (تستِ ۸٫۲)؛ ویدیوی سوره، آزمون و ستاره مثلِ امروز کار کنند.
- شرطِ توقف: اگر تستِ ۶٫۱-B یا ۶٫۴-B یا ۸٫۱-B قرمز ماند، PR-8 مرج نمی‌شود؛ اگر بسمله توفو ماند، PR-8 مرج نمی‌شود.
- rollback: flag بخشیِ کودکان به `"legacy"`؛ کودکان به `QuranMushafV2Page` امروز برمی‌گردند.

**PR-9 — پذیرشِ responsive و بهینه‌سازی**
- فایل‌های احتمالی: تست‌های E2E در هر سه اندازه (۳۹۰×۸۴۴ / ۷۶۸×۱۰۲۴ / ۱۴۴۰×۹۰۰ + ۱۹۲۰ دسکتاپِ بزرگ — ۱۹۲۰ از PR-1B §۱۰ آمده، نه از اندازه‌های PR-1B که تا ۱۴۴۰ بود)، شات‌های طلاییِ نهاییِ هر سه بخش، گزارشِ عملکرد و حافظه، تست‌های gesture/zoom، رفعِ بدهی‌های PR-6/7/8 (مثلِ آستانه‌های زمانی/حافظه که در PR-2B «نامشخص» ماندند — در این PR باید با خطِ مبنا تعیین شوند، نه اینکه باز هم «نامشخص» بمانند).
- وابستگی: PR-6/7/8 (هر سه بخش روی موتور). به هیچ مجوزِ تازه‌ای نیاز ندارد.
- ریسک: پایین–متوسط؛ ریسکِ اصلی، اینکه بهینه‌سازی (کش، preload، lazy-load) رفتارِ رندر را عوض کند — هر بهینه‌سازی باید با شاتِ طلاییِ همان بخش قفل شود.
- تست‌های لازم: §۸٫۳٫۱۰ (هر سه تست، با آستانه‌های تعیین‌شده)، §۸٫۳٫۱۱، §۸٫۳٫۱۲، §۸٫۳٫۱۳، §۸٫۳٫۱۴ (چرخهٔ کاملِ هر سه بخش)، SSIM نهاییِ صفحاتِ ۱، ۲، شروع/پایانِ سوره، صفحهٔ مشترک، ۵۷۴، ۵۲۰ (فقط در برابرِ مرجعِ همان چاپ).
- پذیرش: هر سه بخش در هر سه اندازه + ۱۹۲۰، با SSIM ≥ ۰٫۹۹ (یا «غیرقابل اندازه‌گیری» با ذکرِ کمبود)؛ عملکردِ موبایل برابر یا بهتر از خطِ مبنای legacy؛ هیچ رگرسیونی در legacy (flag `"legacy"` باید در همهٔ اندازه‌ها دقیقاً شاتِ PR-1B را بدهد).
- شرطِ توقف: اگر بهینه‌سازی‌ای SSIM را زیر ۰٫۹۹ برد، آن بهینه‌سازی حذف می‌شود (نه اینکه آستانه پایین بیاید)؛ اگر gesture/zoom در یک اندازه شکست، PR-9 متوقف می‌شود تا همان اندازه درست شود.
- rollback: flagهای هر سه بخش به `"legacy"`؛ PR-9 هیچ رفتارِ محصولیِ تازه‌ای ندارد که rollbackش کد بخواهد (فقط تست و بهینه‌سازی است — بهینه‌سازی‌های مرج‌شده با برگرداندنِ همان PR برمی‌گردند).

---

## ۱۰. فهرست ریسک و تصمیم‌های حل‌نشده

### ۱۰٫۱ ریسک‌ها (به ترتیبِ شدت)

1. **ریسکِ مجوز — بالاترین.** هیچ‌یک از چهار چاپ، مجوزِ کاملِ قابل‌خواندن ندارد: چیدمانِ QUL «تأییدنشده» (Issue #596 فقط سؤال را نشان می‌دهد)؛ فونت‌های QCF «تأییدنشده» (شاملِ تبدیلِ TTF→WOFF2)؛ اسکریپتِ گلیف V2/V4 «تأییدنشده»؛ اسکن‌های هندوپاک NC/ND یا بدون لایسنس. تنها نقطهٔ روشن، `quran-svg-elements` (MIT + CC BY 4.0 با بخشودگیِ انتسابِ داخلِ محصول) است — و آن هم فقط در سطحِ مخزن، نه باندلِ دانلودی. **پیامد:** PR-3/4/5 هر سه پشتِ یک امضای کتبی قفل‌اند؛ بدونِ آن، موتور فقط «بازسازی با فونتِ DK» (OFL) را می‌تواند نشان دهد، نه «صفحهٔ واقعیِ چاپی» را.
2. **ریسکِ منبعِ ۱۴۰۵ — بالاترین.** چاپِ هدفِ حفظ (۱۴۰۵) امروز هیچ منبعی ندارد: نه چیدمان، نه فونت، نه اسکنِ دارای مجوز، نه هندسه. نزدیک‌ترین کاندید (QUL منبعِ ۱۵) نیازمندِ حساب است و لایسنس ندارد. **پیامد:** PR-5 قابلِ شروع نیست؛ PR-7 یا روی V2 می‌ماند (با تصمیمِ مالک) یا منتظر می‌ماند.
3. **ریسکِ هندسهٔ کلمه — بالا.** هیچ دیتاستِ جعبهٔ کلمه‌ای برای ۱۴۰۵/۱۴۲۱/هندوپاک وجود ندارد؛ تنها منبعِ جعبه (elements) فقط V4 است و در ریپو vendor نشده. ساختِ دیتاست برای ۶۰۴ صفحه (OCR + QA یا اندازه‌گیریِ DOM) خودش یک پروژه است و روشش هنوز روی نمونه سنجیده نشده. **پیامد:** بدونِ هندسه، `playWord` واقعی و hit-test واقعی ممکن نیست — موتور فقط «چیدمان + گلیف» دارد، نه «صفحهٔ تعاملی».
4. **ریسکِ برچسبِ گمراه‌کننده — بالا.** برچسبِ UI «Madinah Mushaf 1405» امروز روی رندرِ V2 ‏۱۴۲۱ نشسته است؛ و شاتِ طلاییِ PR-1 در واقع fallback متنیِ V2 بود، نه SVG راه‌دور. **پیامد:** هر «صفحهٔ واقعی» که موتور نشان می‌دهد، باید با نوعِ صریحِ رندر (`PageRenderKind` در §۴٫۹ — فقط `facsimile` «صفحهٔ واقعیِ چاپی» است) و برچسبِ «بازسازی‌شده» صادقانه علامت بخورد؛ وگرنه موتور همان خطا را تکرار می‌کند — فقط با ظاهرِ بهتر.
5. **ریسکِ رگرسیونِ legacy — متوسط–بالا.** `QuranReader.tsx` ‏۴٬۴۵۳ خط است و خواندنِ کاملِ آن در PR-1 انجام نشد؛ شاخهٔ موتور باید دقیقاً در ۴ نقطهٔ صدا زدنِ `QuranMushafPage` باشد. حفظ حساس‌ترین بخش است (چشم/ASR/SRS/داشبوردِ طرحِ ۴) و تغییرِ `useQuranListen` حفظ را هم تکان می‌دهد. **پیامد:** هر PR اتصال (۶/۷/۸) باید با شاتِ طلاییِ legacy در هر سه اندازه قفل شود؛ رگرسیونِ legacy = توقفِ PR.
6. **ریسکِ هارنسِ تست — متوسط.** هیچ Playwright/jsdom در ریپو نیست؛ `axe-core` استفاده‌نشده است؛ CI وب هیچ تستِ وبی اجرا نمی‌کند. **پیامد:** تست‌های E2E (hit-test، بسملهٔ پیکسلی، axe، عملکردِ موبایل) تا وقتی هارنسِ PR-2B نیاید، قابلِ اجرا نیستند؛ و اگر هارنس در CI پایدار نشد، آن تست‌ها فقط محلی می‌مانند.
7. **ریسکِ بسمله — متوسط (باگِ واقعیِ امروز).** فونتِ `QCF_BSML` رمزگذاری‌شده است؛ بررسیِ فقط‌خواندنیِ §۱۱ با fontTools علتِ زنده را دقیق کرد: همهٔ ۳۵ کاراکترِ غیرفاصلهٔ رشتهٔ بسمله به گلیف‌هایی نگاشت می‌شوند که outline آن‌ها **عیناً outline توخالیِ `.notdef`** است (۸ نقطه، bbox `(142, 226, 842, 1588)`، advance ‏۹۹۲)؛ `U+0670` در cmap نیست و تلهٔ نهفته است (رشتهٔ کاملِ تنزیل یک جعبهٔ دیگر می‌دهد)؛ معیارِ درست، هویت با `.notdef` است، نه شمارِ نقطه. توفو در کودکان (و در عمومی، همان الگو) واقعی است و در بیلدِ production هم هست؛ رندرِ واقعیِ مرورگر هنوز مشاهده نشده است. **پیامد:** PR-8 بدونِ حلِ بسمله مرج نمی‌شود؛ و تستِ ۸٫۱-B (پذیرشیِ PR-8) باید روی هویتِ outline با `.notdef` assert کند، نه روی `document.fonts.check` (که `true` دروغین می‌دهد) و نه روی شمارِ نقطه.
8. **ریسکِ تایمینگ — متوسط.** بک‌اند ۱۲ قاری را می‌پذیرد ولی سگمنتِ واقعی فقط برای زیرمجموعه‌ای از آن‌هاست؛ تایمینگِ تولیدشده فقط `ar.husary` و فقط سوره‌های ۱ و ۶۷ کامل است؛ قاریِ مجود/معلم در بعضی سوره‌ها سگمنتِ ناقص دارد؛ شناسهٔ داخلیِ قاری با شناسهٔ edition در AlQuran Cloud فرق می‌کند (جدولِ نگاشتِ §۴٫۶) و داک‌استرینگِ روتر کهنه است. **پیامد:** `playWord` واقعی فقط جایی کار می‌کند که سگمنتِ واقعی باشد؛ جای دیگر باید خطایِ صریح با دلیل باشد، نه سقوطِ خاموش به `playFrom(ayah)`؛ حالتِ تقریبی فقط با تصویبِ مالک (D16).
9. **ریسکِ fallbackِ خاموش — متوسط.** عمومی امروز در موبایل هنوز رندرِ واقعی ندارد (خطای PNA) و SVG راه‌دور اثبات‌نشده است؛ و چشم (hide/reveal) روی مسیرِ پیش‌فرضِ SVG عمومی هیچ اثری ندارد. **پیامد:** PR-2B باید منبعِ حقیقیِ هر صفحه را با سه assert قابلِ اثبات کند؛ وگرنه موتور روی یک fallbackِ خاموش سوار می‌شود.
10. **ریسکِ کش/آفلاین — پایین–متوسط.** QF Content Sync هفت‌روزهٔ زنده الزامی است و بستهٔ آفلاینِ یک‌باره مجاز نیست؛ کشِ تنظیمات ۶۰ ثانیه + `revalidate: 120` یعنی flag «آنی» نیست. **پیامد:** تستِ ۱۳٫۲ نباید بستهٔ آفلاینِ غیرمجاز را قفل کند؛ و تأخیرِ flag باید به مالک گفته شود، نه اینکه «آنی» وعده داده شود.
11. **ریسکِ صفحه‌بندیِ هندوپاک — پایین.** شمارهٔ صفحهٔ هندوپاک با مدنی یکی نیست (آفست +۱ اثبات‌شده در ص ۵۲۰/۵۲۱) و `juz`/`hizb` در هر ۶۱۰ صفحه null است. **پیامد:** هرگز شمارهٔ مدنی روی هندوپاک نگذارید؛ و نگاشتِ جزء/حزب هندوپاک باید از منبعِ مستقل ساخته شود.

### ۱۰٫۲ تصمیم‌های حل‌نشده (صاحب: مالکِ پروژه، مگر اینکه گفته شده)

| # | تصمیم | گزینه‌ها | مهلت |
|---|---|---|---|
| D1 | کلیدِ اصلیِ flag لازم است یا فقط سه override بخشی؟ | ۴ کلید (توصیه) / ۳ کلید | پیش از PR-2B |
| D2 | رفتارِ لایهٔ API در برابرِ مقدارِ نامعتبرِ flag در `PUT` چیست؟ (سیاستِ داخلیِ انتخابِ رندرر ثابت است: نامعتبر → `legacy` + ثبتِ دلیل در `SourceDiagnostics`؛ رجوع به §۷٫۷) | ۴۰۰ (توصیه) | پیش از PR-2B |
| D3 | آستانهٔ هم‌پوشانیِ جعبه‌ها (تستِ ۳٫۲) | صفر (پیشنهادِ تأییدنشده — بدونِ بررسیِ اعراب/علائم تصویب نمی‌شود) / مقدارِ دیگر | PR-2B |
| D4 | تحملِ توقفِ پخشِ کلمه (تستِ ۶٫۲) | ۱۵۰ms (پیشنهادِ تأییدنشده — بدونِ مدرکِ عملی تصویب نمی‌شود) | PR-2B |
| D5 | آستانهٔ `moderate` در axe (تستِ ۱۲٫۱) | تعیین در PR-2B | PR-2B |
| D6 | آستانه‌های زمانی/حافظهٔ موبایل (تستِ ۱۰٫۱/۱۰٫۲) | با خطِ مبنای legacy در PR-2B | PR-2B |
| D7 | حفظ روی V2 بماند یا منتظرِ ۱۴۰۵؟ (PR-7) | ماندن روی V2 / انتظار برای PR-5 | پیش از PR-7 |
| D8 | عمومی با کدام چاپ شروع شود؟ (PR-6) | ۱۴۲۱ (پیشنهادِ PR-1B) / ۱۴۴۱ اگر ۱۴۲۱ مجوز نداشت | زمانِ PR-6 |
| D9 | دادهٔ باندلِ elements vendor شود یا CDN نسخه‌دار؟ | تصمیم با PR-2B | PR-3 |
| D10 | `LICENSE` داخلِ باندلِ elements خوانده شود یا ایمیل به `legal@quran.ws`؟ | هر دو مسیر باز است | پیش از PR-3 |
| D11 | درخواست‌های لایسنس (۶ پیش‌نویس) ارسال شوند؟ | ارسال فقط با تأییدِ صریحِ مالک (نام/ایمیلِ فرستنده فقط مالک می‌تواند پر کند) | پیش از PR-3/4/5 |
| D12 | آستانهٔ جابه‌جاییِ خطوط در SSIM (≤ ۲px در عرضِ ۱۲۰۰px) | پیشنهادِ PR-1B، تأییدنشده | PR-2B |
| D13 | محلِ واقعیِ هارنسِ Playwright که کامنت‌های تست‌ها به آن ارجاع می‌دهند | در بازبینیِ ۲۰۲۶-۱۱-۲۸ راستی‌آزمایی شد: `@playwright/test` فقط peerDependency اختیاریِ Next در `apps/web/package-lock.json:2359-2369` است و نصب نشده؛ هیچ کانفیگی نیست — هارنس در PR-2B ساخته می‌شود | PR-2B |
| D14 | اختلافِ یک‌واحدیِ شمارشِ کلماتِ معنایی (۷۷٬۴۳۲ در برابر ۷۷٬۴۳۳) — کدام درست است؟ | بررسیِ ریشه‌ای در PR-2B (هر دو عدد با مدرکِ جدا ثبت شده‌اند؛ تا آن روز «نامشخص») | PR-2B |
| D15 | مسیرِ حلِ بسملهٔ QCF_BSML (فونتِ رمزگذاری‌شده) | رشتهٔ کدگذاری‌شده (ASCII) / فونتِ متنیِ جایگزین / SVG (مثلِ حفظ) / فونتِ دیگر — تصمیم با مالک | پیش از PR-8 |
| D16 | حالتِ تقریبیِ پخشِ کلمه عرضه شود؟ | نه (پیش‌فرضِ محافظه‌کارانه: بدونِ تایمینگِ واقعی، پخشِ دقیقِ کلمه نیست) / بله، به‌عنوان انتخابِ مستقل و آگاهانه با نشانِ «تقریبی» | پیش از PR-8 |

### ۱۰٫۳ مواردِ «نامشخص» (که نباید حدس زده شوند)

1. **هارنسِ Playwright** که کامنت‌های تست‌های موجود به آن ارجاع می‌دهند، در این ورک‌تری نیست — نه کانفیگ، نه وابستگی، نه اسکریپت. محلِ واقعیِ آن **نامشخص** است (شاید بیرونِ ریپو باشد). PR-2B باید آن را پیدا یا بسازد.
2. **آستانهٔ جابه‌جاییِ خطوط** در SSIM (پیشنهادِ ≤ ۲px در عرضِ ۱۲۰۰px) **تأیید نشده** است — پیشنهادِ PR-1B است، نه معیارِ قطعی.
3. **آستانه‌های زمانی/حافظهٔ موبایل** (§۸٫۳٫۱۰) — بدونِ اندازه‌گیریِ خطِ مبنای legacy نمی‌توان عدد گذاشت؛ در PR-2B تعیین می‌شوند.
4. **نمایشِ بسملهٔ سوره‌های ۱۱۳–۱۱۴ در `QuranReader`** — در این مرحله با دادهٔ تازه‌ای بررسی نشد و به‌عنوان «تأییدنشده» باقی می‌ماند. (تذکرِ راستی‌آزمایی: در نسخهٔ پیشینِ این گزارش، این مورد به اشتباه به فایلی ارجاع داده شده بود که در ریپو وجود ندارد — ارجاعِ نادرست حذف و مورد به «نامشخص» برگردانده شد.)
5. **تعدادِ دقیقِ سوره‌های تحت پوششِ تایمینگِ `generated` برای `ar.husary`** — مانیفست فقط سوره‌های ۱ و ۶۷ را کامل و ۲ را ناقص (۱۵۰/۲۸۶) نشان می‌دهد؛ وضعیتِ بقیهٔ سوره‌ها در این مرحله خوانده نشد.
6. **وضعیتِ لایسنسِ اسکن‌های `refs/old-574.png` و `refs/new-574.png`** — فقط برای ممیزیِ داخلی استفاده شده‌اند؛ مجوزِ اسکن‌های archive.org هنوز بررسی نشده است.
7. **اختلافِ یک‌واحدیِ شمارشِ کلماتِ معنایی (۷۷٬۴۳۲ در برابر ۷۷٬۴۳۳)** — علت حل‌نشده است؛ هر دو عدد با مدرکِ جدا ثبت شده‌اند و ۸۳٬۶۶۸ با هیچ‌یک قاطی نمی‌شود (D14).
8. **رندرِ واقعیِ مرورگر برای بسملهٔ QCF_BSML و محتوای زنجیرهٔ `morx` فونت** — در این بازبینی مشاهده/بررسی نشد و «تأییدنشده» می‌ماند (رجوع به §۱۱).
9. **وضعیتِ واقعیِ مجازبودنِ `derived-vector` برای V4 ‏۱۴۴۱** — تا بسته‌شدنِ سؤالِ `LICENSE` داخلِ باندلِ `quran-svg-elements` ‏(D10) «مسدود» است؛ نمونهٔ §۴٫۱۴ مسیرِ واقعیِ امروز را نشان می‌دهد — شکستِ `derived-vector` و سقوط به `text-flow` با `renderedIdentity: null` و Diagnostic کامل (بندهای ۱ تا ۹)؛ مسیرِ موفقیت فقط در «سناریوی فرضی پس از تأیید آینده» (بندِ ۱۰) جدا آمده است و به وضعیتِ امروزِ V4 نسبت داده نمی‌شود.

---

## ۱۱. فهرستِ دقیقِ اقداماتی که در PR-2A باید انجام شود (بازبینی‌شده)

**تعریفِ نهاییِ PR-2A:** فقط بازبینی و طراحی؛ **تنها خروجی همین فایلِ واحد** (`PR-2A-EXECUTIVE-DESIGN.md`) است. تناقضِ نسخهٔ پیشین (ایجادِ تست، ایجادِ فایلِ قراردادِ جدا، push شاخهٔ پشتیبان — در حالی که PR-2A فقط ممیزی و طراحی بود) در این نسخه کاملاً رفع شده است.

### ۱۱٫۱ اقداماتی که در PR-2A انجام شد (این بازبینی)

1. **این سندِ اصلاح‌شده** — قراردادِ ۱۲ مدلِ §۴ با interfaceهای TypeScript، ناورداها و نمونه‌های داده، با ارجاعِ هر مسیرِ فایل به کدِ واقعی (هر مسیرِ ادعاشده دوباره راستی‌آزمایی شد؛ مسیرِ فرضی ممنوع است).
2. **بازراستی‌آزماییِ وضعیت** (§۱): HEAD، شاخه، `git status` و `git diff` در ۲۰۲۶-۱۱-۲۸ دوباره چک شد؛ سرِ راه‌دورِ main با `git ls-remote origin HEAD` تأیید شد.
3. **بررسیِ فقط‌خواندنیِ فونتِ QCF_BSML** (§۱۱٫۲) با fontTools — بدونِ تغییرِ هیچ فایلی، بدونِ تستِ تازه.
4. **بازنویسیِ کاملِ نمونهٔ زنجیرهٔ §۴٫۱۴ با فیلدهای واقعیِ interfaceها + جدولِ انطباقِ داخلی** — همهٔ نمونه‌های TypeScript سند با interfaceهای §۴ هم‌خوان شدند و مقادیرِ illustrative صریحاً برچسب خوردند؛ وضعیتِ واقعیِ V4 (مسدودبودنِ `derived-vector` تا بسته‌شدنِ سؤالِ باندل) جدا ثبت شد.
5. **دورِ سومِ اصلاح (PR-2A-REVISION-3، ‏۲۰۲۶-۱۱-۲۸):** تکمیلِ Fail-Closed در مدلِ مجوز (§۴٫۲ — اعتبارسنجیِ `reviewStatus`، ناوردای SHA-256، جداییِ مجوزِ حقوقی از Bundle/Cache/Remote، شرطِ دقیقِ `conditional`، رکوردِ سطحِ باندل با `bundleId`/`resourceKey`، `REQUIRED_ASSETS` فقط دارایی‌های واقعاً مصرف‌شده)؛ بازنویسیِ نمونهٔ §۴٫۱۴ به مسیرِ واقعیِ شکست (مسدودبودنِ `derived-vector`، سقوط به `text-flow` با `renderedIdentity: null` و Diagnostic کامل) + «سناریوی فرضی پس از تأیید آینده» جدا؛ نگاشتِ چندبه‌چندِ `EditionWordMapping` با `sourceTokens[]`؛ تکمیلِ `isAllowed` به هر ۱۲ شرط + `toIdentity: null` برای Text Flow عمومی؛ قراردادِ یکپارچهٔ خروجیِ رندرر (`RenderOutput = ProviderResult<RenderedPage>`) + یکپارچه‌سازیِ شناسه‌ها (`assetId` پایدارِ Manifest در برابرِ `resourceKey` فایلِ صفحه)؛ مرزِ همگام/ناهمگامِ `WordAudioController` با `loadWordAudioContext` + مدرکِ مجوزِ صوت به‌جای Boolean؛ جداییِ viewBox از CSS px در `WordGeometry`؛ `positionInLine` برای همهٔ آیتم‌های خط؛ به‌روزرسانیِ جدولِ انطباقِ §۴٫۱۴ و تست‌های ۲٫۳/۳٫۱/۷٫۱؛ اصلاحِ «نامشخص»‌های §۴ و §۱۰٫۳ (وضعیتِ باندل `unverified` است، نه `conditional`).

### ۱۱٫۲ بررسیِ فقط‌خواندنیِ فونتِ QCF_BSML و تناقضِ بسمله (یافتهٔ این بازبینی)

**مسئله:** گزارشِ پیشین توفو را به «outline گلیف‌ها عیناً `.notdef` است» نسبت داده بود؛ ولی README فونت در ریپو اطلاعاتِ دیگری دربارهٔ ۵۷۴ گلیف، cmap یونیکد و مشکلِ U+0670 می‌دهد. این دو ادعا ممکن بود دو مسئلهٔ متفاوت باشند؛ پس بدونِ بررسیِ فایلِ واقعی، یکی جای دیگری گذاشته نشد.

**هویتِ فایل (فقط‌خواندنی، بدونِ تغییرِ هیچ فایلی):**

| مورد | مقدارِ اندازه‌گیری‌شده |
|---|---|
| فایلِ فونت | `apps/web/public/fonts/qcf-bsml/QCF_BSML.ttf` (در HEAD ‏tracked است) |
| اندازه | ۳۰۳٬۶۴۴ بایت |
| SHA-256 (اندازه‌گیری‌شده) | `6a6f234ee351be146e46e897f4cd47610df0b078a82888e5ca15f313f813698c` |
| SHA-256 در `README.md:9,23` و `THIRD_PARTY_NOTICES.md:415` | **یکسان — MATCH** |
| README فونت | `apps/web/public/fonts/qcf-bsml/README.md` (نسخهٔ ۵٫۱۰، دانلود ۲۰۲۶-۱۱-۱۲، منشأ `quran/quran.com-images` ‏`res/fonts/QCF_BSML.TTF`) |
| ابزار | `python3` + `fontTools 4.46.0`؛ cross-check با `fc-scan` (family/fullname/postscriptname همه `QCF_BSML`) |
| نامِ داخلی / نسخه | `QCF_BSML`، نسخهٔ ۵٫۱۰، © King Fahad Complex، ‏`unitsPerEm` ‏۲۰۴۸ |
| شمارِ گلیف | **۵۷۴** (با «۵۷۴ گلیف» در README می‌خواند) |
| جدول‌ها | `cmap, glyf, hmtx, hhea, head, maxp, name, post, OS/2, cvt, fpgm, prep, loca, just, feat, prop, morx` — **بدونِ `GSUB`، بدونِ `GPOS`**؛ ‏`morx` هست (۱ زنجیره، نسخهٔ ۲، فقط AAT؛ محتوای زنجیره بررسی نشد) |

**رشتهٔ بسملهٔ اپ و مسیرِ رندر:** ثابتِ `BASMALA_QCF_TEXT` در `apps/web/lib/quran-basmala.ts:24` — ۳۸ کاراکتر، ۱۶ کدپوینتِ یکتا (استخراجِ برنامه‌ای از فایل، نه رونویسی): `U+0628 U+0650 U+0633 U+0652 U+0645 U+0650 U+0020 U+0671 U+0644 U+0644 U+0651 U+064E U+0647 U+0650 U+0020 U+0671 U+0644 U+0631 U+0651 U+064E U+062D U+0652 U+0645 U+064E U+0640 U+0646 U+0650 U+0020 U+0671 U+0644 U+0631 U+0651 U+064E U+062D U+0650 U+064A U+0645 U+0650`. مسیرِ رندر (همه با همین ثابت): `apps/web/components/QuranMushafV2Page.tsx:407-422`، ‏`apps/web/components/QuranMushafPage.tsx:578-589` (خطوطِ دقیق) و `:624-634` (گروه‌ها)، `<p className="mushaf-bismillah">`. فونت در `apps/web/app/[locale]/globals.css:92-95` وصل شده (`@font-face "QCF BSML"`، ‏`font-display: swap`) و در `:1131-1133` / `:1189` اولِ پشته است (fallback: ‏KFGQPC Hafs / Noto Naskh / Amiri). حفظ از SVG استفاده می‌کند (`QuranHifzStudy.tsx:3832`، ‏`/quran/surah-headers/basmalah.svg`)، نه این فونت. مقایسه با تنزیل: متنِ ۱:۱ تنزیل در `apps/web/lib/quran-mushaf-lines.json` هم `U+0640` (تطویل) و هم `U+0670` (الفِ خنجری) دارد؛ رشتهٔ ارسالی دقیقاً تنزیل منهای `U+0670` است (و منهای نشانِ پایانِ آیه).

**یافته‌های cmap:**

| بررسی | نتیجه |
|---|---|
| بهترین cmap (پلتفرم ۳، کدگذاری ۱) | ۶۸۶ ورودی |
| `U+0670` در cmap | **در هیچ زیرجدولی نیست** (ادعای README تأیید شد) |
| کدپوینتِ نگاشت‌نشده در رشتهٔ ارسالی | **۰** (همهٔ ۱۶ کدپوینتِ یکتا نگاشت دارند) |
| کدپوینتِ نگاشت‌نشده در رشتهٔ کاملِ تنزیل (ارسالی + `U+0670`) | **دقیقاً ۱: `U+0670`** |
| کدپوینت‌های بهترین cmap که به گلیفِ جعبه نگاشت می‌شوند | ۲۷۲ (شاملِ همهٔ عربیِ `U+0621–U+0655` و `U+0660–U+06F9` و ۱۵۵ تا از ۳۸۶ کدپوینتِ فرم‌های نمایشی `U+FB50–U+FEFC`) |
| کدپوینت‌های بهترین cmap با advance ‏> ۱۰۰۰ | **۳۹۰** |
| گلیف‌های دست‌نیافتنی از راهِ بهترین cmap | ۱۲۵ (۱۱۷ جعبه، ۸ خالی، ۰ غنی) — از جمله `space` که در هیچ زیرجدولی نیست |

**`.notdef` و جدولِ هر کدپوینت:** گلیفِ `.notdef` (GID ‏۰): ۲ کانتور، **۸ نقطه**، مختصات `((142,226),(142,1588),(842,1588),(842,226),(284,368),(700,368),(700,1447),(284,1447))`، ‏bbox ‏`(142, 226, 842, 1588)`، ‏advance ‏**۹۹۲** — مستطیلِ بیرونی + مستطیلِ درونی = جعبهٔ توخالی. **گلیف‌هایی که امضای کاملِ outline آن‌ها با `.notdef` یکسان است (کانتورها + endPts + مختصات + bbox + advance): ۳۴۳** — شاملِ `.notdef`، ‏`.null`، ‏`nonmarkingreturn`، ‏`space` (فقط نام) و ۲۴۱ گلیفِ باعنوانِ عربی. advance ‏۹۹۲ دقیقاً همان ۳۴۳ گلیف را دارد. **گلیف‌های واقعاً خالی (۰ کانتور) مجموعهٔ جدایی‌اند: ۲۲** (`glyph00343`، ‏`P`، ‏`glyph00522`–`glyph00541`)؛ هیچ گلیفِ مرکبی نیست. نتیجه برای رشتهٔ بسمله: **۳۸ کاراکتر = ۳۵ کاراکترِ غیرفاصله، همه با جعبهٔ `.notdef` + ۳ فاصله که خالیِ واقعی‌اند** (گلیفِ `glyph00343`، ‏۰ کانتور، ‏advance ‏۸۱ — خالیِ مشروع). این، ~۳۵ جعبه را پیش‌بینی می‌کند و با شمارشِ «~۳۳ جعبه در برابرِ ۳۵ کاراکترِ غیرفاصله» در اسکرین‌شاتِ PR-1B می‌خواند. بررسیِ ASCII (بهترین cmap — همان که مرورگرها استفاده می‌کنند): ‏`!` → ‏`A` (‏۲۶۱ نقطه، ‏advance ‏۷۲۰۳)، ‏`"` → ‏`B` (‏۷۳۰ نقطه، ‏advance ‏۷۸۷۷)، ‏`#` → ‏`C` (‏۳۸۳ نقطه، ‏advance ‏۲۷۷۷)، ‏`$` → ‏`D` (‏۳۲۴ نقطه، ‏advance ‏۷۲۰۳) — یعنی خوشنویسیِ واقعی پشتِ کدپوینت‌های ASCII/Latin-1/فرم‌های نمایشی است، در حالی که کدپوینت‌های عربی جعبه‌اند.

**سه حالتِ خرابی، جدا از هم:**

- **(الف) کدپوینتِ نگاشت‌نشده** (بدونِ ورودیِ cmap → رندرر `.notdef` را جایگزین می‌کند): فقط برای `U+0670` (و کدپوینت‌های بیرونِ cmap ‏۶۸۶ ورودی) صدق می‌کند. رشتهٔ ارسالی **صفر** کدپوینتِ نگاشت‌نشده دارد، پس حالتِ (الف) **نمی‌تواند** علتِ توفوی رشتهٔ ارسالی باشد. تلهٔ واقعی ولی نهفته است: رندرِ رشتهٔ کاملِ تنزیل دقیقاً یک جعبهٔ دیگر می‌دهد، فقط از `U+0670`.
- **(ب) گلیفِ موجود با outline عیناً `.notdef`** (نگاشت‌شده، ولی outline گلیف همان جعبهٔ توخالی است): **این حالتِ زنده است — تأیید شد.** هر ۳۵ کاراکترِ غیرفاصلهٔ رشتهٔ ارسالی به گلیف‌هایی نگاشت می‌شوند که امضای کاملِ outline آن‌ها (۸ نقطه، مختصاتِ یکسان، bbox یکسان، advance ‏۹۹۲) برابرِ `.notdef` است. این outlineها «خالی» (۰ نقطه) یا خراب نیستند — کپی‌های عمدیِ placeholder از `.notdef`‌اند. مرورگر دقیقاً همان چیزی را رندر می‌کند که فونت می‌گوید، و چون هر کدپوینت نگاشت دارد، فونت‌های fallback در CSS هرگز وارد نمی‌شوند.
- **(ج) مشکلِ shaping** (انتخاب/جایگزینیِ نادرستِ گلیف در زمانِ shaping): **هیچ مدرکی نیست؛ و برای توضیحِ چیزی لازم نیست.** در فونت هیچ `GSUB`/`GPOS`ای نیست که خراب شود، و حتی فرم‌های نمایشیِ عربی (`U+FB50–U+FEFC`) در ۱۵۵ مورد از ۳۸۶ مورد به جعبه نگاشت می‌شوند، پس هیچ جایگزینیِ shapingای در این فونت نمی‌تواند از ورودیِ عربی، حرفِ واقعی بسازد. اثرِ هنری فقط از راهِ ورودیِ کدگذاری‌شدهٔ ASCII/Latin-1 که فونت برای آن طراحی شده، قابلِ دسترسی است.

**نتیجه:**

- **تأییدشده با مدرکِ واقعی:** (۱) هویتِ فونت: فایلِ روی دیسک بایت‌به‌بایت با رکوردِ README/‏THIRD_PARTY_NOTICES یکی است (SHA-256 یکسان، ۳۰۳٬۶۴۴ بایت، ۵۷۴ گلیف، نسخهٔ ۵٫۱۰، ‏`QCF_BSML`). (۲) ادعای «۳۴۳ گلیف» در PR-1B، دقیقاً: ۳۴۳ گلیف امضای کاملِ outline ‏`.notdef` را دارند (۸ نقطه، ‏bbox ‏`(142,226,842,1588)`، ‏advance ‏۹۹۲). (۳) ادعای «۳۹۰ کدپوینت با advance ‏> ۱۰۰۰»، دقیقاً؛ و `!`→`A`، ‏`"`→`B`، ‏`#`→`C`، ‏`$`→`D` با cmap ‏(۳،۱) که مرورگرها استفاده می‌کنند. (۴) ادعاهای واقعیِ README: ۵۷۴ گلیف؛ `U+0670` در cmap نیست (همهٔ زیرجدول‌ها)؛ رشتهٔ ارسالی ۰ کدپوینتِ نگاشت‌نشده دارد؛ رشتهٔ کاملِ تنزیل دقیقاً ۱ کدپوینتِ نگاشت‌نشده دارد (`U+0670`). (۵) رشتهٔ ارسالی دقیقاً تنزیلِ ۱:۱ منهای `U+0670` است؛ همهٔ ۳۵ کاراکترِ غیرفاصله به جعبه‌های عیناً `.notdef` نگاشت می‌شوند؛ ۳ فاصله به گلیفِ واقعاً خالی می‌رسند (advance ‏۸۱). (۶) در فونت هیچ `GSUB`/`GPOS`ای نیست؛ مسیرِ رندر، همان ثابتِ تکی در `quran-basmala.ts:24` است که هر دو کامپوننتِ مصحف استفاده می‌کنند. (۷) دو مسئله **متفاوت و هر دو واقعی‌اند، نه متناقض**: ‏README فقط عضویتِ cmap را چک کرده بود (درست: ۰ موردِ گمشده)، PR-1B ‏outlineها را چک کرده بود (درست: گلیف‌های نگاشت‌شده جعبه‌اند). این‌ها دو حالتِ خرابیِ متفاوت — (الف) و (ب) — هستند که در یک فایل هم‌زیست‌اند.
- **ردشده:** (۱) «توفوی بسمله به‌خاطرِ کدپوینت‌های نگاشت‌نشده است» — برای رشتهٔ ارسالی رد شد (۰ موردِ نگاشت‌نشده). (۲) «گلیف‌های بسمله outline خالی/نامعتبر (۰ نقطه) دارند» — رد شد: ۳۵ گلیف outline جعبهٔ توخالیِ ۸ نقطه‌ای دارند، نه خالی؛ ۲۲ گلیفِ واقعاً خالی در فونت هست، ولی هیچ‌یک در رشتهٔ بسمله نیست، به‌جز فاصله که مشروعاً خالی است. (۳) استنتاجِ ضمنیِ README که «cmap کاملِ یونیکد + ۰ گلیفِ گمشده ⇒ رندر درست است» — به‌عنوانِ استنتاج رد شد؛ حضور در cmap به معنای outline قابلِ رندر نیست. (۴) ‏shaping به‌عنوانِ علت — رد شد: هیچ جدولِ shapingای نیست که خراب شود و نگاشت به‌تنهایی توفو را کامل توضیح می‌دهد. (۵) «دست‌کم ۲۰ نقطه در هر گلیف» به‌عنوانِ معیارِ درستی — رد شد (طبقِ بریف)؛ هویت با `.notdef` معیارِ درست است، چون جعبهٔ فرضیِ ۲۵ نقطه‌ای هم توفو است.
- **تأییدنشده — نیازمندِ تستِ آینده (بدونِ مرورگرِ زنده / بدونِ HarfBuzz در این محیط):** (۱) رندرِ واقعیِ مرورگر: پیش‌بینیِ ۳۵ جعبه + ۳ فاصلهٔ خالی در `.mushaf-bismillah`؛ ادعای `!"#$` → خوشنویسیِ کاملِ بسمله؛ ‏`document.fonts.check` که `true` می‌دهد در حالی که توفو دیده می‌شود؛ رفتارِ fallback وقتی فونت لود نشود. (حقائقِ سطحِ فونت همهٔ این‌ها را پیش‌بینی می‌کنند، ولی هیچ پیکسلی در این‌جا مشاهده نشد.) (۲) ‏shaping با HarfBuzz روی رشتهٔ ارسالی: ‏`uharfbuzz`/`harfbuzz` در این محیط نصب نیست، پس «HarfBuzz-verified: ‏۰ missing glyphs» در README فقط با lookup مستقیمِ cmap بازراستی‌آزمایی شد (برای شمارشِ گلیفِ گمشده معادل است، نه اجرای HarfBuzz). (۳) محتوای زنجیرهٔ `morx` (۱ زنجیره، نسخهٔ ۲): اینکه آیا برای ورودیِ عربی در پلتفرم‌های Apple چیزی را جایگزین می‌کند — بررسی نشد. (۴) بررسیِ HTTP سرو در PR-1B (‏`curl …/fonts/qcf-bsml/QCF_BSML.ttf` → ‏۲۰۰، ۳۰۳٬۶۴۴ بایت) در این‌جا دوباره اجرا نشد (در این محیط سرورِ dev نیست)؛ فقط فایلِ روی دیسک راستی‌آزمایی شد.
### ۱۱٫۳ مواردی که به مرحلهٔ آینده منتقل شدند (با وابستگی)

| مورد | به کجا منتقل شد | وابستگی / شرط |
|---|---|---|
| تست‌های ۶٫۱ و ۸٫۱ (فقط طراحی در §۸) | PR-2B (نسخهٔ تشخیصی: ۶٫۱-A، ‏۶٫۴-A، ‏۸٫۱-A) + PR-8 (نسخهٔ پذیرشی: ۶٫۱-B، ‏۶٫۴-B، ‏۸٫۱-B) | تصویبِ رسمیِ طراحیِ PR-2A توسط مالک؛ نسخهٔ تشخیصی وضعیتِ امروز را گزارش می‌دهد بدونِ قرمزکردنِ CI؛ نسخهٔ پذیرشی فقط در PR-8 سبز می‌شود |
| **تأییدِ رسمیِ مالک روی این گزارش (چک‌لیستِ §۱۲)** | **پیش از PR-2B — هنوز انجام نشده است** | تا تأیید نشود، هیچ PR کدی شروع نمی‌شود؛ هیچ گزینهٔ چک‌لیست تیک نخورده است |
| فایلِ قراردادِ جدای `docs/quran/unified-mushaf-contract.md` | تصمیمِ مرحلهٔ آینده | قرارداد در §۴ همین سند است؛ فایلِ جدا فقط اگر مالک آن را بخواهد ساخته می‌شود |
| Push شاخهٔ پشتیبان `backup/pre-unified-mushaf` + تگ `pre-unified-mushaf-v1` | پیش از اولین فعال‌سازیِ `unified` | شاخه و تگ در PR-1 به‌صورتِ محلی ساخته شدند و در این بازبینی دست‌نخورده‌اند؛ بدونِ push، مسیرِ سومِ rollback در عمل وجود ندارد |
| هارنسِ Playwright + گامِ `node --test` در CI وب | PR-2B | `@playwright/test` فقط peerDependency اختیاریِ Next در lockfile است و نصب نشده؛ هارنس باید ساخته شود |
| خطِ مبنای موبایلِ نمای صفحهٔ مصحفِ عمومی | PR-2B | شاتِ طلاییِ PR-1 در واقع fallback متنیِ V2 بود، نه SVG راه‌دور |
| آستانه‌های زمانی/حافظهٔ موبایل (تستِ ۱۰٫۱/۱۰٫۲) و آستانهٔ `moderate` در axe (D5) و آستانهٔ جابه‌جاییِ خطوط در SSIM (D12) | PR-2B، با خطِ مبنا و مدرکِ عملی | هیچ عددی بدونِ مدرک تصویب نمی‌شود |
| آستانهٔ هم‌پوشانیِ جعبه‌ها (D3) و تحملِ توقفِ پخشِ کلمه (D4) | PR-2B | پیشنهادهای تأییدنشده (صفر / ۱۵۰ms)؛ تصمیم فقط با مدرکِ عملی و بررسیِ اعراب/علائم |
| تصمیمِ مالک روی D1 و D2 (کلیدِ اصلیِ flag + رفتارِ لایهٔ API در برابرِ مقدارِ نامعتبر) | پیش از PR-2B | سیاستِ داخلیِ انتخابِ رندرر ثابت است (نامعتبر → `legacy` + ثبتِ دلیل)؛ D2 فقط دربارهٔ لایهٔ API است |
| اختلافِ یک‌واحدیِ شمارشِ کلماتِ معنایی (D14) و مسیرِ حلِ بسمله (D15) و حالتِ تقریبیِ پخشِ کلمه (D16) | PR-2B / پیش از PR-8 | رجوع به §۱۰٫۲ |

**در PR-2A انجام نمی‌شود:** هیچ کدِ محصولی، هیچ تستِ نوشته/اجراشده‌ای، هیچ فایلِ تازه‌ای، هیچ commit/push/merge، هیچ PR، هیچ فعال‌سازیِ flag، هیچ ورودِ دادهٔ تازه، هیچ ارسالِ درخواستِ لایسنس، هیچ حذف/جابه‌جاییِ رندرر.

---

## ۱۲. چک‌لیستِ تأییدِ مالکِ پروژه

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

---

*پایانِ گزارشِ PR-2A — نسخهٔ اصلاح‌شدهٔ سوم (PR-2A-REVISION-3) ‏۲۰۲۶-۱۱-۲۸ بر اساسِ بازبینیِ سومِ مالکِ پروژه. این گزارش فقط طراحی است؛ هیچ کدِ محصولی تغییر نکرده، هیچ تستی نوشته یا اجرا نشده، هیچ commit/push/mergeای انجام نشده، و هیچ فعالیتی برای همهٔ کاربران فعال نشده است. ادامهٔ کار (PR-2B و بعد) فقط پس از تأییدِ مالکِ پروژه روی چک‌لیستِ بالا.*


---

## ۱۳. ضمیمهٔ بستنِ PR-2A (۲۰۲۶-۱۲-۰۳)

### ۱۳٫۱ وضعیتِ بستن

بستنِ PR-2A در ۲۰۲۶-۱۲-۰۳ انجام شد. خروجی‌های بستن:

| خروجی | مسیر |
|---|---|
| قراردادِ معماریِ اجرایی (۱۲ مدل) | `docs/quran/unified-mushaf-contract.md` |
| سندِ طراحیِ اجرایی — نسخهٔ بستن (این فایل) | `docs/quran/PR-2A-EXECUTIVE-DESIGN.md` |
| تستِ تشخیصیِ پخشِ کلمه (۶٫۱-A) | `apps/web/lib/__tests__/mushaf-play-word.test.ts` |
| تستِ تشخیصیِ بسمله (۸٫۱-A) | `apps/web/lib/__tests__/mushaf-basmala.test.ts` |
| گزارشِ بستن | `docs/quran/PR-2A-CLOSEOUT.md` |

هیچ کدِ محصولی تغییر نکرده، هیچ commit/push/mergeای انجام نشده، هیچ فعالیتی برای همهٔ کاربران فعال نشده، و هیچ درخواستی ارسال نشده است.

### ۱۳٫۲ تصمیم‌های قفل‌شده در بستن

| قفل | تصمیم | وضعیتِ مالک |
|---|---|---|
| LOCK-1 | چهار flag: ‏`quran.mushaf_engine` + سه override بخشی (general/hifz/children)؛ ترتیبِ حل: override بخشی → سراسری → پیش‌فرضِ `legacy` | باز (D1: اگر مالک سه‌کلیدی را انتخاب کند، LOCK-1 به‌روزرسانی می‌شود) |
| LOCK-2 | مقدارِ نامعتبرِ flag: لایهٔ API **توصیه می‌شود** HTTP 400 بدهد؛ لایهٔ رندرر همیشه `legacy` + ثبتِ دلیل | باز (D2 — فقط توصیه است) |
| LOCK-3 | تلرانسِ هم‌پوشانیِ هندسهٔ کلمه: صفر | باز (D3) |
| LOCK-4 | تلرانسِ توقفِ پخشِ کلمه: ۱۵۰ میلی‌ثانیه | باز (D4) |
| LOCK-5 | حالتِ پیش‌فرضِ موتور: `legacy`؛ هیچ فعال‌سازیِ سراسری پیش از تأییدِ مالک نیست | قفل‌شده (سیاستِ همیشگی) |
| LOCK-6 | پیش‌نیازِ اولین فعال‌سازیِ `unified`: push شاخهٔ پشتیبان `backup/pre-unified-mushaf` + تگِ `pre-unified-mushaf-v1` (امروز فقط محلی‌اند) | قفل‌شده (پیش‌نیازِ فنی) |

### ۱۳٫۳ نتایجِ تست‌های تشخیصی

هر دو تستِ تشخیصی `describe.skip` هستند و سوئیت با آن‌ها سبز می‌ماند (رجوع به گزارشِ بستن، §۳):

- **۶٫۱-A ‏(playWord):** شکستِ موردانتظار — `playWord` در HEAD وجود ندارد (grep سراسری صفر نتیجه)؛ تپِ کلمه در کودکان امروز به `playFrom(ayah)` می‌رسد (`apps/web/components/QuranChildren.tsx:812-819` → `:645-654`)، یعنی پخشِ آیه از ابتدا، نه پخشِ کلمه. نسخهٔ پذیرشیِ ۶٫۱-B در PR-8 نوشته و فعال می‌شود.
- **۸٫۱-A ‏(Basmala):** شکستِ موردانتظار — پزشکیِ قانونیِ fontTools (§۱۱٫۲): هر ۳۵ کاراکترِ غیرفاصلهٔ بسمله به طرح‌های یکسانِ `.notdef` نگاشت می‌شوند؛ ۵۷۴ گلیف؛ U+0670 در هیچ cmapای نگاشت نشده است. نسخهٔ پذیرشیِ ۸٫۱-B در PR-8 با یک هارنسِ fontTools نوشته می‌شود که مکانِ آن در PR-2B مشخص می‌شود.

**CI سبز می‌ماند:** شغلِ وبِ CI هیچ تستِ وبی اجرا نمی‌کند (فقط `npm ci` → `npm audit` → `npm run typecheck` → `npm run build`) و هر دو فایلِ تستِ جدید زیرِ `tsconfig.json` سخت‌گیرانه (`strict: true`) کامپایل می‌شوند؛ `npm run typecheck` و اجرایِ هدفمندِ تست‌ها در بستن انجام و سبز گزارش شد.

### ۱۳٫۴ یافته‌های بازبینی (Audit Findings)

۱. **همهٔ ۱۸ فایلِ ارجاع‌شده وجود دارند** (رجوع به پیوستِ الفِ قرارداد برای جدولِ کامل)؛ ۶ پیش‌نویسِ درخواستِ لایسنس در `docs/quran/license-requests/` موجود‌اند و ارسال نشده‌اند.
۲. **تصحیحِ فرضِ بریف:** فرضِ بریفِ بستن که `apps/web/lib/quran-listen.ts` تابعِ `wordSegmentMs` دارد، **نادرست** است — این نماد در هیچ‌جای `apps/web` در HEAD وجود ندارد (grep سراسری صفر نتیجه، ۲۰۲۶-۱۲-۰۳). سندِ طراحی (§۴٫۶) همین تصحیح را ثبت کرده است؛ پس میانِ سندِ طراحی و ریپو تناقضی نیست — تناقض فقط میانِ فرضِ بریف و هر دوی آن‌هاست.
۳. **غلطِ تایپی در TypeScript سندِ طراحی (اصلاح‌شده در این نسخه):** `letterboxOffsetXC CssPx` (با فاصله — شناسهٔ نامعتبرِ TypeScript) در §۴٫۵ و مثالِ §۴٫۱۴. در این نسخهٔ بستن به `letterboxOffsetXCssPx` اصلاح شد؛ فایلِ ریشه دست‌نخورده است. قراردادِ جدید (`unified-mushaf-contract.md`) از ابتدا با نامِ درست نوشته شد و همهٔ ۲۷ بلوکِ TypeScript آن با `tsc --noEmit --strict` بدونِ خطا کامپایل می‌شوند.
۴. **داک‌استرینگِ کهنه:** داک‌استرینگِ روترِ تایمینگ (`apps/api/app/modules/quran/recitation_timing.py:173`) هنوز فقط ۳ قاری را نام می‌برد، در حالی که `RECITERS` در همان فایل (:65-77) ۱۲ قاری دارد. این ناهماهنگیِ مستندسازی است، نه خطای قرارداد؛ در قرارداد ثبت شده است.
۵. هیچ چاپ یا داراییِ پشتیبانی‌نشده‌ای به‌عنوانِ در دسترس معرفی نشده است؛ صفحهٔ واقعیِ چاپی در همه‌جا از صفحهٔ بازسازی‌شده متمایز است (`PageRenderKind`)؛ مجوزها، هندسه و منابعِ دادهٔ گمشده صریحاً در §۹ قرارداد مستند شده‌اند.

### ۱۳٫۵ تصمیم‌ها و وابستگی‌های باز

- **D10 — مسدودکنندهٔ PR-2B:** سؤالِ LICENSE در بستهٔ `quran-svg-elements`؛ خروجیِ derived-vector ‏V4 تا بسته‌شدنِ آن مسدود است.
- **D2 / D14 / D15 / D16** باز می‌مانند (رجوع به پیوستِ ب قرارداد برای جدولِ کاملِ D1–D16).
- **چک‌لیستِ §۱۲: ۱۵ مورد، همه تیک‌نخورده.** هیچ موردی در بستن تیک نخورده است — تیک‌زدن فقط با مالکِ پروژه است.
- **وابستگی‌ها:** push شاخهٔ پشتیبان + تگ (پیش‌نیازِ اولین فعال‌سازیِ `unified`)؛ ۶ پیش‌نویسِ درخواستِ لایسنس (D11 — نام و ایمیلِ فرستنده فقط مالک می‌تواند پر کند)؛ منبعِ ۱۴۰۵ (PR-5 تا تأییدِ منبع قابلِ شروع نیست).

### ۱۳٫۶ توصیه: آماده یا ناآماده برای PR-2B؟

**توصیه: ناآماده (NOT READY) برای PR-2B — تا وقتی مالکِ پروژه چک‌لیستِ §۱۲ را تأیید نکند.**

دلایل:

۱. **چک‌لیستِ §۱۲ تیک نخورده است** — هر ۱۵ مورد باز است. PR-2B از ابتدا به تأییدِ مالک گره خورده است (§۱۱٫۳) و بستنِ PR-2A نمی‌تواند جای آن تأیید را بگیرد.
۲. **D10 باز است** — تا سؤالِ LICENSE در بستهٔ `quran-svg-elements` بسته نشود، خروجیِ derived-vector ‏V4 (نخستین کاندیدِ فنیِ PR-2B برای بررسیِ تعامل و هندسه) مسدود است.
۳. **D2 / D14 / D15 / D16 باز می‌مانند** — هرچند بستن برای D2/D3/D4 خطِ مبنای پیشنهادی ثبت کرده است، تصمیمِ نهایی با مالک است.

آنچه بستن تحویل داده است — قراردادِ اجراییِ کامل و راستی‌آزمایی‌شده، سندِ طراحیِ به‌روزشده، دو تستِ تشخیصیِ ثبت‌کنندهٔ وضعیتِ امروز، و گزارشِ بستن — همهٔ پیش‌نیازهای **سندی** PR-2B را کامل می‌کند. به‌محضِ تأییدِ مالک روی چک‌لیستِ §۱۲ (و بسته‌شدن یا پذیرشِ ریسکِ D10)، PR-2B می‌تواند بدونِ هیچ کارِ سندیِ دیگری شروع شود.

---

*پایانِ ضمیمهٔ بستنِ PR-2A — ‏۲۰۲۶-۱۲-۰۳. این ضمیمه فقط به نسخهٔ `docs/quran/` اضافه شده است؛ متنِ اصلیِ سند (نسخهٔ اصلاح‌شدهٔ سوم، ۲۰۲۶-۱۱-۲۸) به‌جز اصلاحِ غلطِ تایپیِ `letterboxOffsetXCssPx` دست‌نخورده است.*
