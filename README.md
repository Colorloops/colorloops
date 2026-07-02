# Colorloops Personal Site

彩色循环 Colorloops 的个人独立站源码，基于 Next.js、React、Framer Motion 和 Tailwind CSS。

## 本地开发

```bash
pnpm install
pnpm exec next dev --hostname 0.0.0.0 --port 3000
```

打开：

```text
http://localhost:3000
http://你的局域网IP:3000
```

当前本机局域网地址：

```text
http://192.168.0.103:3000
```

## 构建检查

```bash
CI=true pnpm run build
```

## 主要文件

```text
app/page.tsx                  # 页面区块组合
app/layout.tsx                # 元信息、字体、全局布局
app/globals.css               # 全局样式、动画、主题变量
components/nav.tsx            # 导航
components/hero.tsx           # 首屏粒子和循环视觉
components/about.tsx          # 个人介绍
components/featured-product.tsx # 主推 AI 电子伴侣
components/products.tsx       # 产品矩阵
components/projects.tsx       # 作品项目
components/resume.tsx         # 简历和技能
components/contact.tsx        # 联系入口
components/footer.tsx         # 页脚
```

## 设计方向

- 深色 Colorloops OS 风格
- 彩色循环轨道和粒子背景
- 多产品入口，未来可挂到同一个主域名下的子域名
- 兼顾个人简历、作品集和 AI 产品展示
