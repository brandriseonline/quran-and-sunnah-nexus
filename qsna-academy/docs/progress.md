# Progress log

## 2026-11-24 — Stage 1 kickoff

- Read the full QSNA Stage 1 specification and recorded the scope boundary: public website only; no LMS, backend, database, authentication or user portals.
- Audited the public pages of https://hf-nexus.com and recorded findings in `docs/reference-analysis.md`. No reference assets or copy were reused.
- Inspected the workspace: no existing application code; specification supplied as a `.docx` and copied into `docs/` for reference.
- Scaffolded Next.js App Router + TypeScript + Tailwind CSS, initialised shadcn/ui primitives and added Lucide icons.
- Agreed implementation order: documentation, design system and shared shell, typed local data, public pages and demo interactions, QA, Vercel review deployment.

## 2026-11-24 — Stage 1 public build complete for review

- Implemented all agreed public routes, detail templates, demo interactions, responsive shared shell, metadata, sitemap, robots, not-found and error states.
- Added `.env.example`, updated `README.md`, and kept demo/provisional content flagged in typed data and visible notices.
- Verification passed: `npm run lint`, `npx tsc --noEmit`, `npm run build`; production build generated 46 static pages/routes.
- Smoke-tested the production server: all public routes, dynamic detail examples, `robots.txt` and `sitemap.xml` returned 200; an invalid route returned 404.
- A temporary Vercel deployment was created and built successfully, but its URL was blocked by Vercel with `403: This request was blocked`; it must be claimed or redeployed from an authenticated Vercel account before review.
- Remaining limitations: client contact details, content, pricing decision and legal review are pending; visual/device QA still requires reviewer feedback.

## 2026-12-03 — Phase 1: catalogue, category pages and Hadith heroes

- Replaced the 8 demo categories / 12 demo courses with the exact client-supplied **3 categories / 32 courses** from the consolidated update specification, preserving the supplied Urdu and English names.
- Added structured typed data for the three supplied Hadith (Quran Studies / homepage, Hadith & Sunnah, Fiqh & Shariah) with Arabic, Urdu and English text plus references.
- Added `SacredText` component (Arabic and Urdu RTL) used on the homepage, category pages and course detail pages.
- Added category landing pages at `/courses/category/[categorySlug]`, each with its own Hadith hero and only its own courses.
- Updated course detail pages with the category Hadith hero and English/Urdu names; unsupplied details (description, duration, fees, syllabus, teacher) are explicitly marked pending rather than invented.
- Removed the fake level/language/format/duration filters and badges that were not backed by real data.
- Kept the existing demo Learning Paths as requested.
- Teachers remain the existing placeholder section (deferred to a later phase).
- Verification: `npx tsc --noEmit` passes; `npm run build` passes and prerenders 32 course pages and 3 category pages; category page spot-checks returned 200 and rendered the correct Arabic Hadith. `eslint src` still reports the one pre-existing `header.tsx` set-state-in-effect error (not introduced in this phase).
- Source review note: some supplied Arabic course names appear to contain typos (for example `المعامالت`, `الطہارت`, `الصیام`, `األطعمة`, `األيمان`, `اخالق`). They were preserved exactly as supplied and should be confirmed by the client rather than silently corrected.

## 2026-12-03 — Master specification adopted; navbar logo, dropdown and 7/34 catalogue

- Adopted `QSNA_Master_Public_Website_Development_Specification_FINAL.docx` as the new authoritative source. Per the user, the "create a new folder / rebuild" instruction in it is ignored and the existing project is updated in place.
- Replaced the temporary 3-category/32-course catalogue with the master document's exact **7 categories / 34 courses** (English + Urdu source names preserved in data; only the selected language is shown, currently English by default).
- Removed the generic "QSNA" square logo and replaced it with a custom geometric wordmark (`BrandLogo`): emerald gradient tile, gold eight-point star motif, arch and open-book mark.
- Fixed the desktop dropdown closing bug: the menu panel now owns its top padding so moving the pointer from the trigger into the panel no longer leaves the hover area.
- Replaced the pathname `useEffect` menu reset with a header-level link-click handler; this also clears the previously reported `react-hooks/set-state-in-effect` lint error.
- Updated the sacred-text banner to the master requirements: Bismillah + Arabic Hadith + English translation + reference, calm right-to-left marquee, pause on hover/focus, static fallback for `prefers-reduced-motion`, and no Urdu translation in the homepage banner. Categories without a verified quotation keep the neutral geometric hero rather than inventing sacred text.
- Verification: `npx tsc --noEmit` passes; `npx eslint src` passes; `npm run build` passes and prerenders 34 course pages and 7 category pages.

Remaining master-spec work: seven-language selector and localised content (with RTL for Arabic/Urdu), four real teacher profiles using the original photos embedded in the master document appendix, learning-path approval, and the premium dark/emerald/cream visual refresh.

## 2026-12-03 — hf-nexus navbar parity, hero Hadith, darker logo

- Matched the hf-nexus navigation structure: renamed **Teachers** to **Faculty & Teachers** and added country flags to the ten **Global Classes** entries. Courses/About/Resources/Pricing/Contact/Book Free Trial remain in the same order as the reference site. Per the user, **Home is not a nav item** — the logo returns to the homepage instead.
- Moved the animated Hadith to the **very top of the homepage hero** via a new `PageHero` `top` slot. Bismillah + narration come first, then the right-to-left Arabic marquee, then the English translation below the Hadith (not inline), then the reference. The title/description/CTAs follow underneath; the duplicate standalone banner below the hero was removed.
- Extracted the marquee into `src/components/sections/sacred-marquee.tsx`; it now scrolls Arabic only. English translation moved below the marquee in both the hero and `SacredText`.
- Darkened the `BrandLogo` tile gradient from `#267456 → #174C3A` to `#174C3A → #0B2A20`.
- Removed "Stage 1 public preview"/"review build" hero copy and corrected the homepage to reference seven areas of study.
- Marquee playback: removed the hover/focus pause and the reduced-motion stop so the hero Hadith always animates; duration sped up to 12s. Arabic marquee enlarged to `text-4xl → text-6xl` with a larger gold diamond; hero English translation and reference also enlarged. Removed Bismillah from the hero panel.
- Logo: 8-point star now uses solid `#D4AF37` gold at full opacity so it is visible against the dark tile.
- Verification: `npx tsc --noEmit` passes; `npx eslint src` passes; `npm run build` passes with the 34 course and 7 category pages prerendered.

## 2026-12-03 — Compact navbar dropdowns with icons

- Removed the description line under every dropdown item and the extra note line inside dropdowns.
- Added lucide icons to Courses, About and Resources dropdown items; Global Classes keeps its country flags only (no extra icons).
- Compacted the panels: normal dropdowns are now `w-60`, Global Classes is a `w-[23rem]` two-column grid with smaller padding/type, so it takes much less height.
- Mirrored the icon treatment in the mobile dropdowns and removed the mobile note line.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-03 — Button contrast and warm light theme

- Fixed the hero outline button: `Button` variant `outline` now sets `text-foreground`, so "Book a free trial" is readable without hovering (it was inheriting white hero text on a light background).
- Replaced the pure-white surfaces with a warm cream palette and then darkened it on request: `--background #e8e0ce`, `--card/--popover #f2ebdc`, `--muted/--sidebar #ddd3be`, `--border #cfc3ab`. This changes all `bg-card`/`surface` sections, dropdowns and popovers away from white while staying light.
- Changed the Courses page hero CTA from `bg-white` to the gold button treatment and corrected its stale "three disciplines, thirty-two courses" copy to seven/34.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-03 — Courses page hero Hadith and category-only listing

- Added an animated Hadith to the Courses page hero using the same `HeroHadith` component as the homepage, but with a new `compact` size (smaller Arabic marquee, translation and reference).
- Removed the full all-courses browser from `/courses`; the page now shows only the seven catalogue categories.
- Each category card opens `/courses/category/[categorySlug]`, which lists every course in that category, and every course opens its own `/courses/[slug]` detail page.
- Extracted the shared hero Hadith panel into `src/components/sections/hero-hadith.tsx` and added a `size` prop to `SacredMarquee`.
- Uses the existing verified `hadith-sunnah` record for the Courses hero; category/course content stays English-only (Urdu fields remain in data but are not displayed).
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass; 7 category pages and 34 course pages are generated.

## 2026-12-03 — Real teacher profiles and detail pages

- Replaced the four dummy teacher profiles with client-supplied profiles from `QSNA_Teacher_Profiles_with_Original_Photos.docx`.
- Extracted original photos to `public/teachers/`: `ubaid-ur-rehman.jpeg`, `hammad-ullah.png`, `quran-tajweed-instructor.png`, `ustadha-hafsa-anwar.png`. No CV screenshots are displayed.
- Extended `Teacher` type with `title`, `image`, `imageAlt`, `experience?`, `summary`, `specializations`, `languages?`, `sections` and `isPlaceholder?`.
- Added 4 teachers: Ubaid ur Rehman (7+ yrs), Hammad Ullah (12+ yrs), Mulana Zeeshan Skander (name now supplied; missing-info section removed), Ustadha Hafsa Anwar (5 yrs, sisters/kids focus).
- Updated `TeacherCard`, `/teachers`, and `/teachers/[slug]` to use the existing site card layout/style; cards are concise, detail pages show full supplied sections. Private contact details are not exposed.
- Did not change navbar/footer/homepage hero/courses/contact/global scheme or unrelated sections.
- Verification: `npx tsc --noEmit`, `npx eslint src`, `npm run build` pass; 4 teacher detail pages generated. Card summaries clamped to 3 lines to keep cards compact.

## 2026-12-03 — Courses catalogue category cleanup

- Removed the "N courses" count from course category cards and changed CTA text from "View category" to "View courses".
- Renamed categories: `Quran Studies` → `Uloom-ul-Quran (Quranic Science)`, `Hadith & Sunnah` → `Uloom-ul-Hadith (Hadith Science)`.
- Merged `Arabic Morphology (Sarf)` into `Arabic Language & Grammar`: removed the separate Sarf category and moved `Arabic Morphology (Sarf)` course into `arabic-language`; removed duplicate `Basic Arabic Grammar` (sarf) entry.
- Updated courses hero/category copy to reflect 6 categories / 33 courses; category detail heading now "Courses in this category".
- Verification: `npx tsc --noEmit`, `npx eslint src`, `npm run build` pass.

## 2026-12-03 — Category detail/course card cleanup

- Category detail page heading now uses the category name (e.g. "Uloom-ul-Quran (Quranic Science)") instead of "Courses in this category".
- Removed category label from course cards; cards now show course name + a short 1-2 line course-specific summary + "View course details".
- Added short English summaries for all 33 courses in `src/data/courses.ts`.
- Updated `CourseCard` props and all call sites (category page, home featured, course detail related, course browser).
- Verification: `npx tsc --noEmit`, `npx eslint src`, `npm run build` pass.

## 2026-12-03 — Category-page Ayah hero + Hadith block

- Category pages (`/courses/category/[categorySlug]`) now show the category **Ayah** in the hero as a compact animated right-to-left marquee (same style/size as All Courses). No Bismillah and no Urdu shown.
- Each category page now shows its **Hadith** lower on the page in a small card (Arabic + English translation + reference only), not oversized.
- Course detail pages no longer show the hero ayah/hadith.
- Added ayah+hadith data for all 6 categories from the supplied PDF text: Uloom-ul-Quran, Uloom-ul-Hadith, Fiqh & Islamic Jurisprudence, Islamic Aqeedah, Arabic Syntax (Nahw), Arabic Language & Grammar.
- Verification: `npx tsc --noEmit`, `npx eslint src`, `npm run build` pass.

## 2026-12-07 — Scroll and motion animation system

- Read `Website_Scroll_Motion_Animation_Guide.pdf` via PDF text extraction (direct PDF attachment is not supported by the current model). Implemented its recommended lightweight plan rather than adding every effect.
- Added a global, dependency-free motion system in `src/components/motion/motion-provider.tsx`: IntersectionObserver scroll reveals, automatic staggering for cards in the same grid/list, MutationObserver support for client-rendered/form-state content, and no-JS/reduced-motion fallbacks.
- Added a blocking inline script in `src/app/layout.tsx` so reveal items are hidden before first paint only when motion is enabled and the user has not requested reduced motion.
- Added `src/app/globals.css` reveal variants (`fade`, `up`, `down`, `left`, `right`, `zoom`, `image`), hero entrance animation, and reduced-motion overrides. Kept the 12-second Hadith marquee as previously requested.
- `PageHero` now animates the Hadith panel, eyebrow, title, description, CTAs and footer in sequence. `SectionHeading` reveals on scroll.
- All `#main-content .surface` cards animate into view automatically; course cards, teacher cards, testimonials, FAQ items, CTA blocks, learning-path cards, form sections and related cards now use scroll/stagger motion instead of hover-only movement.
- Added directional reveals to About copy, Explore Islam heading, Contact/free-trial sidebars, privacy/terms sections, blog article body; Courses page image cards use a zoom reveal; footer fades in.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-07 — New category card images with overlay description/CTA

- Replaced the six `/courses` category images with the newly supplied Gemini images. Since the model cannot view image attachments directly, OCR was used to read each supplied image's baked-in title before mapping it to the category.
- New mapping: Uloom-ul-Quran → `s6dm6us6dm6us6dm.jpeg`, Uloom-ul-Hadith → `ecmlijecmlijecml.jpeg`, Fiqh & Islamic Jurisprudence → `nmagwfnmagwfnmag.jpeg`, Islamic Aqeedah → `l5aulgl5aulgl5au.jpeg`, Arabic Syntax (Nahw) → `wvg4m8wvg4m8wvg4.jpeg`, Arabic Language & Grammar → `c2nkshc2nkshc2nk.jpeg`.
- Removed the bottom image clipping because the new images no longer contain the old "View course" text. Kept the full image visible, added the category description and a "View courses" CTA as an overlay at the bottom, with the category name kept accessible via `sr-only`.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-07 — Category card crop fix + animated category hero backgrounds

- Fixed the All Courses category cards cropping into the left side of the new artwork by matching the card aspect ratio to the source images (`1274/800`) and using `object-left-top`; removed the fixed minimum height.
- Moved the category image paths into shared `src/data/category-images.ts`, used by both `/courses` and category detail pages.
- Extended `PageHero` with an optional `backgroundImage`. Category detail heroes now use the same image as their catalogue card as a full-bleed background, with a dark emerald gradient overlay and a slow 20-second scale/pan animation (`hero-background-drift`).
- The Ayah marquee and existing hero content stay above the background image; reduced-motion disables the background animation.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-07 — Category card top-crop and bare category Ayah hero

- Fixed the remaining top gap on the first/last category cards by switching the artwork to `object-bottom`, `origin-bottom` and a small persistent `scale-[1.06]` overscan; this crops baked-in top border/space while keeping the left side intact. Hover zoom still works.
- Added a `bare` option to `HeroHadith`. Category detail pages now render only the animated Ayah marquee over the shared background image, with no bordered/blurred panel, narration box, English translation or reference.
- Other hero Hadith panels (homepage, All Courses, Explore Islam) still use the existing framed variant.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Right-start category Ayah marquee

- Category detail heroes now pass `align="right"` to the bare Ayah marquee so the Arabic starts anchored to the right edge and then travels leftward.
- Right-aligned marquee uses four copies, a right-justified track, reversed inner item order (`flex-row-reverse`) and left padding so the first Arabic word sits at the far right instead of starting with the trailing diamond.
- The right variant now starts one copy shifted to the right (`translateX(25%)` → `translateX(0)`), leaving an extra copy off-screen on the right; as the Ayah moves left, that copy immediately fills the right edge so it never becomes empty. The right variant no longer shares the left-scrolling animation class, and the loop remains seamless. Left-aligned marquees elsewhere are unchanged.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Course detail content and teacher assignments

- Reviewed the matching course-detail pages on `hf-nexus.com/courses` and added adapted course information for 27 of the 33 catalogue courses: overview, audience, outcomes, module breakdown, classical texts, prerequisites, certificate, duration, level, format and language.
- Generated the remaining 6 course-detail entries from the academy catalogue, subject knowledge and the same structure: `memorization-of-prophetic-hadith`, `kanz-al-daqaiq`, `sharh-al-wiqayah`, `hidayat-al-nahw`, `al-kafiyah`, `sharh-mulla-jami`. These should be reviewed by the academy/scholar before final launch.
- All 33 catalogue courses now have full course-detail content; no course is left on the pending-details placeholder.
- Added the structured detail data in `src/data/course-details.ts` and course-detail lookups in `src/lib/data.ts`; updated the course detail page to show the full academic layout, course specifications, instructor card and related courses.
- Removed the old "details pending" notice for completed courses; the notice and pending checklist remain only as a fallback if a future course is added without detail data.
- Assigned all four academy teachers by subject expertise and added teacher cards/links to course detail sidebars:
  - Ustadha Hafsa Anwar: Noorani Qaida (sisters/kids foundation).
  - Ubaid ur Rehman: Quran reading, translation, selected Hadith, foundational Aqeedah, general Arabic and Fiqh of Worship.
  - Hammad Ullah: Tajweed, Hifz, Tafsir, Quranic/Hadith sciences, Shama'il, advanced Fiqh and Usul.
  - Mulana Zeeshan Skander: Quranic Arabic, Sarf, Nahw and advanced Arabic grammar.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — About page rewrite

- Removed the remaining demo notice and provisional copy from `/about`; page metadata is now launch-facing.
- Rewrote the page with academy-specific content inspired by the reference About page structure: academy introduction, mission, vision, values, teaching approach, faculty preview, learning areas and CTA.
- Used existing teacher portraits via the shared `TeacherCard` component and linked faculty/learning-area sections to the relevant pages.
- Included a short Quran/Hadith reminder card and kept all copy English-only with Arabic only for the short Ayah quote.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Compact teacher cards

- Made the shared `TeacherCard` compact across the About page, Faculty & Teachers page and homepage.
- Cards now show portrait, name, title and "View profile" only; the long summary and specialization badges moved to the individual teacher detail pages.
- Switched portraits to a square crop and made the entire card clickable to open the full profile.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Ten student review cards

- Replaced the three placeholder testimonials with ten sample student reviews using dummy names, varied locations and real catalogue course names.
- Renamed the page presentation from "Testimonials" to "Student Reviews" to match the navigation label.
- Kept the demo notice and per-card sample badge so these are not presented as genuine, consented reviews.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Four real blog articles

- Replaced the four demo blog posts with original educational articles:
  - Building a Steady Quran Reading Routine
  - How to Ask Better Questions in an Online Islamic Class
  - Understanding Common Tajweed Terms
  - Learning the Quran Together as a Family
- Removed the demo notice and demo-article badges from the blog listing and detail pages; added proper published dates.
- Updated blog metadata and page copy for launch-facing use. Content is general educational guidance and should still receive a final scholar review before launch.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Blog cover images

- Added cover-image fields to the article type and assigned existing local artwork to all four blog posts.
- Blog listing cards now show a 16:10 cover image, and the whole card is clickable to open the article.
- Blog detail pages now show a 16:9 feature image above the article body.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Removed demo notice boxes

- Removed every `DemoNotice` box from the public pages, including Student Resources, Global Classes, Free Trial, Contact, Pricing, Privacy, Terms, Testimonials, Course Detail and Learning Path Detail.
- Deleted the unused `DemoNotice` component.
- Cleaned related visible demo/sample wording on Student Resources, Pricing, Contact, Testimonials, Global Classes, Learning Path Detail, the homepage feedback section and the footer.
- Removed visible "Demo" badges from Global Classes and Explore Islam, and the "Placeholder answer" note from the FAQ list.
- Form-level demo confirmations remain because the forms are not connected to a submission service; those must be replaced when a real backend is added.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## Milestone template

Add a dated entry after each meaningful milestone with: what changed, verification commands run, remaining limitations.

## Definition of done reminder

Stage 1 is complete only when agreed public pages and interactions are implemented, confirmed and demo content is clearly distinguished, responsive/accessibility checks pass, lint/typecheck/build succeed, the review deployment is shared, documentation is updated and the client has reviewed it. Client approval is required before Stage 2 begins.

## 2026-12-08 — hf-nexus-style regional pricing page

- Replaced the previous contact-for-fees placeholder with a full pricing page modelled on the hf-nexus pricing structure.
- Added regional monthly plans for USA, UK, Canada, Australia, Europe and the Gulf, with local-currency plan rates, sibling discounts, plan features and WhatsApp inquiry links.
- Added an interactive, keyboard-accessible region selector component and family-discount callout.
- Added pricing hero trust points, what every plan includes, sponsor-a-student section and pricing FAQ.
- Added structured pricing data in `src/data/pricing.ts` and the reusable selector/cards in `src/components/pricing/pricing-plans.tsx`.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-08 — Larger contact form

- Replaced the short contact demo form with a full-width, two-section enquiry form matching the free-trial form's visual weight.
- The new form includes personal details, country, enquiry subject, course/area, preferred contact method, message and privacy acknowledgement, with inline validation.
- Widened the contact-page form column and added contact-method cards, a free-trial prompt and a gold hero CTA.
- Removed the now-unused `src/components/forms/demo-form.tsx`.
- Form-level demo confirmation remains because no submission backend exists.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-09 — Contact and free-trial forms send via WhatsApp

- Replaced demo-only form confirmations with a WhatsApp handoff: both contact and free-trial forms now validate on-page, build a prefilled enquiry message, and open WhatsApp to the academy number.
- Added "WhatsApp message ready" fallback states so users can reopen the prepared message if the new tab does not open.
- Updated How It Works and Privacy Policy copy to match the real WhatsApp enquiry flow and clarify that no website database stores form submissions.
- Verification: `npx tsc --noEmit`, `npx eslint src` and `npm run build` pass.

## 2026-12-09 — Compact homepage teacher cards

- Added a compact `TeacherCard` variant for the homepage: smaller thumbnail, tighter text and horizontal layout.
- Homepage now shows all four teachers in a compact 4-column grid with a "View all teachers" link; the full teacher page remains unchanged.
- Verification: `npx eslint src`, `npx tsc --noEmit` and `npm run build` pass.

## 2026-12-09 — FAQs cleaned for real academy content

- Replaced outdated demo/Stage-1 FAQ answers with real launch-facing answers for courses, teachers, pricing, trial/contact WhatsApp flow, learning paths, reviews and enrolment.
- Updated FAQ page metadata and CTA copy to match the live enquiry flow.
- Verification: `npx eslint src`, `npx tsc --noEmit` and `npm run build` pass.

## 2026-12-09 — Free trial changed to 3 days

- Changed free-trial messaging from a single 30-minute session to a complimentary 3-day free trial across the free-trial page, pricing hero/FAQ/plans, contact CTA, explore-Islam step, FAQ and WhatsApp prefilled message text.
- Verification: `npx eslint src`, `npx tsc --noEmit` and `npm run build` pass.

## 2026-12-09 — Fees/payment details added

- Added HF-Nexus-style payment section on pricing: direct bank transfer, international remittance (Wise/Remitly/Western Union), and “payment details shared after 3-day free trial and plan selection”.
- Added pricing FAQ for “How do I pay the tuition fee?” and matching FAQ entry in global FAQs.
- Updated Terms page with clear fees/payment/refund wording (initial draft; legal review still needed).
- Verification: `npx eslint src`, `npx tsc --noEmit` and `npm run build` pass.
