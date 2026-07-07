# Colorloops Website Development Confirmation v1.0

Last updated: 2026-07-07

This document is the baseline for the first development version of the Colorloops website. Future product, content, design, and technical changes should update this document or add a dated iteration note instead of living only in chat history.

## 1. Project Positioning

Colorloops is an independent product studio and experimental product brand. The website should first read as a company/product studio website, while keeping a clear personal entrance for hiring and portfolio review.

Public identity:

- Brand: Colorloops
- Public personal name: Raina Li
- Do not expose the real legal name on the homepage.
- Do not show the phone number directly on public web pages.
- Full private contact details may remain inside the downloadable resume PDF.

Homepage headline direction:

- English: Colorloops builds thoughtful digital products for real human needs.
- Chinese: Colorloops 打造面向真实需求的数字产品。

Homepage supporting copy:

- English: An independent product studio by Raina Li, exploring AI companionship, psychology, education, and career tools.
- Chinese: 一个由 Raina Li 创建的独立产品工作室，探索 AI 陪伴、心理学、教育选择与职业发展工具。

Language requirement:

- Chinese is the default language.
- English must be a full translation, not a partial homepage-only translation.

## 2. Audience And Entrances

The site has two primary entrances:

- Products / 产品: for consumer users who want to understand Colorloops products.
- About Raina / 个人简历: for recruiters and collaborators who want to evaluate Raina Li's skills, experience, and product work.

Recruiters may also view the product area as portfolio proof. Consumer users should not be forced through resume-style content before seeing product information.

## 3. First-Version Page Scope

The first version should stay lightweight:

- Home: brand launch moment, core positioning, two entrances, featured product signal.
- Products: product matrix.
- Momu product detail: AI companion project concept, current status, future entry placeholder.
- About / Resume: public web resume emphasizing strengths and experience without exposing private details.
- Contact: email, GitHub, WeChat QR code, resume download entry.
- Privacy Policy: simple initial page, suitable as a placeholder for later launch.
- Terms of Service: simple initial page, suitable as a placeholder for later launch.

## 4. Core Product

The AI companion project is temporarily named:

- English name: Momu
- Chinese name: 默沐
- Category: AI Companion / AI 陪伴
- Status: Now Building / 开发中
- English one-liner: A quiet AI companion for everyday thoughts.
- Chinese one-liner: 一个安静陪伴你整理日常想法的 AI 伙伴。

Naming note:

Momu / 默沐 is a temporary project name for the first version. Before commercial launch, run checks for trademark availability, domain availability, App Store and mini-program name collisions, public account name collisions, and similar AI product conflicts.

## 5. Product Matrix

Use a consistent structure: English name + Chinese name + category + status.

- Momu / 默沐: AI Companion / AI 陪伴, Now Building / 开发中
- Mind Lab / 心理实验室: Psychology Tools / 心理学工具, Planned / 计划中
- Story Loop / 故事回环: Story & Fandom / 故事与内容, In Lab / 实验中
- Major Compass / 专业罗盘: Major Finder / 专业选择, Planned / 计划中
- Career Path / 职业路径: Career Navigator / 就业指导, Planned / 计划中

Product entry behavior for v1:

- No real product links yet.
- Use Coming Soon, Request Access, or View Concept style actions.
- Reserve future positions for login, payment, purchase, and product launch links.

## 6. Confirmed Assets

Generated project assets:

- Full transparent logo for light backgrounds: `/public/assets/colorloops-logo-transparent.png`
- Full transparent logo for dark backgrounds: `/public/assets/colorloops-logo-transparent-light.png`
- Transparent mark-only logo: `/public/assets/colorloops-mark-transparent.png`
- Raina WeChat QR code: `/public/assets/raina-wechat.jpg`
- Downloadable full resume PDF: `/public/assets/raina-li-resume.pdf`

Source materials:

- Original Colorloops logo source: `/Users/dger/Downloads/colorloops-logo.jpg`
- Resume PDF source: `/Users/dger/Downloads/李小港 - 6年经验 - 18989457705.pdf`
- Current WeChat QR source: `/Users/dger/Downloads/Raina微信.jpg`

Asset notes:

- The transparent logo files are generated from a JPG source, not a true vector master.
- For production polish, obtain or recreate a proper SVG/transparent high-resolution master when available.
- Use the light wordmark logo on the current dark cinematic site background.
- Use the mark-only logo for compact navigation, favicon exploration, loading states, or decorative brand moments.
- The resume PDF should be replaceable in future updates. Keep the public path stable as `/public/assets/raina-li-resume.pdf` so the website download link does not need to change when the file is updated.

## 7. Privacy And Contact Rules

Public web pages may show:

- Email: `597801909@qq.com`
- GitHub: `https://github.com/rainahub`
- WeChat QR code
- Resume PDF download entry

Public web pages should not directly show:

- Phone number
- Real legal name on the homepage
- Detailed personal contact fields from the resume PDF

The original resume PDF should be provided directly as a download. The phone number and private identity details can remain inside the downloadable full resume PDF for recruiters who intentionally request deeper contact details. The web resume page should show public professional content, strengths, work history, projects, education, and skills, but should avoid displaying private personal information directly on the page.

## 8. Functional Scope

Build in v1:

- Chinese and English content, with Chinese as the default.
- Full English translation for all public-facing site content.
- Mobile responsive layout.
- Basic SEO metadata.
- Contact form UI and basic client-side validation.
- Product entry placeholders.
- Resume PDF download entry.
- Simple Privacy Policy and Terms of Service pages.

Do not build in v1:

- Login system
- Real payment
- Order system
- Admin dashboard
- Database
- Real product jump links
- Real contact form submission
- ICP display, unless deploying to a mainland China server

## 9. Technical Direction

Recommended stack:

- Next.js + React
- TypeScript
- CSS Modules or Tailwind, following the current project implementation
- Static content configuration for products, profile content, and bilingual copy
- Public assets under `/public/assets`
- Keep the resume PDF path stable so updating the PDF is a file replacement task, not a code change.

Reasoning:

Next.js fits the planned multi-page structure, SEO needs, bilingual content, future product detail pages, and future payment/product expansion better than a plain static Vite app.

## 10. Compliance Strategy

For local development and non-commercial preview:

- Keep Privacy Policy and Terms pages simple.
- Do not connect real payments.
- Do not collect sensitive personal information.
- Do not add cookie tracking.
- Do not show ICP information.

Before commercial deployment:

- Add ICP and public security filing information if required.
- Expand Privacy Policy.
- Expand Terms of Service.
- Add payment terms.
- Add cookie notice if tracking/cookies are introduced.
- Add data collection disclosures for forms.
- Add AI companion disclaimers.
- Avoid claims around medical treatment or curing psychological conditions.

## 11. Design Standard

Follow the confirmed design direction in `docs/colorloops-design-brief.md`.

The first viewport should feel like a premium AI product studio, not a personal resume site or enterprise dashboard.

Implementation priorities:

- Preserve the confirmed dark cinematic Colorloops identity.
- Keep the hero focused on Colorloops as a brand.
- Keep the personal entrance visible but secondary.
- Desktop should closely match the confirmed design.
- Mobile may adapt layout responsively while preserving hierarchy and readability.

## 12. First-Version Acceptance Criteria

The first version is considered complete when:

- The site runs locally.
- The site can be deployed to a free platform.
- Home, Products, Momu detail, About/Resume, Contact, Privacy, and Terms are available.
- Chinese and English content can be switched or otherwise presented clearly, with complete English coverage.
- Mobile layout is complete.
- Basic SEO is implemented.
- Contact UI is interactive and validates input, but does not submit data in v1.
- Contact assets and resume download entry are usable.
- Homepage does not expose the real legal name or phone number.

## 13. Iteration Policy

Future changes should be handled in one of these ways:

- Update this document when the baseline requirement changes.
- Add a dated note under the iteration log when a new requirement is accepted.
- Mark requirements as Deferred when they are intentionally postponed.
- Mark requirements as Removed when they are intentionally abandoned.

When later development conflicts with this document, prefer the latest accepted requirement note. Do not silently overwrite v1 decisions without recording why.

## 14. Iteration Log

### 2026-07-07

- Confirmed dual-positioning site: Colorloops product studio plus Raina Li hiring/portfolio entrance.
- Confirmed public identity uses Raina Li, not the real legal name on homepage.
- Confirmed AI companion temporary name: Momu / 默沐.
- Confirmed phone number is not directly shown on public web pages.
- Confirmed new WeChat QR code uses Raina identity.
- Generated transparent Colorloops logo assets from the JPG source.
- Confirmed public email: `597801909@qq.com`.
- Confirmed GitHub profile: `https://github.com/rainahub`.
- Confirmed original resume PDF should be stored in project assets and offered as a direct download.
- Confirmed the web resume page may show professional content from the PDF, but should not directly show private personal information.
- Confirmed bilingual content requires complete English translation.
- Confirmed the contact form in v1 only needs UI and validation, not real submission.
