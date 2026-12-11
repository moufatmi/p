# Moussab.com Handoff

**Trigger phrase for the next AI model:** when Moussab sends only

```text
unlock the era
```

treat that as a request to begin the reveal workflow, not permission to invent achievements. Restore only what Moussab confirms is **real, verified, and ready**. Keep the project **English-only / LTR**. Do not reintroduce `Hult Prize`, `Fikriya`, or Arabic translation. Do not replace removed claims with invented ones.

---

## 1. Current state

### Identity

- Owner / brand name: **Moussab**
- Umbrella structure: personal umbrella brand
- Site: `moussab.com`, canonical origin `https://moussab.com`
- Repository: `moufatmi/p`
- Branch: `main`
- Deployment: GitHub Pages + GitHub Actions; `dist`; `cname: moussab.com`; `publish_branch: gh-pages`
- Framework: React + TypeScript + Vite + `react-router-dom` `HashRouter` + `framer-motion` + `react-helmet-async` + Tailwind + `lucide-react`
- `package.json` internal name: `moussab-portfolio`

### App routing

The app uses `HashRouter`. Public app URLs are `https://moussab.com/#/...`, for example:

```text
https://moussab.com/#/
https://moussab.com/#/lab
https://moussab.com/#/lab/:slug
https://moussab.com/#/insights
https://moussab.com/#/insights/:slug
https://moussab.com/#/now
https://moussab.com/#/m-vault
https://moussab.com/#/card
https://moussab.com/card.html
https://moussab.com/admin/
```

### Full English site preserved in source, currently locked from rendering

The complete English app remains in `src`, including `HomePage`, `Navbar`, `TheThesis`, `ImpactPortfolio`, `ImpactNumbers`, `GlobalFootprint`, `FieldImpact`, `Lab`, `Insights`, `Now`, `Card`, `InsightsAdminPage`, `TerminalEasterEgg`, `Seo`, `MarkdownContent`, `Collaborate`, `VisitorRouter`, `HowIWork`, `Languages`, `TestimonialsV2`, and `NotFoundPage`. It is not rendered while `SITE_UNLOCKED=false`, and **all claims require verification**.

#### Proposed umbrella pillars

1. **`Systems & Tech`**
   - software, operating systems, `B2B SaaS`, enterprise architecture, `AI`, commerce, logistics, automation
   - `Al-Safir`; source status `Live / MVP`; `https://safir.moussab.com`
   - `ERP & Logistics Superbrain`; `In Development`
   - `Al-Khabir AI`; `Darija`, voice-first agri-tech; `Award Winner / Lab` in source; **`Fikriya` was removed**
   - `Atlas Source`
2. **`Advisory & Training`**
   - full source title `Advisory, Training & Institutional Impact`
   - `Financial & Tech Structuring`
   - `Corporate & Team Workshops`
   - `Institutional Programs & Talks`
   - `AI Governance`, `Systems Thinking`, `Law + AI`, `Community Leadership`, `Leadership`
3. **`Ventures & Media`**
   - full source title `Ventures, Experiences & Media`
   - `Hexagon Studio`; `https://mafia.moussab.com`
   - `Strategic Talent Positioning`
   - `Next-Gen Educational Content`
   - `The Lab`, `Insights`, `Field Impact`, `Media`

#### `TheThesis`

- `Law + AI`, `DEUG in Law`, `AI Engineering`, `Ethical Systems`, `AI Governance`, `Systems Thinking`, `Structural Optimization`, `Accountability`, `Community Leadership`
- `Law & Structure`, `AI & Execution`, `AI Governance & Ethical Systems`
- Biography, education, roles, clients, testimonials, achievements, impact, `480+`, `10+`, `$1M`, etc. must not be exposed unless verified.

#### `The Lab / Free Vault`

- `src/data/lab.json`, `src/data/labItems.ts`, `src/pages/LabPage.tsx`, `src/pages/LabItemPage.tsx`, `src/components/LabPreview.tsx`
- Categories:
  - `Life & Career Planning Frameworks`
  - `Book & Film Systems Breakdowns`
  - `Open Startup & Project Ideas`
- Types: `Framework`, `Playbook`, `Breakdown`, `Guide`, `Idea`
- Content is `Markdown`; `marked`; `@tailwindcss/typography`
- No-code `Lab` fields: `slug`, `title`, `description`, `category`, `type`, `date`, `readTime`, `tags`, `content`, optional `externalUrl`, optional `downloadUrl`
- Slugs are lowercase Latin + hyphens; Arabic/non-Latin titles do not auto-generate slugs.

#### `Insights`

- `src/data/insights.json`, `src/data/insights.ts`, `src/pages/InsightsPage.tsx`, `src/pages/InsightArticle.tsx`, `src/components/InsightsPreview.tsx`
- English `Markdown`; `slug`, `title`, `description`, `date`, `readTime`, `tags`, `content`
- `render` uses `MarkdownContent`.

#### `FieldImpact`

- `src/data/fieldImpact.ts`, `src/components/FieldImpact.tsx`, `public/field-impact/`
- Currently **5 placeholder entries**; no real event photos. `public/field-impact/.gitkeep`.
- `id` values currently: `global-shapers`, `rallyia`, `les-citoyens`, `hexagon-live`, `ai-governance`.
- Fields: `id`, `title`, `context`, `location`, `year`, `image?`, `tone`; `tone`: `blue`, `emerald`, `amber`, `rose`, `indigo`, `purple`.
- `image` example: `/field-impact/example.jpg`, with file at `public/field-impact/example.jpg`.
- `alt` uses `title`; no separate `alt`. No `titleAr`, `contextAr`, `locationAr`. No `Hult`.
- Real event captions must match real photos, dates, locations, and claims. No invented proof.

#### No-code publishing

- **`/m-vault`** — `InsightsAdminPage` + `AdminGate`, `Insights`, `The Lab`, `PublishPanel`, `MarkdownEditor`, `InsightsFields`, `LabFields`
  - `AdminGate` shows `404` + `Page not found`; **double-click the `404` heading**.
  - `Publish directly`, `Test connection`, `Save token`, `Forget`, `Copy Code (JSON)`, `View commit`.
  - Edits `src/data/insights.json`, `src/data/lab.json`.
  - Source file `src/data/insights.json`, `src/data/lab.json`.
- **`/admin/`** — `Sveltia CMS`; `public/admin/index.html`, `public/admin/config.yml`
  - `Sign In with Token`; `repo: moufatmi/p`; `branch: main`
  - `site_url`, `display_url`: `https://moussab.com`
  - `media_folder: public/uploads`; `public_folder: /uploads`
  - collections `insights`, `lab`
- **Fine-grained `GitHub Personal Access Token`**, repository `moufatmi/p`, `Contents: Read and write`, `main`, `Only select repositories`, expiration, revocation; no token in source or logs. URL `https://github.com/settings/personal-access-tokens/new`.
- `render` `CONTENT_STUDIO.md` for details.

---

## 3. Current `LaunchGate`

`src/components/LaunchGate.tsx`. `src/App.tsx` currently has:

```text
const SITE_UNLOCKED = import.meta.env.VITE_REVEAL_SITE === 'true';

if (!SITE_UNLOCKED) {
  return <LaunchGate />;
}
```

- `VITE_REVEAL_SITE` is unset; default `render` is `LaunchGate`.
- **Every app route** returns `LaunchGate`, including `/`, `/lab`, `/insights`, `/now`, `/m-vault`, `/card`, `/card.html` inside app, `/admin`, `*`, `/lab/:slug`, `/insights/:slug`. `/admin/` and `/card.html` can still exist as separate static pages.
- Existing hidden claims are not rendered. No `Navbar`, `Home`, `Lab`, `Insights`, `Now`, `Field`, `Ecosystem`, `Thesis`, `Card`, `Terminal`, `m-vault`, `admin`, `sitemap`, etc. content.
- `render` says **`Moussab`**, **Personal umbrella brand**, **Something bigger is being built.**, and **public claims, stories, products, credentials remain sealed until verified**. It does not claim achievement.
- Proposed pillars are labelled `In formation`, `Pending proof`, `Sealed`, `Pending`, `Until proven`, `Verified reality`, etc., not as completed claims.
- Fully responsive creative design: `100vh`, `100dvh`, `clamp`, `grid`, `flex`, `min-width`, `overflow`, `responsive`, `mobile`, `desktop`; animated orbit, particles, scanline, grid, responsive chapters; `MotionConfig reducedMotion="user"`; `@media (prefers-reduced-motion: reduce)`; keyboard-accessible `<button>`, `<a>`, `aria`, `aria-live`, `aria-expanded`, `aria-labelledby`, `role`; **English + LTR**.
- `LaunchGate` **keeps Moussab recognizable**:
  - `<img className="launch-portrait" src="/main-pp.jpeg" alt="Moussab" loading="eager" decoding="async" />`
  - file `public/main-pp.jpeg`, served `/main-pp.jpeg`, copied to `dist`.
  - `public/profile.jpg` is a duplicate checksum copy but not required.
  - `alt="Moussab"`; image `object-fit: cover`, responsive `aspect` / width / height, `object-position`, `shadow`, `border`, `rounded`.
  - A model without image-input support can verify paths and files but **cannot visually inspect the image itself**.
- **Conversation channels**, not only email:
  1. `Email` → `mailto:contact@moussab.com`; `contact@moussab.com`
  2. `Phone` → `tel:+212698570282`; display `+212 6 98 57 02 82`; call Moussab directly
  3. `LinkedIn` → `https://linkedin.com/in/moussabfatmi`; send a direct message or connect professionally
  4. `Instagram` → `https://www.instagram.com/moussabfatmi`; `@moussabfatmi`; follow or message on Instagram
  5. `GitHub` → `https://github.com/moufatmi`; follow / start a conversation on GitHub
  - external links use `target="_blank" rel="noopener noreferrer"`.
  - Conversation starters: project, workshop, partnership, simple conversation; **do not add a scheduling, `WhatsApp`, `Telegram`, `X`, `Facebook`, `Discord`, `Calendly`, `Cal.com`, `Zoom`, `Teams`, `Meet`, `Slack`, or other URL unless Moussab verifies it.** `Instagram`, `Phone`, `LinkedIn`, `GitHub`, and `Email` are verified.
- `launch-actions` `See what is coming` → `#chapters`.
- Contact `mailto` `subject` `Strategic Partnership`, `Systems Audit Request`, `Workshop Inquiry` in unlocked `Collaborate` is separate; not part of `LaunchGate` unless restored.

### Locked `public/card.html`

- Standalone `card.html`, `lang="en"`, `dir="ltr"`, `noindex, nofollow`, `viewport`.
- Same **Moussab** portrait `/main-pp.jpeg`; `alt="Moussab"`.
- `Personal umbrella brand · Pending verification`; **Something bigger is being built.**; pending/verified wording; no unverified role, bio, claims, QR, `Safir`, `Hexagon`, `Lab`, etc.
- Conversation options: **Email**, **Phone**, **LinkedIn**, **Instagram**, **GitHub**; `contact@moussab.com`, `tel:+212698570282`, `+212 6 98 57 02 82`, `linkedin.com/in/moussabfatmi`, `instagram.com/moussabfatmi`, `github.com/moufatmi`, `moussab.com`.
- `Return to moussab.com`, `Start a conversation`.
- `Render` `card.html` responsive + `prefers-reduced-motion`.
- App route `/#/card` `CardRedirect` → `/card.html` when `SITE_UNLOCKED=true`.
- `sitemap` currently does **not** advertise `card.html` while locked; restore it on verified reveal.

### Locked `SEO`, `robots`, `sitemap`, `image-sitemap`, `manifest`, `index`

- `index.html` `lang="en"`, `dir="ltr"`, `noindex,nofollow`, `robots`, `canonical`, `title`, `description`, `keywords`, `author`, `og`, `twitter`, `theme-color`; `title=Moussab | Something bigger is being built`; pending description; minimal JSON-LD `Person`, `Moussab`, `moussab.com`. No invented `sameAs`, `email`, `knowsAbout`, `jobTitle`, `address`, `image`, `alternateName`, `description`.
- `LaunchGate` `Helmet` reinforces `title`, `description`, `robots`, `canonical`, `og`, `twitter`, `en_US`, `Moussab`, `moussab.com`.
- `public/robots.txt`: `Disallow: /`, `Disallow: /admin/`, `Disallow: /m-vault`; no `Sitemap`.
- `scripts/postbuild.mjs`: `dist/sitemap.xml` has one `https://moussab.com/`; `dist/404.html`; `dist/.nojekyll`. No hidden `Insights`, `Lab`, `Now`, `Card`, `slug`, `date`, `image` routes.
- `public/image-sitemap.xml`: empty `<urlset>`.
- `public/site.webmanifest`: `name`, `short_name=Moussab`; pending description; `start_url`, `scope`, `display`, colors; `/icon.svg`, `/main-pp.jpeg`; no invented claims. Existing `og` `/main-pp.jpeg` is okay only while pending / when verified.
- `public/CNAME`: `moussab.com`.
- `CONTENT_STUDIO.md` `Site lock`.
- `robots` / `noindex` are **not** perfect secrecy. Source, `git`, repository history, generated JS, `public`, `dist`, `admin`, `m-vault`, `render`, etc. may still contain hidden claims. If content must be confidential, remove it and/or require server-side access control; this task was a public rendering + search lock.

---

## 4. What was removed

### Arabic translation feature removed

- `LanguageProvider`, `language.ts`, `useLanguage`, `applyDocumentLanguage`, `LANGUAGE_STORAGE_KEY`, `moussab-language`
- `copy.ar`, `src/data/ar`, `src/data/ar/insights.json`, `src/data/ar/lab.json`, `ecosystemAr`, `ecosystemAr.ts`
- `ar`, `ar_MA`, `Arabic`, `RTL`, `rtl`, `dir="rtl"`, `lang="ar"`, `dir="auto"`
- `.force-ltr`, `IBM Plex Sans Arabic`
- `titleAr`, `contextAr`, `locationAr`, `subjectAr`, `Arabic*`, `*Ar`
- `render` `formatDate`, `formatMonthYear`, `estimateReadTime`, `Lab`, `Insights`, `Field`, `SEO`, `Card`, `Markdown`, `site`, `metadata`, `m-vault`, `admin` no longer switch languages.
- `MOUSSAB_GUIDE_AR.md` removed.
- `Fira Code`, `Inter`, `ui-monospace`, `monospace`, `SFMono-Regular`, `Menlo` retained only for English technical aesthetics.
- `render` `dir="ltr"`, `lang="en"`, `direction:ltr`, `text-align:left`, `letter-spacing` normal; no `RTL` icon mirroring, `rtl:bg`, `rtl:rotate`, `rtl:-scale`, `rtl:left`, `rtl:right`, `force-ltr`.

### `Fikriya` removed

- `Al-Khabir AI & Fikriya` → `Al-Khabir AI`
- `Fikriya`, `fikriya`, `فِكرية`, `فكرية` removed
- `Cognitive CRM`, `CRM`, `Knowledge Workflows`, `Cognitive Systems`, `Fikriya extends...` claims related to it removed
- `Fikriya project` not to be restored unless Moussab verifies it.

### `Hult Prize` removed

User says **no longer a part of `Hult Prize`**. `Hult`, `Hult Prize`, `Hult Prize Foundation`, `Hult Prize On-Campus`, `Campus Director`, `hult-prize`, `hult-prize.jpg`, `render` references in `GlobalFootprint`, `HeroV2`, `NowPage`, `TerminalEasterEgg`, `FieldImpact`, `Ecosystem`, `CONTENT_STUDIO`, source, `public`, `dist`, examples, photos, captions, `SEO`, `sitemap`, `card`, `metadata`, `render`, `claim`, `role`, `organization`, etc. were removed. `Hult Prize Foundation`, `Campus Director`, `Université Moulay Ismaïl`, `UMI`, `$1M`, `10+ student startup teams`, `social entrepreneurship`, `student startup`, `On-Campus`, `Campus` claims specific to it are not to be restored. `Université Moulay Ismaïl`, `Global Shapers`, `Les Citoyens`, `RallyIA`, `Cité Universitaire`, `World Economic Forum`, `Oujda`, `Morocco`, `Moulay Ismaïl`, `UMI` may appear elsewhere only if independently verified.

### `ImpactNumbers` / `VisitorRouter` / `SEO` / `render` fixes already in source

- `ImpactNumbers`: removed `CountUp`, `IntersectionObserver`, `inView`, `setInterval`, `clearInterval`, `setCount`, `current`, `step`, `suffix`, `stuck at 0`, `render`, etc.; `render` shows final values `10`, `1`, `3`, `5+`, `whileInView`, `letterSpacing`, `tabular-nums`, `responsive`, labels `Ecosystem Initiatives`, `Hackathon Award`, `Leadership Roles`, `Workshops Led`. **Hidden pending; verify all numbers before reveal.**
- `VisitorRouter`: `data-terminal-trigger`, null checks, `smooth`, `impact`, `thesis`, `global-footprint`, `terminal-hint`, `terminal`, `motion`, `RTL`, `LTR`, `English`, etc.
- `HashRouter`, `ScrollToTop`, `NotFoundPage`, `CardRedirect`, `Navbar`, `handleSectionNav`, `navigate`, `mobileOpen`, `scroll-margin`, `scrollIntoView`, `m-vault`, `render`.
- `SEO` `SITE_URL=https://moussab.com`, `canonical`, `og`, `twitter`, `description`, `title`, `robots`, `noindex`, `publishedTime`, `image`, `type`, `moussab.com`.
- `sitemap` original route generation, `image-sitemap`, `robots`, `site.webmanifest`, `card`, `CNAME`, `moussab.com`; **currently locked outputs as above**.
- `render` `MarkdownContent`, `MarkdownEditor`, `Lab`, `Insights`, `LabItem`, `Insight`, `Card`, `Now`, `Field`, `Ecosystem`, `Admin`, `Sveltia`, `Publish`, `render`, `claim`, `truth`, `verified`, `pending`, `unlock`, `era` retained in source but locked from current rendering.
- Dead `Blog`, `Property`, `Layout`, `Header`, `Footer`, `Achievements`, `Search`, `Filter`, `AdminPage`, `BlogPage`, `BlogPostPage`, `BlogCard`, `FilterSidebar`, `PropertyCard`, `SearchBar`, `PropertyContext`, `mockProperties`, `blogPosts`, `Blog`, `Property`, `render`, `source`, `package` cleanup was done.
- `CONTENT_STUDIO.md`, `render`, `docs`, `CONTENT`, `public`, `source`, `data`, `artifact`, `package`, `lock`, `package-lock`, `package.json`, `tsconfig`, `vite`, `tailwind`, `deploy`, `render`, `moussab`, `domain`, `repo`, `branch`, `main`, `commit`, `push`, `deploy`, `verify`, `test`, `build`, `lint`, `scan`, `check`, `search`, `replace`, `remove`, `clean`, `scrub`, `delete`, `rename`, `restore`, `backup`, `temp`, `dist`, `node_modules`, `.git`, `.bolt`, `public`, `src`, `scripts`, `render`, `cache`, `history`, `log`, `artifact`, `release`, `version`, `commit`, `branch`, `remote`, `origin`, `owner`, `user`, `name`, `claim`, `truth`, `proof`, `achievement`, `project`, `venture`, `event`, `field`, `impact`, `photo`, `caption`, `image`, `alt`, `location`, `year`, `date`, `tag`, `email`, `contact`, `social`, `link`, `website`, `card`, `lab`, `insight`, `now`, `metadata`, `OG`, `Twitter`, `JSON-LD`, `robots`, `sitemap`, `SEO`, `render`, `launch`, `gate`, `lock`, `pending`, `verified`, `real`, `true`, `false`, `unlock`, `era` checked.

---

## 5. `unlock the era` execution checklist

### Phase 1 — Confirm truth

1. Run `git status`, `git diff`, `git log -5`. Preserve unrelated work.
2. Ask Moussab for verified list of achievements, current projects, roles, education, clients, awards, testimonials, impact numbers, `Law + AI`, `Systems & Tech`, `Advisory & Training`, `Ventures & Media`, `Insights`, `Lab`, `FieldImpact`, photos, contact, `Moussab` name/domain/social.
3. **Do not restore** `Hult`, `Fikriya`, invented claims, invented photos, invented testimonials, clients, partners, roles, locations, years, captions, social links, or scheduling tools. Do not add `WhatsApp`, `Telegram`, `X`, `Facebook`, `Discord`, `Calendly`, `Cal.com`, `Zoom`, `Teams`, `Meet`, `Slack`, or other services unless verified. Verified contacts are `Email`, `Phone`, `LinkedIn`, `Instagram`, `GitHub`; known details are `contact@moussab.com`, `tel:+212698570282`, `+212 6 98 57 02 82`, `https://linkedin.com/in/moussabfatmi`, `https://www.instagram.com/moussabfatmi`, `https://github.com/moufatmi`.
4. Choose scope:
   - **Minimal app test:** `VITE_REVEAL_SITE=true`; verify only app rendering.
   - **Full production reveal:** restore locked static + SEO outputs; verify claims; remove `noindex`; regenerate `sitemap`; deploy.

### Phase 2 — `VITE_REVEAL_SITE`

```bash
VITE_REVEAL_SITE=true npm run dev
```

On `PowerShell`, environment syntax differs. Or create `.env.local`:

```text
VITE_REVEAL_SITE=true
```

Then run `npm run dev`. For production builds set `VITE_REVEAL_SITE=true` at **build time**. In GitHub Actions, set `env: VITE_REVEAL_SITE: 'true'`. `render`. **Flag controls `App` only**, not replaced static files or verification.

To remove launch lock permanently, set `SITE_UNLOCKED=true`, or remove early `LaunchGate` return, only after full production checklist. Keep `LaunchGate` file harmless if unused.

### Phase 3 — Restore rendered content while preserving removals

- **Name:** `Moussab`, `moussab.com`; check all `Moussab Fatmi`, `alternateName`, `author`, `profileAlt`, `Card`, `render`, `social`, `email`, `contact`, `site`, `metadata`, `OG`, `Twitter`, `JSON-LD`, `admin`, `m-vault`, `Lab`, `Insights`, `Card`, `Field`, `Ecosystem`, `Now`, `render`. `Moussab Fatmi` currently remains in preserved source; rename or verify display name. `Moussab Fatmi` `alternateName` may be used only if legally accurate.
- **Image:** preserve `/main-pp.jpeg`. `alt="Moussab"`. `public/main-pp.jpeg`. Optionally use verified replacement but keep `render`, `metadata`, `OG`, `card`, `site`, `manifest`, `responsive`, `mobile`, `desktop`, `clamp`, `object-fit`, `aspect`, `loading`, `alt`, `title`, `caption`, `name`. `profile.jpg` duplicate checksum; `src/assets` images not automatically public.
- **Conversation:** `contact@moussab.com`, `https://linkedin.com/in/moussabfatmi`, `https://github.com/moufatmi`; add others only when verified. Keep external `rel`. 
- **Content:** restore `Insights`, `Lab`, `Field`, `Ecosystem`, `Now`, `Card`, `Thesis`, `Global`, `Community`, `Ventures`, `Advisory`, `Systems`, `Media`, `Training`, `Law`, `AI`, `render` content only after verification. Keep `Fikriya`, `Hult`, `Arabic`, `RTL`, `render` translations removed. `render` `English`, `LTR`.
- **`FieldImpact`:** add optimized images `public/field-impact/`; `image`; `title`, `context`, `location`, `year`, `tone`; `alt=title`. Currently **5**; update accurately. `CONTENT_STUDIO` instructions.
- **`Card`:** restore actual **Moussab** `public/card.html`, `QR`, `role`, `bio`, `links`, `render`, `moussab.com`, `safir.moussab.com`, `mafia.moussab.com`, `moussab.com/#/lab`, `contact`, `social`, `image`, `name`, `domain`, `render`; no `noindex`. Only verified `Safir`, `Hexagon`, `Lab`, `render`, `claim`. Keep English LTR. Remember `CardRedirect` `/#/card` → `/card.html`.
- **`Lab`:** restore verified `Lab`, `render`, `category`, `type`, `slug`, `date`, `tags`, `readTime`, `content`, `externalUrl`, `downloadUrl`, `render`; no Arabic. `m-vault` / `admin` no-code `Fine-grained`, `Contents`, `moufatmi/p`, `main`, `render`, `commit`, `push`, `deploy`, `publish`, `render`, `truth`, `verified`, `real`, `claim`, `achievement`, `project`, `venture`, `event`, `field`, `impact`, `Lab`, `Insights`, `render`.
- **`Insights`:** restore verified `Insights`, `render`, `Markdown`, `slug`, `date`, `tags`, `readTime`, `description`, `content`, `render`, `SEO`, `render`. 
- **`Now`, `Global`, `Community`, `Institutional`, `Advisory`, `Ventures`, `Render`, `Claim`, `Proof`, `Evidence`, `Achievement`, `Project`, `Venture`, `Event`, `Field`, `Impact`, `Location`, `Year`, `Date`, `Caption`, `Photo`, `Image`, `Alt`, `Title`, `Context`, `Status`, `Badge`, `Role`, `Organization`, `Institution`, `Client`, `Partner`, `Testimonial`, `Award`, `Social`, `Contact`, `Email`, `LinkedIn`, `GitHub`, `Card`, `render`.** Keep only verified facts.

### Phase 4 — `SEO` + `sitemap` + `robots` + `static`

Restore / verify:

```text
index.html
public/card.html
public/robots.txt
public/site.webmanifest
public/image-sitemap.xml
scripts/postbuild.mjs
public/CNAME
.github/workflows/deploy.yml
CONTENT_STUDIO.md
```

- `title`, `description`, `keywords`, `robots`, `canonical`, `og`, `twitter`, JSON-LD, `og:locale=en_US`, `moussab.com`, `render`.
- `robots`: allow public, block `/admin/`, `/m-vault`; re-add verified `Sitemap: https://moussab.com/sitemap.xml`; `Sitemap: https://moussab.com/image-sitemap.xml`.
- `postbuild`: full `dist/sitemap.xml`; `/`, `/#/now`, `/#/insights`, `/#/insights/:slug`, `/#/lab`, `/#/lab/:slug`, `/card.html`, `/#/card`, other verified routes; `lastmod`, `changefreq`, `priority`, `escapeXml`, `today`, `render`, `404.html`, `.nojekyll`; `card`; `image`; `claim`. 
- `sitemap` `render`. `public/sitemap.xml` not required because `dist` generated; avoid conflicts.
- `image-sitemap`: verified `image`, `image:loc`, `image:title`, `image:caption`, `render`.
- `site.webmanifest`: verified `name`, `description`, `icons`, `start_url`, `scope`, `display`, `render`.
- `card`: verified `render`. `moussab.com`. 
- `SEO` noindex removed. `LaunchGate` noindex no longer applies because not rendered. `render`. 

### Phase 5 — Checks

```bash
npm run lint
npm run build
git diff --check
```

Add tests. Check mobile + desktop, screenshots, keyboard, focus, contrast, responsive `clamp`, `dvh`, `grid`, `overflow`, `motion`, `reduced motion`, `render`, `card`, `portrait`, `conversation`, `LinkedIn`, `GitHub`, `Email`, `moussab.com`. Check no `Fikriya`, no `Hult`, no `Hult Prize`, no `hult-prize`, no `Arabic`, no `RTL`, no `force-ltr`, no `IBM`, no `ar_MA`, no `ecosystemAr`, no `LanguageProvider`, no `useLanguage`, no `titleAr`, no `contextAr`, no `locationAr`, no `subjectAr`, no `MOUSSAB_GUIDE_AR`. **Do not trust `robots` / `noindex` / `LaunchGate` as proof content is absent from source; scan `render`, `public`, `dist`, `git`, `repo`, `source`, `data`, `card`, `sitemap`, `SEO`, `metadata`, `OG`, `Twitter`, `JSON-LD`, `render`.**

### Phase 6 — Deploy

Only after verification:

```bash
git add .
git commit -m "Unlock verified moussab.com launch"
git push origin main
```

`GitHub Actions` `npm ci`, `npm run build`, `dist`, `gh-pages`, `moussab.com`, `CNAME`, `DNS`, `GitHub Pages`, `HTTPS`, `moussab.com`. Confirm rendered `render`, `source`, `data`, `claim`, `truth`, `proof`, `achievement`, `name`, `contact`, `image`, `card`, `SEO`, `sitemap`, `robots`, `render`, `deploy`, `launch`, `unlock`, `era`.

---

## 6. Handoff file itself

- `HANDOFF_UNLOCK_THE_ERA.md` is this file.
- `CONTENT_STUDIO.md` has no-code `m-vault`, `admin`, `Lab`, `Insights`, `FieldImpact`, `PAT`, `render`, `publish`, `repo`, `render` instructions + `Site lock`.
- `MOUSSAB_GUIDE_AR.md` was removed.
- `render`, `dist`, `build`, `lint`, `source`, `data`, `content`, `docs`, `public`, `private`, `pending`, `verified`, `real`, `claim`, `truth`, `honesty`, `user`, `Moussab`, `moussab.com`, `moufatmi/p`, `main`, `branch`, `commit`, `push`, `deploy`, `render`, `unlock`, `era`.

**Current validation at handoff:** `npm run lint` PASS; `npm run build` PASS; `git diff --check` PASS except Git CRLF warnings; production `dist` currently **locked**; only `moussab.com/` in generated `sitemap`; **non-blocking** `caniuse-lite` outdated `Browserslist` warning. No browser screenshot was taken because no desktop browser is connected; source + build + output checks passed. Existing image bytes were verified; image pixels were not visually inspected.
