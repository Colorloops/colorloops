# Colorloops 彩绪品牌官网

Next.js 静态导出的首版品牌站：情绪入口、10 个原创探索、心绪杂志与关于彩绪。测评记录保存在当前浏览器，可由用户清除。专业量表尚未发布，站内 AI 对话属于后续阶段。

## 本地运行与验证

```bash
pnpm install
pnpm dev
pnpm test
pnpm lint
pnpm exec tsc --noEmit
pnpm run build
pnpm test:e2e
```

本地开发地址为 `http://localhost:3000`，构建产物在 `out/`。浏览器测试需要 Chromium 及允许启动本地服务；测试自己启动 3000 和 3101 端口，请先停止占用这些端口的预览。

## 部署配置

复制 `.env.example` 为 `.env.local`，或在部署平台设置环境变量，然后重新构建：

- `NEXT_PUBLIC_SITE_URL`：真实官网的完整 HTTP(S) origin（协议和域名，不带路径、查询参数、片段或用户名密码）。它优先于部署平台的 `VERCEL_URL`；若只有 `VERCEL_URL`，会以 HTTPS 解析该部署域名。两者均未配置时仅为本地预览回退到 `http://localhost:3000`。不要把该回退作为正式网站地址；生产域名尚未指定。
- `NEXT_PUBLIC_COMPANION_URL`：真实 AI 情绪陪伴产品页地址。此项仍待提供；留空或无效时所有陪伴入口保持禁用并提示尚未开放。配置真实地址后，入口会直接跳转到该产品页。公开前需验证产品页可访问及其注册或购买流程。

环境变量在静态构建时生效，修改后必须重新构建。浏览器自动化使用保留测试域名 `https://release.example.test` 验证 canonical、分享 URL 和图片地址，不代表生产域名。

## 首版范围

- `/`、`/tests`、10 个 `/tests/[slug]`、`/journal`、4 篇 `/journal/[slug]`、`/about`。
- 本机探索记录、主动清除、无个人资料和逐题答案的匿名 SVG 分享卡。
- 专业量表来源审查见 `docs/assessments/`；PHQ-9、GAD-7、RSES、ASRS-6、PBI 均未上线。
- 第二阶段 10 次站内 AI 对话仅保留说明区域，没有输入框、发送按钮或模拟回复。首版交付后另行确认是否启动。

发布证据与限制见 [QA 记录](docs/qa/2026-09-18-colorloops-brand-site-rebuild.md)。
