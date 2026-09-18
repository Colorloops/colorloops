# Colorloops Brand Site Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing Colorloops landing page with a warm, multi-page emotional-wellness brand site containing a responsive brand experience, a privacy-first assessment platform, five cleared professional self-assessments, ten original Colorloops explorations, an editorial journal, and an about/safety page.

**Architecture:** Keep Next.js App Router and split work into four independently reviewable milestones: brand shell, assessment platform, professional scales, and original/editorial content. Store content and assessment definitions as typed data, keep scoring functions pure and separately tested, and use client components only for stateful interactions. The first release links to the existing AI product and reserves visual space for the later ten-message embedded trial without shipping a fake chat.

**Tech Stack:** Next.js 16.2.6, React 19, TypeScript 5.7, Tailwind CSS 4, Framer Motion 12, React Three Fiber 9, Vitest, Testing Library, Playwright, pnpm 11.

**Spec:** `docs/superpowers/specs/2026-09-18-colorloops-brand-site-rebuild-design.md`

## Global Constraints

- Brand lockup: `Colorloops 彩绪`.
- Homepage headline: `让心绪有颜色，让陪伴有回响。`
- Short slogan: `彩色心绪，皆有回响`.
- Use the supplied `colorloops.svg`; copy it into `public/assets/` during implementation.
- Primary palette: `#FF9A8B`, `#F7B2D9`, `#9B8CFF`, `#6FD6E8`; warm white/cream surfaces; deep purple-gray text.
- Navigation labels: `聊一聊`, `测一测`, `读一读`, `关于彩绪`; primary CTA: `免费开始使用`.
- The first release links both chat CTAs to the existing AI product URL supplied during implementation.
- Do not render a non-functional embedded chat in the first release.
- Assessment answers and results stay in browser storage by default; no answer upload or account sync.
- Professional scales require a checked source, rights note, Chinese-version provenance, scoring definition, and safety policy before release.
- Original explorations must use independently written dimensions, items, scoring, and reports.
- Support keyboard operation, visible focus, mobile touch interaction, semantic headings, and `prefers-reduced-motion`.
- Never describe the AI companion or assessment result as diagnosis, therapy, or a replacement for professional help.

---

## Milestone 1: Brand Shell, Homepage, Journal Shell, and About

### Task 1: Install the test harness and freeze the public route contract

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `tests/setup.ts`
- Create: `tests/smoke/routes.test.tsx`
- Create: `tests/e2e/navigation.spec.ts`

**Interfaces:**
- Produces: Vitest environment with `@testing-library/react`, and Playwright checks for `/`, `/tests`, `/journal`, and `/about`.

- [ ] **Step 1: Add test dependencies and scripts**

Run:

```bash
pnpm add -D vitest jsdom @testing-library/react @testing-library/jest-dom @vitejs/plugin-react vite-tsconfig-paths @playwright/test
```

Add scripts to `package.json`:

```json
"test": "vitest run",
"test:watch": "vitest",
"test:e2e": "playwright test"
```

- [ ] **Step 2: Write the failing route smoke test**

```tsx
import { render, screen } from '@testing-library/react'
import HomePage from '@/app/page'

it('renders the approved Colorloops brand lockup and headline', () => {
  render(<HomePage />)
  expect(screen.getByText('Colorloops 彩绪')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: '让心绪有颜色，让陪伴有回响。' })).toBeInTheDocument()
})
```

- [ ] **Step 3: Run the smoke test and verify the old site fails it**

Run: `pnpm test -- tests/smoke/routes.test.tsx`

Expected: FAIL because the approved lockup and exact heading are absent.

- [ ] **Step 4: Add the Playwright navigation contract**

```ts
import { expect, test } from '@playwright/test'

test('brand navigation reaches every first-party route', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '测一测' }).click()
  await expect(page).toHaveURL(/\/tests$/)
  await page.getByRole('link', { name: '读一读' }).click()
  await expect(page).toHaveURL(/\/journal$/)
  await page.getByRole('link', { name: '关于彩绪' }).click()
  await expect(page).toHaveURL(/\/about$/)
})
```

- [ ] **Step 5: Commit the harness**

```bash
git add package.json pnpm-lock.yaml vitest.config.ts playwright.config.ts tests
git commit -m "test: add Colorloops site test harness"
```

### Task 2: Build the design tokens and shared brand shell

**Files:**
- Copy: `/Users/dger/Downloads/colorloops.svg` to `public/assets/colorloops.svg`
- Replace: `app/globals.css`
- Modify: `app/layout.tsx`
- Replace: `components/nav.tsx`
- Replace: `components/footer.tsx`
- Create: `components/brand/brand-logo.tsx`
- Create: `components/brand/site-shell.tsx`
- Create: `tests/components/site-shell.test.tsx`

**Interfaces:**
- Produces: `BrandLogo`, `SiteShell`, CSS variables `--coral`, `--blush`, `--violet`, `--aqua`, `--cream`, `--ink`, and a `NEXT_PUBLIC_COMPANION_URL`-backed external CTA.

- [ ] **Step 1: Write failing shell tests**

```tsx
render(<SiteShell><main>content</main></SiteShell>)
expect(screen.getByRole('link', { name: '聊一聊' })).toHaveAttribute('href', expect.stringMatching(/^https?:\/\//))
expect(screen.getByRole('link', { name: '测一测' })).toHaveAttribute('href', '/tests')
expect(screen.getByRole('link', { name: '免费开始使用' })).toBeVisible()
```

- [ ] **Step 2: Run the test and verify missing shared shell exports**

Run: `pnpm test -- tests/components/site-shell.test.tsx`

Expected: FAIL because `SiteShell` does not exist.

- [ ] **Step 3: Implement focused shell components and exact tokens**

Use `SiteShell({ children }: { children: React.ReactNode })`, keep the logo as an `<img>` or Next `Image`, use semantic `<nav>` and `<footer>`, and read the companion URL from `process.env.NEXT_PUBLIC_COMPANION_URL` with a development-safe disabled state when absent.

- [ ] **Step 4: Run component tests and lint**

Run: `pnpm test -- tests/components/site-shell.test.tsx && pnpm lint`

Expected: PASS and no lint errors.

- [ ] **Step 5: Commit the brand shell**

```bash
git add app/globals.css app/layout.tsx components/nav.tsx components/footer.tsx components/brand public/assets/colorloops.svg tests/components/site-shell.test.tsx
git commit -m "feat: add Colorloops brand shell"
```

### Task 3: Rebuild the homepage with emotion-responsive state

**Files:**
- Replace: `app/page.tsx`
- Replace: `components/hero.tsx`
- Replace: `components/featured-product.tsx`
- Create: `components/home/emotion-picker.tsx`
- Create: `components/home/start-paths.tsx`
- Create: `components/home/companion-story.tsx`
- Create: `components/home/featured-tests.tsx`
- Create: `components/home/featured-journal.tsx`
- Create: `components/companion/soft-companion.tsx`
- Create: `lib/emotions.ts`
- Create: `tests/components/homepage.test.tsx`

**Interfaces:**
- Produces: `EmotionKey = 'anxious' | 'tired' | 'lonely' | 'hurt' | 'lost' | 'unclear'`; `getEmotionTheme(key): EmotionTheme`; `EmotionPicker({ value, onChange, onSkip })`.

- [ ] **Step 1: Test emotion selection and skip behavior**

```tsx
render(<HomePage />)
await user.click(screen.getByRole('button', { name: '疲惫' }))
expect(screen.getByTestId('home-experience')).toHaveAttribute('data-emotion', 'tired')
await user.click(screen.getByRole('button', { name: '跳过选择' }))
expect(screen.getByTestId('home-experience')).toHaveAttribute('data-emotion', 'default')
```

- [ ] **Step 2: Run the homepage test and verify failure**

Run: `pnpm test -- tests/components/homepage.test.tsx`

Expected: FAIL because the new emotional entry flow is absent.

- [ ] **Step 3: Implement the approved homepage hierarchy**

Order sections as hero, three start paths, AI companion story, emotion topics, featured tests, featured journal, safety summary, and final CTA. Use a static or lightly animated first-pass companion asset that honors reduced motion; do not block launch on a fully rigged 3D model.

- [ ] **Step 4: Verify tests, mobile layout, and reduced motion**

Run: `pnpm test -- tests/components/homepage.test.tsx && pnpm lint && pnpm run build`

Expected: all commands PASS.

- [ ] **Step 5: Commit the homepage**

```bash
git add app/page.tsx components/hero.tsx components/featured-product.tsx components/home components/companion lib/emotions.ts tests/components/homepage.test.tsx
git commit -m "feat: rebuild Colorloops homepage"
```

### Task 4: Add journal and about routes with real starter content

**Files:**
- Create: `app/journal/page.tsx`
- Create: `app/journal/[slug]/page.tsx`
- Create: `app/about/page.tsx`
- Create: `content/journal.ts`
- Create: `components/journal/journal-card.tsx`
- Create: `components/journal/article-layout.tsx`
- Create: `tests/content/journal.test.ts`
- Create: `tests/smoke/about-page.test.tsx`

**Interfaces:**
- Produces: `JournalEntry { slug, title, dek, category, readingMinutes, publishedAt, body, shareImage }`; `getJournalEntry(slug)`; static params for journal details.

- [ ] **Step 1: Test unique slugs and required editorial metadata**

```ts
expect(new Set(entries.map(entry => entry.slug)).size).toBe(entries.length)
expect(entries.every(entry => entry.readingMinutes > 0 && entry.dek.length > 0)).toBe(true)
```

- [ ] **Step 2: Run tests and verify the content module is missing**

Run: `pnpm test -- tests/content/journal.test.ts tests/smoke/about-page.test.tsx`

Expected: FAIL because routes and content do not exist.

- [ ] **Step 3: Implement the editorial index, detail template, and about/safety copy**

Seed at least one original entry in each approved category and ensure `/about` distinguishes professional self-assessment from Colorloops explorations.

- [ ] **Step 4: Verify static generation and route metadata**

Run: `pnpm test -- tests/content/journal.test.ts tests/smoke/about-page.test.tsx && pnpm run build`

Expected: PASS and each seeded slug appears in the build output.

- [ ] **Step 5: Commit milestone 1**

```bash
git add app/journal app/about content/journal.ts components/journal tests/content/journal.test.ts tests/smoke/about-page.test.tsx
git commit -m "feat: add journal and about pages"
```

---

## Milestone 2: Privacy-First Assessment Platform

### Task 5: Define the assessment schema and pure scoring boundary

**Files:**
- Create: `lib/assessments/types.ts`
- Create: `lib/assessments/registry.ts`
- Create: `lib/assessments/score.ts`
- Create: `lib/assessments/storage.ts`
- Create: `tests/assessments/score.test.ts`
- Create: `tests/assessments/storage.test.ts`

**Interfaces:**
- Produces: `AssessmentDefinition`, `AssessmentQuestion`, `AssessmentResult { total: number; resultId: string; band?: string; dimensions?: Record<string, number> }`, `scoreAssessment(definition, answers)`, `saveLocalProgress(slug, state)`, `loadLocalProgress(slug)`, `clearLocalProgress(slug)`.

- [ ] **Step 1: Define the discriminated assessment types in the failing test**

```ts
const definition: AssessmentDefinition = {
  slug: 'sample', kind: 'exploration', risk: 'low', title: 'Sample',
  description: 'Sample assessment', questions: [{ id: 'q1', prompt: 'Prompt', options: [{ label: 'A', value: 0 }, { label: 'B', value: 1 }] }],
  scoring: { mode: 'bands', bands: [{ min: 0, max: 0, resultId: 'low' }, { min: 1, max: 1, resultId: 'high' }] },
  results: { low: { title: 'Low', summary: 'Low result' }, high: { title: 'High', summary: 'High result' } },
  source: { label: 'Colorloops original' }, safety: { disclaimer: '仅供自我探索' }, share: { title: 'Sample', description: 'Sample assessment' }
}
expect(scoreAssessment(definition, { q1: 1 }).resultId).toBe('high')
```

- [ ] **Step 2: Run and verify missing modules**

Run: `pnpm test -- tests/assessments/score.test.ts tests/assessments/storage.test.ts`

Expected: FAIL because the assessment boundary is absent.

- [ ] **Step 3: Implement exhaustive scoring validation and versioned local storage**

Reject missing answers, duplicate question IDs, overlapping bands, and unknown result IDs. Store `{ version: 1, slug, answers, updatedAt }` under `colorloops.assessment.<slug>` and never send it over the network.

- [ ] **Step 4: Run the focused tests**

Run: `pnpm test -- tests/assessments/score.test.ts tests/assessments/storage.test.ts`

Expected: PASS.

- [ ] **Step 5: Commit the assessment core**

```bash
git add lib/assessments tests/assessments
git commit -m "feat: add assessment definition and scoring core"
```

### Task 6: Build the catalog, assessment runner, result view, and sharing metadata

**Files:**
- Create: `app/tests/page.tsx`
- Create: `app/tests/[slug]/page.tsx`
- Create: `app/tests/[slug]/opengraph-image.tsx`
- Create: `components/tests/test-catalog.tsx`
- Create: `components/tests/test-card.tsx`
- Create: `components/tests/assessment-runner.tsx`
- Create: `components/tests/assessment-result.tsx`
- Create: `components/tests/progress-controls.tsx`
- Create: `tests/components/test-catalog.test.tsx`
- Create: `tests/components/assessment-runner.test.tsx`
- Create: `tests/e2e/assessment-flow.spec.ts`

**Interfaces:**
- Consumes: `assessmentRegistry`, `scoreAssessment`, and local progress helpers.
- Produces: searchable/filterable `/tests`, static `/tests/[slug]` pages, restart/clear controls, canonical metadata, and anonymous share cards for `kind: 'exploration'` only.

- [ ] **Step 1: Test filters and a complete answer flow**

```tsx
await user.click(screen.getByRole('tab', { name: '彩绪探索' }))
expect(screen.queryByText('PHQ-9')).not.toBeInTheDocument()
await user.click(screen.getByRole('button', { name: '开始测试' }))
await user.click(screen.getByRole('radio', { name: '有时' }))
await user.click(screen.getByRole('button', { name: '下一题' }))
expect(screen.getByText(/1 \/ \d+/)).toBeVisible()
```

- [ ] **Step 2: Run tests and verify missing UI**

Run: `pnpm test -- tests/components/test-catalog.test.tsx tests/components/assessment-runner.test.tsx`

Expected: FAIL because assessment routes and components are absent.

- [ ] **Step 3: Implement catalog and runner states**

Include intro, consent/disclaimer, answering, resumed progress, result, restart, and clear-local-data states. Professional results expose a “share test link” action but not an entertainment-style severity card.

- [ ] **Step 4: Verify component and end-to-end tests**

Run: `pnpm test -- tests/components/test-catalog.test.tsx tests/components/assessment-runner.test.tsx && pnpm test:e2e -- tests/e2e/assessment-flow.spec.ts`

Expected: PASS.

- [ ] **Step 5: Commit milestone 2**

```bash
git add app/tests components/tests tests/components/test-catalog.test.tsx tests/components/assessment-runner.test.tsx tests/e2e/assessment-flow.spec.ts
git commit -m "feat: add privacy-first assessment experience"
```

---

## Milestone 3: Professional Self-Assessments and Safety

### Task 7: Add source manifests before adding professional questions

**Files:**
- Create: `content/assessments/professional/sources.ts`
- Create: `docs/assessments/phq-9.md`
- Create: `docs/assessments/gad-7.md`
- Create: `docs/assessments/rses.md`
- Create: `docs/assessments/asrs-6.md`
- Create: `docs/assessments/pbi.md`
- Create: `tests/content/professional-sources.test.ts`

**Interfaces:**
- Produces: `ProfessionalSourceManifest { slug, originalSourceUrl, chineseSource, rightsBasis, scoringReference, requiredCitation, reviewedAt }` for every professional definition.

- [ ] **Step 1: Write the manifest completeness test**

```ts
for (const slug of ['phq-9', 'gad-7', 'rses', 'asrs-6', 'pbi']) {
  const source = professionalSources[slug]
  expect(source.originalSourceUrl).toMatch(/^https:\/\//)
  expect(source.rightsBasis.length).toBeGreaterThan(20)
  expect(source.scoringReference.length).toBeGreaterThan(0)
}
```

- [ ] **Step 2: Run and verify failure**

Run: `pnpm test -- tests/content/professional-sources.test.ts`

Expected: FAIL because source manifests do not exist.

- [ ] **Step 3: Record exact source and rights evidence**

Use original publisher/developer sources only. If a Chinese wording or commercial-use right cannot be verified, mark that assessment `release: 'blocked'`; the registry must exclude blocked definitions from production.

- [ ] **Step 4: Run the completeness test**

Run: `pnpm test -- tests/content/professional-sources.test.ts`

Expected: PASS for complete manifests, while blocked items remain explicitly blocked.

- [ ] **Step 5: Commit source evidence**

```bash
git add content/assessments/professional/sources.ts docs/assessments tests/content/professional-sources.test.ts
git commit -m "docs: record professional assessment sources"
```

### Task 8: Implement cleared professional definitions and risk handling

**Files:**
- Create: `content/assessments/professional/phq-9.ts`
- Create: `content/assessments/professional/gad-7.ts`
- Create: `content/assessments/professional/rses.ts`
- Create: `content/assessments/professional/asrs-6.ts`
- Create: `content/assessments/professional/pbi.ts`
- Create: `components/tests/safety-notice.tsx`
- Create: `lib/assessments/safety.ts`
- Create: `tests/assessments/professional-scoring.test.ts`
- Create: `tests/components/safety-notice.test.tsx`

**Interfaces:**
- Produces: released professional definitions, `evaluateSafety(definition, answers): SafetyOutcome`, and `SafetyOutcome = { level: 'standard' | 'elevated' | 'urgent', message, resources }`.

- [ ] **Step 1: Write exact boundary and reverse-scoring tests from cited manuals**

```ts
const phqAnswers = (values: number[]) => Object.fromEntries(values.map((value, index) => [`q${index + 1}`, value]))
expect(scoreAssessment(phq9, phqAnswers([1, 1, 1, 1, 0, 0, 0, 0, 0])).band).toBe('minimal')
expect(scoreAssessment(phq9, phqAnswers([1, 1, 1, 1, 1, 0, 0, 0, 0])).band).toBe('mild')
expect(evaluateSafety(phq9, phqAnswers([0, 0, 0, 0, 0, 0, 0, 0, 1])).level).toBe('urgent')
```

- [ ] **Step 2: Run and verify definitions are missing**

Run: `pnpm test -- tests/assessments/professional-scoring.test.ts tests/components/safety-notice.test.tsx`

Expected: FAIL.

- [ ] **Step 3: Implement only definitions whose manifests are releasable**

Preserve official recall periods and response scales. Put Colorloops-written educational interpretation outside the copyrighted instrument text. Urgent safety notices render before recommendations and never behind a product modal.

- [ ] **Step 4: Run all assessment tests and build**

Run: `pnpm test -- tests/assessments tests/components/safety-notice.test.tsx && pnpm run build`

Expected: PASS; blocked assessments are absent from `/tests`.

- [ ] **Step 5: Commit milestone 3**

```bash
git add content/assessments/professional components/tests/safety-notice.tsx lib/assessments/safety.ts tests/assessments tests/components/safety-notice.test.tsx
git commit -m "feat: add cleared professional self-assessments"
```

---

## Milestone 4: Original Colorloops Explorations, Polish, and Release

### Task 9: Author and test the ten original explorations

**Files:**
- Create: `content/assessments/explorations/social-battery.ts`
- Create: `content/assessments/explorations/mood-weather.ts`
- Create: `content/assessments/explorations/inner-rhythm.ts`
- Create: `content/assessments/explorations/work-battery.ts`
- Create: `content/assessments/explorations/love-self.ts`
- Create: `content/assessments/explorations/intimacy-distance.ts`
- Create: `content/assessments/explorations/emotional-recovery.ts`
- Create: `content/assessments/explorations/life-occupation.ts`
- Create: `content/assessments/explorations/city-animal.ts`
- Create: `content/assessments/explorations/relationship-strategy.ts`
- Create: `tests/content/explorations.test.ts`

**Interfaces:**
- Produces: ten `AssessmentDefinition` objects with unique dimensions, balanced items, deterministic results, original result copy, and anonymous share metadata.

- [ ] **Step 1: Write structural and originality-guard tests**

```ts
expect(explorations).toHaveLength(10)
expect(new Set(explorations.map(item => item.slug)).size).toBe(10)
for (const item of explorations) {
  expect(item.kind).toBe('exploration')
  expect(item.questions.length).toBeGreaterThanOrEqual(8)
  expect(Object.keys(item.results).length).toBeGreaterThanOrEqual(3)
  expect(item.source.label).toBe('Colorloops original')
}
```

- [ ] **Step 2: Run and verify the ten definitions are absent**

Run: `pnpm test -- tests/content/explorations.test.ts`

Expected: FAIL.

- [ ] **Step 3: Author each assessment as an independent content review unit**

For each definition, document dimensions in a top-of-file comment, include both direct and reverse-keyed items where appropriate, ensure no result title stigmatizes the user, and avoid copyrighted film names, characters, dialogue, or plot references.

- [ ] **Step 4: Run content, scoring, and snapshot tests**

Run: `pnpm test -- tests/content/explorations.test.ts tests/assessments/score.test.ts`

Expected: PASS.

- [ ] **Step 5: Commit original content**

```bash
git add content/assessments/explorations tests/content/explorations.test.ts
git commit -m "feat: add Colorloops original explorations"
```

### Task 10: Complete responsive polish, accessibility, metadata, and release QA

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `app/page.tsx`
- Modify: `app/tests/page.tsx`
- Modify: `app/journal/page.tsx`
- Modify: `app/about/page.tsx`
- Create: `tests/e2e/accessibility-and-responsive.spec.ts`
- Create: `tests/e2e/share-metadata.spec.ts`
- Create: `docs/qa/2026-09-18-colorloops-brand-site-rebuild.md`

**Interfaces:**
- Consumes: all prior routes, content registries, and components.
- Produces: release-ready responsive site and QA evidence.

- [ ] **Step 1: Write release-level checks**

```ts
for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 1000 }]) {
  test(`homepage is usable at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.getByRole('heading', { name: '让心绪有颜色，让陪伴有回响。' })).toBeVisible()
    await expect(page.getByRole('link', { name: '免费开始使用' })).toBeVisible()
  })
}
```

- [ ] **Step 2: Run full verification and record failures**

Run: `pnpm test && pnpm lint && pnpm run build && pnpm test:e2e`

Expected: identify any remaining responsive, route, metadata, or interaction failures before release.

- [ ] **Step 3: Fix only observed release failures and complete manual checks**

Check 390px and 1440px layouts, keyboard-only navigation, reduced-motion mode, external companion links, no empty routes, no fake chat controls, local-result deletion, professional-result disclaimers, and anonymous share cards.

- [ ] **Step 4: Re-run the full release suite**

Run: `pnpm test && pnpm lint && pnpm run build && pnpm test:e2e`

Expected: all commands PASS.

- [ ] **Step 5: Write QA evidence and commit**

Record command results, tested viewports, known non-blocking limitations, and the external product URL in `docs/qa/2026-09-18-colorloops-brand-site-rebuild.md`.

```bash
git add app components content lib public tests docs/qa package.json pnpm-lock.yaml
git commit -m "feat: complete Colorloops brand site rebuild"
```

- [ ] **Step 6: Trigger the recorded phase-two reminder**

At handoff, explicitly remind the user that the first-release pages are complete and ask whether to begin planning or implementing the embedded ten-message AI trial. Do not start that phase without confirmation.

---

## Plan Self-Review

- Spec coverage: brand language, supplied logo, palette, companion, routes, navigation, homepage emotion response, assessment catalog, independent share links, local-only results, professional safety, ten original explorations, journal, about, accessibility, and phase-two reminder each map to a task above.
- Dependency order: brand shell precedes routes; assessment types precede UI; source manifests precede professional definitions; original definitions use the same scoring boundary; release QA runs last.
- Scope control: embedded AI chat, account sync, paid assessments, human consultation, community, and native apps remain excluded from first-release implementation.
