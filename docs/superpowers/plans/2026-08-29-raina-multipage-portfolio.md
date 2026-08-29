# Raina Multi-page Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the current single-page Raina portfolio into a four-route bilingual portfolio with a full-width illustrated hero and dedicated Work, Play, and About pages.

**Architecture:** Move locale, navigation, and contact-dialog behavior into a shared client shell used by every route. Keep approved copy and page data in a centralized typed content module, while each route owns its presentation component and motion setup. The homepage becomes a concise index whose cards link to detailed routes instead of duplicating their full content.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, GSAP + ScrollTrigger, Framer Motion, Lucide React, CSS

**Spec:** `docs/superpowers/specs/2026-08-29-raina-site-information-architecture-design.md`

## Global Constraints

- Routes are exactly `/`, `/work`, `/play`, and `/about`.
- Chinese is the default locale; the selected locale persists across routes.
- Navigation labels are `首页 / 项目 / 实验场 / 关于我` and `Home / Work / Play / About`.
- Contact is available only through the independent top-right button.
- Do not expose school, education, phone number, client names, resume files, or certificate details.
- Do not use `Momu / 默沐`, `全栈能力进阶中`, fabricated metrics, or fabricated testimonials.
- Respect `prefers-reduced-motion` and keep the mobile bottom navigation unobstructed.

---

### Task 1: Define Typed Multi-page Content and Route Contracts

**Files:**
- Modify: `lib/portfolio-content.ts`
- Modify: `tests/portfolio-content.test.mjs`

**Interfaces:**
- Produces: `Locale = 'zh' | 'en'`, `RouteKey = 'home' | 'work' | 'play' | 'about'`, `portfolioCopy`, `workCases`, `playExperiments`, `aboutCopy`.
- Produces: every public content object contains both `zh` and `en` values or locale-keyed page branches.

- [ ] **Step 1: Add failing route and privacy assertions**

```js
test('defines all independent portfolio routes', () => {
  assert.deepEqual(content.portfolioRoutes.map((item) => item.href), ['/', '/work', '/play', '/about'])
})

test('provides bilingual work, play and about content', () => {
  for (const locale of ['zh', 'en']) {
    assert.ok(content.pageCopy[locale].work.title)
    assert.ok(content.pageCopy[locale].play.title)
    assert.ok(content.pageCopy[locale].about.title)
  }
})

test('excludes private and rejected positioning', () => {
  const serialized = JSON.stringify(content)
  for (const rejected of ['18989457705', '简历下载', 'Momu', '默沐', '全栈能力进阶中']) {
    assert.equal(serialized.includes(rejected), false)
  }
})
```

- [ ] **Step 2: Run the content test and verify it fails**

Run: `node --test tests/portfolio-content.test.mjs`
Expected: FAIL because `portfolioRoutes` and `pageCopy` are not defined.

- [ ] **Step 3: Add the typed content model and approved copy**

```ts
export type Locale = 'zh' | 'en'
export type RouteKey = 'home' | 'work' | 'play' | 'about'

export const portfolioRoutes = [
  { key: 'home', href: '/' },
  { key: 'work', href: '/work' },
  { key: 'play', href: '/play' },
  { key: 'about', href: '/about' },
] as const

export const pageCopy = {
  zh: {
    work: { title: '把 AI 能力变成可交付的产品', intro: '从业务问题出发，完成产品设计、系统编排与工程落地。' },
    play: { title: '实验场', intro: '一些用来验证 AI 交互、记忆和工作流想法的个人实验。' },
    about: { title: '技术理解系统，也应该理解人', intro: '我关注复杂能力如何被转化为自然、可信赖的使用体验。' },
  },
  en: {
    work: { title: 'Turning AI capabilities into shippable products', intro: 'From business problem to product design, system orchestration and delivery.' },
    play: { title: 'Play', intro: 'Personal experiments exploring AI interaction, memory and workflows.' },
    about: { title: 'Technology should understand people as well as systems', intro: 'I turn complex capabilities into natural, trustworthy experiences.' },
  },
} as const
```

Add the three approved AI cases, four delivery categories, six experiments, and About sections as typed bilingual records.

- [ ] **Step 4: Run content tests**

Run: `node --test tests/portfolio-content.test.mjs`
Expected: all content and privacy tests PASS.

- [ ] **Step 5: Commit the content contract**

```bash
git add lib/portfolio-content.ts tests/portfolio-content.test.mjs
git commit -m "feat: define bilingual portfolio page content"
```

### Task 2: Build the Shared Portfolio Shell

**Files:**
- Create: `components/portfolio/portfolio-shell.tsx`
- Create: `components/portfolio/contact-dialog.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Test: `tests/portfolio-shell.test.mjs`

**Interfaces:**
- Consumes: `Locale`, `RouteKey`, `portfolioRoutes`, and navigation copy from `lib/portfolio-content.ts`.
- Produces: `PortfolioShell({ activeRoute, children }: { activeRoute: RouteKey; children: React.ReactNode })`.
- Produces: `usePortfolioLocale(): { locale: Locale; toggleLocale(): void }` through a client context owned by the shell.

- [ ] **Step 1: Add a failing static contract test**

```js
test('shared shell persists locale and owns the only contact entry', async () => {
  const source = await readFile('components/portfolio/portfolio-shell.tsx', 'utf8')
  assert.match(source, /localStorage/)
  assert.match(source, /ContactDialog/)
  assert.match(source, /aria-current/)
})
```

- [ ] **Step 2: Run the shell test and verify it fails**

Run: `node --test tests/portfolio-shell.test.mjs`
Expected: FAIL because the shared shell file does not exist.

- [ ] **Step 3: Implement locale persistence, route-aware navigation, and contact dialog**

```tsx
const [locale, setLocale] = useState<Locale>('zh')

useEffect(() => {
  const saved = window.localStorage.getItem('raina-locale')
  if (saved === 'zh' || saved === 'en') setLocale(saved)
}, [])

const toggleLocale = () => setLocale((current) => {
  const next = current === 'zh' ? 'en' : 'zh'
  window.localStorage.setItem('raina-locale', next)
  return next
})
```

Render semantic links from `portfolioRoutes`, set `aria-current="page"` for `activeRoute`, and keep `ContactDialog` mounted once per page shell. Preserve the desktop centered pill and mobile bottom pill behavior.

- [ ] **Step 4: Run the shell test**

Run: `node --test tests/portfolio-shell.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit the shared shell**

```bash
git add components/portfolio/portfolio-shell.tsx components/portfolio/contact-dialog.tsx app/layout.tsx app/globals.css tests/portfolio-shell.test.mjs
git commit -m "feat: add shared bilingual portfolio shell"
```

### Task 3: Refactor the Homepage into a Concise Index

**Files:**
- Create: `components/portfolio/home-page.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/portfolio-home.test.mjs`

**Interfaces:**
- Consumes: `PortfolioShell`, locale context, approved capabilities, AI cases, and delivery categories.
- Produces: homepage links to `/work`, `/play`, and `/about` without full case-study duplication.

- [ ] **Step 1: Add failing homepage structure assertions**

```js
test('homepage uses full-width hero and routes previews to detail pages', async () => {
  const source = await readFile('components/portfolio/home-page.tsx', 'utf8')
  assert.match(source, /hero-scene/)
  assert.match(source, /href="\/work"/)
  assert.match(source, /href="\/play"/)
  assert.match(source, /href="\/about"/)
})
```

- [ ] **Step 2: Run the homepage test and verify it fails**

Run: `node --test tests/portfolio-home.test.mjs`
Expected: FAIL because `home-page.tsx` does not exist.

- [ ] **Step 3: Implement the full-width scene and concise preview sections**

```tsx
<section className="portfolio-hero hero-scene">
  <Image className="hero-scene-image" src="/assets/raina-hero.png" fill priority alt="Raina 在双屏工作台前进行产品开发的 Q 版形象" />
  <div className="hero-scene-shade" aria-hidden="true" />
  <div className="hero-copy-new">...</div>
</section>
```

Use `.hero-scene-image { object-fit: cover; object-position: center right; }` and a left-to-right warm gradient overlay. Replace expanded case bands with compact previews that contain one problem statement, one value statement, and a `/work` link. Add compact Play and About teasers.

- [ ] **Step 4: Keep motion scoped and accessible**

Use GSAP only inside `home-page.tsx`, animate transforms and opacity, clean up through `useGSAP`, and disable parallax under `prefers-reduced-motion`.

- [ ] **Step 5: Run homepage and content tests**

Run: `node --test tests/portfolio-home.test.mjs tests/portfolio-content.test.mjs`
Expected: PASS.

- [ ] **Step 6: Commit the homepage**

```bash
git add components/portfolio/home-page.tsx app/page.tsx app/globals.css tests/portfolio-home.test.mjs
git commit -m "feat: refocus homepage as portfolio index"
```

### Task 4: Create the Dedicated Work Page

**Files:**
- Create: `app/work/page.tsx`
- Create: `components/portfolio/work-page.tsx`
- Modify: `app/globals.css`
- Test: `tests/portfolio-routes.test.mjs`

**Interfaces:**
- Consumes: `PortfolioShell`, `workCases`, and delivery-category records.
- Produces: `/work` with three detailed AI cases followed by four lower-emphasis delivery categories.

- [ ] **Step 1: Add failing Work route assertions**

```js
test('work page separates AI cases from delivery experience', async () => {
  const source = await readFile('components/portfolio/work-page.tsx', 'utf8')
  assert.match(source, /workCases/)
  assert.match(source, /deliveryCategories/)
  assert.match(source, /业务问题/)
  assert.match(source, /最终交付/)
})
```

- [ ] **Step 2: Run the route test and verify it fails**

Run: `node --test tests/portfolio-routes.test.mjs`
Expected: FAIL because the Work page does not exist.

- [ ] **Step 3: Implement Work case-study sections**

Render each AI case using four labeled fields—problem, solution, system, delivery—and the existing Agent, knowledge-base, and companion visuals. Follow with four delivery-category cards using functional names and no customer names.

- [ ] **Step 4: Run route and privacy tests**

Run: `node --test tests/portfolio-routes.test.mjs tests/portfolio-content.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit the Work page**

```bash
git add app/work/page.tsx components/portfolio/work-page.tsx app/globals.css tests/portfolio-routes.test.mjs
git commit -m "feat: add detailed AI work page"
```

### Task 5: Create the Play and About Pages

**Files:**
- Create: `app/play/page.tsx`
- Create: `components/portfolio/play-page.tsx`
- Replace: `app/about/page.tsx`
- Create: `components/portfolio/about-page.tsx`
- Modify: `app/globals.css`
- Modify: `tests/portfolio-routes.test.mjs`

**Interfaces:**
- Consumes: `PortfolioShell`, `playExperiments`, and `aboutCopy`.
- Produces: `/play` experiment cards with hypothesis, progress, and status; `/about` with professional narrative, working method, psychology background, and personal interests.

- [ ] **Step 1: Extend the route test with Play and About requirements**

```js
test('play experiments explain intent and progress', async () => {
  const source = await readFile('components/portfolio/play-page.tsx', 'utf8')
  assert.match(source, /experiment\.hypothesis/)
  assert.match(source, /experiment\.progress/)
  assert.match(source, /experiment\.status/)
})

test('about page contains personal narrative without private resume data', async () => {
  const source = await readFile('components/portfolio/about-page.tsx', 'utf8')
  assert.match(source, /psychology/)
  assert.match(source, /interests/)
  assert.doesNotMatch(source, /download|18989457705|education/i)
})
```

- [ ] **Step 2: Run the route test and verify it fails**

Run: `node --test tests/portfolio-routes.test.mjs`
Expected: FAIL because the Play and new About components do not exist.

- [ ] **Step 3: Implement the Play page**

Build six bilingual experiment cards. Give each one a distinct small interactive visual, but use a shared card template and status vocabulary. Do not present unfinished experiments as production client work.

- [ ] **Step 4: Replace the legacy resume About page**

Remove the old `Nav`, `Resume`, `Contact`, and `Footer` composition from `app/about/page.tsx`. Render `AboutPage` inside `PortfolioShell activeRoute="about"`; show the formal Chinese name only on this page, express psychology as narrative backing rather than a certificate card, and place Switch and reading in the final personal section.

- [ ] **Step 5: Run all route and privacy tests**

Run: `node --test tests/portfolio-routes.test.mjs tests/portfolio-content.test.mjs`
Expected: PASS.

- [ ] **Step 6: Commit Play and About**

```bash
git add app/play/page.tsx app/about/page.tsx components/portfolio/play-page.tsx components/portfolio/about-page.tsx app/globals.css tests/portfolio-routes.test.mjs
git commit -m "feat: add Play and About portfolio pages"
```

### Task 6: Browser QA, Responsive Polish, and Production Verification

**Files:**
- Modify: `app/globals.css`
- Modify: `design-qa.md`
- Update: `implementation-top-final.png`
- Create: `implementation-work.png`
- Create: `implementation-play.png`
- Create: `implementation-about.png`
- Create: `implementation-mobile-final.png`

**Interfaces:**
- Consumes: the completed four-route site at `http://localhost:3000`.
- Produces: verified desktop/mobile behavior, QA notes, and final screenshots.

- [ ] **Step 1: Run deterministic tests**

Run: `node --test tests/*.test.mjs`
Expected: all tests PASS.

- [ ] **Step 2: Run a production build**

Run: `pnpm run build`
Expected: Next.js compilation and static generation complete successfully for `/`, `/work`, `/play`, and `/about`.

- [ ] **Step 3: Verify desktop routes and interactions in the in-app browser**

At 1440px width, open all four routes and confirm current-tab highlighting, locale persistence, single contact entry, contact modal, hero readability, image coverage, and no horizontal overflow. Click every homepage detail link and confirm the destination URL.

- [ ] **Step 4: Verify mobile layout**

At 390px width, confirm the bottom navigation remains fixed to the viewport, does not wrap or cover content, every page has bottom clearance, the hero image fills the section, and all case/experiment cards collapse to one column.

- [ ] **Step 5: Verify motion accessibility and browser console**

Emulate reduced motion and confirm parallax/reveal transforms are disabled. Check browser console output and resolve every application error and warning.

- [ ] **Step 6: Capture screenshots and update QA notes**

Capture the four desktop pages and the mobile homepage. Record viewport, checks performed, issues fixed, and final pass/fail status in `design-qa.md`.

- [ ] **Step 7: Commit final QA changes**

```bash
git add app/globals.css design-qa.md implementation-*.png
git commit -m "test: verify multi-page Raina portfolio"
```

