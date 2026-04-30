# 刘昊煜个人品牌官网

基于原有 Next.js Demo 进行品牌化升级，围绕「前端设计师 + 知识区UP主」双重身份，重构为可直接落地部署的个人品牌官网。站点聚焦 AI 技术干货、前端开发教程与个人成长分享，兼顾作品展示、内容承接、合作转化与长期运营。

## 项目特点

- 全站中文化表达，强化刘昊煜个人品牌定位
- 深色 / 浅色双主题切换，配色对比度兼顾可读性与质感
- 单页分区式信息架构，覆盖 Hero、关于我、作品集、UP主内容、文章、合作入口与页脚
- 轻量动效体系，包含固定导航、滚动进度条、回到顶部与彩蛋交互
- SEO 与生产部署友好，已补充语义化元信息与结构化数据

## 技术栈

- `Next.js 15`
- `React 19`
- `TypeScript`
- `Tailwind CSS 4`
- `next-themes`
- `lucide-react`

## 快速启动

1. 安装依赖

```bash
npx --yes pnpm install
```

2. 本地开发

```bash
npx --yes pnpm dev
```

3. 生产构建

```bash
npx --yes pnpm build
```

4. 启动生产服务

```bash
npx --yes pnpm start
```

默认访问地址为 [http://localhost:3000](http://localhost:3000)。

## 目录说明

- `app/`：App Router 入口、布局、全局样式
- `components/home-page.tsx`：新版首页主体内容与模块结构
- `components/site-navigation.tsx`：导航、移动端菜单与主题切换入口
- `components/scroll-progress.tsx`：页面滚动进度条
- `components/back-to-top.tsx`：回到顶部按钮
- `components/site-easter-egg.tsx`：控制台问候与快捷键彩蛋
- `components/theme-toggle.tsx`：深浅色切换按钮

## 上线前需要替换的信息

- 真实社交平台链接：B站、GitHub、知乎、小红书等
- 真实商务邮箱、合作方式与客服工具接入地址
- ICP 备案号与备案跳转链接
- 统计脚本、埋点系统与内容订阅服务

## 设计与改版文档

- 设计规范与 Figma 二次修改说明：`docs/site-redesign-spec.md`

## 部署建议

- 推荐优先部署到 Vercel
- 如果使用国内服务器，请同步配置备案信息、域名 HTTPS 与统计脚本
- 上线前建议将作品集、内容区与合作入口替换为真实数据源，后续可继续接入 CMS 或 Headless API
