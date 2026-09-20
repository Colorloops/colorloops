# Colorloops 首版发布 QA

验收日期：2026-09-19。范围：品牌首页、探索测试、心绪杂志、关于页面。未发布到外部环境。

## 最终验证证据

| 检查 | 结果 |
| --- | --- |
| `pnpm test` | PASS：15 个文件，99 项测试 |
| `pnpm lint` | PASS，无 lint 诊断；已删除过时的组件排除项 |
| `pnpm exec tsc --noEmit` | PASS，完整仓库类型检查 |
| `pnpm run build` | PASS，已恢复构建时类型检查；未配置环境变量时使用已确认的正式域名 |
| `NEXT_PUBLIC_SITE_URL=https://colorloops.app NEXT_PUBLIC_COMPANION_URL=https://ai.colorloops.app pnpm run build` | PASS；30 个生成项包含 18 个内容页及分享图片、404 等；陪伴入口指向正式 AI 产品 |
| `pnpm test:e2e` | PASS：18 项 Chromium 浏览器测试，59.8 秒 |
| `git diff --check` | PASS |
| 静态导出额外核验 | 18 个内容 HTML 均含测试域名 canonical，无 localhost 元信息；5 个专业量表页面均未导出 |

正式官网、AI 产品和创造者页面已分别确认为 `colorloops.app`、`ai.colorloops.app` 和 `me.colorloops.app`。

## 已验证的行为

- 390 × 844 和 1440 × 1000：全部 18 个内容路由返回 200，正文非空，单一主标题，无页面横向溢出。首页和杂志页另有全页截图并已目视检查：移动端堆叠、桌面列布局、导航、文字及卡片没有裁切或重叠。
- 键盘操作：首个 Tab 到“跳至正文”，焦点有可见描边；Enter 将焦点移到正文。移动菜单可用 Enter 打开，Tab 到站内导航，Escape 关闭并归还焦点。
- 系统减少动态效果开启时，伙伴动画时长被压缩，页面核心内容仍可操作。
- 原有导航测试覆盖 `/tests`、`/journal`、`/about`；响应式检查覆盖 10 个探索详情及 4 篇文章。
- 10 个真实探索均完成答题、保存到本机、刷新后重新打开结果、主动删除；删除后实际 localStorage 对应记录为 null。
- 10 个真实探索的匿名 SVG 含探索标题和非诊断提示，不包含题目、答案字段、得分、姓名或保存时间。测试分享链接只含测试路径，不携带个人结果。另验证示例分享卡可实际下载。
- 全部内容页 canonical 和分享图片使用配置的非 localhost origin，图片请求返回 200 及 image 类型；探索详情分享 URL、Twitter 卡片类型正确。
- PHQ-9、GAD-7、RSES、ASRS-6、PBI 不在发布注册表和目录链接中，静态生成参数及最终导出均不包含这些详情或结果页面。本次没有已发布的专业结果页，因此未伪造“专业结果页验收通过”。专业安全结果组件仅有明确标记的合成测试夹具覆盖。
- 所有陪伴入口指向 `https://ai.colorloops.app`，没有虚假聊天输入框。第二阶段“未来的 10 次轻体验”区域仍明确写着尚未开放。

## 本次修复

- 完整类型检查发现旧产品矩阵图标类型错误及首页测试不支持的 `exact` 参数。删除已无引用的旧产品、个人联系、项目、简历和 WebGL 组件，移除相应 lint 忽略，修正测试参数。这些旧组件可从 Git 历史恢复。
- 恢复生产构建中的 TypeScript 检查，避免发布时跳过错误。
- 新增 `NEXT_PUBLIC_SITE_URL` / `VERCEL_URL` 的 origin 校验和 `metadataBase`，补齐首页、关于、杂志列表及文章 canonical。非法协议、凭据、路径、查询、片段或无效地址会明确报错。
- 静态动态路由限制为已生成参数；未发布量表不会进入生产静态导出。
- 陪伴产品地址除协议与格式外也拒绝内嵌用户名或密码；无效配置继续呈现禁用状态，避免把凭据暴露在公开链接中。
- 声明页面平滑滚动行为；导航 Logo 提前加载以消除观察到的开发提示。

## 部署配置与限制

正式部署建议显式设置 `NEXT_PUBLIC_SITE_URL=https://colorloops.app` 与 `NEXT_PUBLIC_COMPANION_URL=https://ai.colorloops.app`，并在设置后重新构建。代码在缺少环境变量时也会使用这两个已确认的正式地址。

1. `NEXT_PUBLIC_SITE_URL`：正式官网 origin 为 `https://colorloops.app`。构建逻辑仍支持用 `VERCEL_URL` 生成临时部署预览；所有来源均经过校验。
2. `NEXT_PUBLIC_COMPANION_URL`：正式 AI 情绪陪伴产品为 `https://ai.colorloops.app`。发布前仍需人工检查真实产品页及注册或购买流程。
3. 创造者独立页面为 `https://me.colorloops.app`；品牌站只保留此入口，不再提供简历文件或下载链接。
4. 专业量表均保持 blocked。中文版本、权利及安全发布条件见 `docs/assessments/`；未批准前不加入注册表。
5. 本次浏览器验收使用 Chromium 桌面模拟移动视口，未覆盖真机 Safari、完整屏幕阅读器或外部平台真实分享预览，不等同于完整 WCAG 审计。
6. 仍有不阻断验证的工具提示：嵌套 worktree 的多个锁文件导致 Next 自动推断 workspace root；Vite 提示未来原生配置加载及 tsconfig-paths 插件迁移；运行器的 NO_COLOR/FORCE_COLOR 提示。

## 截图

截图来自上述浏览器验收的开发预览；角落中的 Next 开发指示器不属于生产页面。

- [首页 390px](images/home-390.png)
- [首页 1440px](images/home-1440.png)
- [杂志 390px](images/journal-390.png)
- [杂志 1440px](images/journal-1440.png)

## 首版交付提醒

在首版交付时提醒用户：页面和探索体验已完成，是否开始规划或实现官网内“10 次免费对话体验”？第二阶段需要无需注册、允许 10 条用户消息，在第 10 条完整回复后切换只读，并引导注册或购买。本次仅保留说明占位，未启动第二阶段。
