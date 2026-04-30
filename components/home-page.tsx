import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  BookMarked,
  Bot,
  BriefcaseBusiness,
  Code2,
  Compass,
  Github,
  Layers3,
  Lightbulb,
  Mail,
  MonitorSmartphone,
  PlayCircle,
  Radar,
  Sparkles,
  TimerReset,
  TrendingUp,
} from "lucide-react"

import { BackToTop } from "@/components/back-to-top"
import { ScrollProgress } from "@/components/scroll-progress"
import { SiteEasterEgg } from "@/components/site-easter-egg"
import { SiteNavigation } from "@/components/site-navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const capabilityCards = [
  {
    title: "品牌官网设计与开发",
    description: "从信息架构、视觉系统到前端落地一体化交付，建立高辨识度的个人品牌官网。",
    icon: MonitorSmartphone,
  },
  {
    title: "AI + 前端内容策划",
    description: "围绕 AI 工具链、工程实践和实战教程打造可持续更新的内容矩阵与栏目节奏。",
    icon: Bot,
  },
  {
    title: "设计工程化咨询",
    description: "统一设计语言、组件规范与性能标准，帮助内容型网站快速进入稳定迭代状态。",
    icon: Layers3,
  },
  {
    title: "产品体验升级",
    description: "用克制但有记忆点的交互细节提升转化、停留时长与品牌好感度。",
    icon: Compass,
  },
]

const portfolioItems = [
  {
    name: "AI 组件实验室",
    type: "前端设计作品",
    summary: "面向设计师与工程师的 AI 组件展示站，聚焦交互细节、组件状态表达与演示流畅度。",
    stack: ["Next.js", "TypeScript", "Motion", "Design Token"],
    highlights: ["动态筛选", "沉浸式预览", "低干扰动效"],
  },
  {
    name: "AI 工具导航专题页",
    type: "增长专题项目",
    summary: "围绕 AI 工具分类、使用场景与效率提升搭建专题页，兼顾内容检索与转化表现。",
    stack: ["App Router", "MDX", "Schema", "Edge Ready"],
    highlights: ["专题筛选", "长文阅读体验", "搜索友好"],
  },
]

const creatorSeries = [
  {
    title: "AI 技术干货",
    description: "拆解 AI 工具、提示词实践、工作流搭建与效率升级方法论。",
    metric: "每周更新",
    accent: "from-sky-500/30 via-primary/10 to-transparent",
  },
  {
    title: "前端开发教程",
    description: "覆盖组件设计、性能优化、工程化实践与实际项目复盘。",
    metric: "高频专题",
    accent: "from-violet-500/30 via-accent/10 to-transparent",
  },
  {
    title: "个人成长分享",
    description: "围绕职业成长、内容创作、学习方法与长期主义展开真诚表达。",
    metric: "长期栏目",
    accent: "from-cyan-500/30 via-teal-400/10 to-transparent",
  },
]

const articleItems = [
  {
    title: "如何把个人官网从作品墙升级为品牌资产",
    excerpt: "从定位、信息层级、CTA 到视觉记忆点，梳理个人品牌官网真正应该承担的价值。",
    meta: "品牌策略 / 8 分钟阅读",
  },
  {
    title: "AI 辅助前端开发的正确打开方式",
    excerpt: "不把 AI 当万能替代，而是把它纳入设计、编码、验证与复盘的完整工作流。",
    meta: "AI 工程 / 10 分钟阅读",
  },
  {
    title: "高质感网站设计的三个关键变量",
    excerpt: "配色克制、节奏清晰、动效有边界，往往比堆叠更多视觉元素更有效。",
    meta: "设计思考 / 6 分钟阅读",
  },
]

const timeline = [
  "持续深耕前端设计与产品体验，形成设计驱动开发的工作方式。",
  "围绕 AI 技术与前端工程输出知识内容，建立稳定的内容创作节奏。",
  "长期关注个人品牌与内容产品化，强调专业表达、温度沟通与可持续迭代。",
]

const socialEntrances = [
  { label: "B站主页", note: "视频更新与系列合集入口", href: "#creator" },
  { label: "GitHub", note: "项目源码与技术沉淀预留位", href: "#portfolio" },
  { label: "知乎 / 小红书", note: "图文内容与品牌传播预留位", href: "#articles" },
  { label: "商务合作", note: "合作说明、排期沟通与需求对接", href: "#contact" },
]

export function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "刘昊煜",
    jobTitle: "前端设计师、知识区UP主",
    description: "聚焦 AI 技术干货、前端开发教程与个人成长分享的个人品牌官网。",
    knowsAbout: ["AI技术", "前端开发", "个人成长", "设计工程化", "内容创作"],
    url: "https://liuhaoyu.dev",
  }

  return (
    <main className="relative overflow-x-hidden">
      <ScrollProgress />
      <SiteNavigation />

      <section id="hero" className="anchor-offset section-shell section-space pt-12 sm:pt-16">
        <div className="glass-card-strong hairline-grid relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-14">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-2 text-sm text-primary">
                <Sparkles className="h-4 w-4" />
                个人品牌官网 / Brand-led Portfolio
              </div>

              <div className="space-y-5">
                <p className="font-en text-sm uppercase tracking-[0.32em] text-muted-foreground">LIU HAOYU</p>
                <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
                  刘昊煜
                  <span className="mt-2 block text-gradient">前端设计师 × 知识区UP主</span>
                </h1>
                <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                  聚焦 <span className="font-semibold text-foreground">AI 技术干货</span>、
                  <span className="font-semibold text-foreground">前端开发教程</span> 与
                  <span className="font-semibold text-foreground">个人成长分享</span>，用更高级的视觉表达、
                  更友好的交互体验和更清晰的内容结构，把专业能力转化为可持续积累的品牌资产。
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-primary px-6 text-primary-foreground shadow-[0_20px_60px_-32px_rgba(37,99,235,0.85)] hover:bg-primary/90"
                >
                  <Link href="#portfolio">
                    查看作品集
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-border/80 bg-background/70 px-6">
                  <Link href="#creator">
                    关注 UP 主内容
                    <PlayCircle className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { value: "1+", label: "年设计与开发经验" },
                  { value: "AI / FE", label: "核心内容赛道" },
                  { value: "Brand First", label: "官网升级方法论" },
                ].map((item) => (
                  <div key={item.label} className="rounded-[24px] border border-border/70 bg-background/50 p-4">
                    <div className="text-2xl font-black text-foreground">{item.value}</div>
                    <div className="mt-1 text-sm leading-6 text-muted-foreground">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="glass-card relative overflow-hidden p-6 sm:p-8">
                <div className="absolute -right-14 -top-14 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
                <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-accent/18 blur-3xl" />

                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="font-en text-xs uppercase tracking-[0.3em] text-muted-foreground">SIGNATURE FRAME</p>
                    <p className="mt-2 text-lg font-semibold">把专业输出做成有温度的数字名片</p>
                  </div>
                  <div className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs text-primary">
                    可持续更新
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[28px] border border-border/70 bg-gradient-to-br from-primary/16 via-background to-accent/14 p-5">
                  <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Radar className="h-4 w-4 text-primary" />
                      品牌识别面板
                    </span>
                    <span>Dark / Light Ready</span>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[24px] border border-primary/15 bg-background/75 p-4">
                      <div className="text-sm text-muted-foreground">核心身份</div>
                      <div className="mt-2 text-xl font-bold">前端设计师 / 知识区UP主</div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[24px] border border-border/70 bg-background/75 p-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Code2 className="h-5 w-5" />
                        </div>
                        <div className="mt-3 text-lg font-semibold">前端设计</div>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">强调结构清晰、质感统一与高性能实现。</p>
                      </div>
                      <div className="rounded-[24px] border border-border/70 bg-background/75 p-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                          <BookMarked className="h-5 w-5" />
                        </div>
                        <div className="mt-3 text-lg font-semibold">内容表达</div>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">用系统化内容沉淀长期价值与品牌信任。</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted-foreground">
                  {["AI Workflows", "Design Engineering", "Content Strategy", "Performance First"].map((tag) => (
                    <span key={tag} className="rounded-full border border-border/70 px-3 py-2">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="技术与内容标签" className="section-shell pb-4">
        <div className="glass-card overflow-hidden px-0 py-0">
          <div className="animate-marquee flex min-w-max items-center gap-3 py-4">
            {[...Array(2)].flatMap((_, groupIndex) =>
              [
                "Next.js",
                "TypeScript",
                "Design Token",
                "AI Workflow",
                "B 站内容策划",
                "Motion Design",
                "SEO",
                "Brand Strategy",
                "Performance",
              ].map((item, index) => (
                <span
                  key={`${groupIndex}-${index}-${item}`}
                  className="mx-2 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-4 py-2 text-sm text-muted-foreground"
                >
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {item}
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      <section id="about" className="anchor-offset section-shell section-space">
        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="glass-card relative overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-cyan-400" />
            <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-[28px] border border-border/70 bg-gradient-to-br from-primary/14 via-background to-accent/12">
              <Image
                src="/4467694da9010de382436c91eb8f7d51.jpg"
                alt="刘昊煜个人形象"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 320px, 360px"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/55 to-transparent p-6">
                <p className="text-sm text-muted-foreground">前端设计师 / 知识区UP主</p>
                <p className="mt-2 text-xl font-semibold">把设计感、信息效率与内容表达做在同一张首页里</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 sm:p-8 lg:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-4 py-2 text-sm text-primary">
              <BadgeCheck className="h-4 w-4" />
              关于我
            </div>
            <h2 className="mt-6 text-3xl font-black sm:text-4xl">既做前端设计，也做持续输出的内容品牌</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              我更关注网站为什么被记住，而不仅仅是它是否能被打开。对刘昊煜来说，官网不仅是展示履历的静态页面，更是承接
              <span className="font-semibold text-foreground">作品能力、内容影响力与合作信任</span> 的数字主场。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "擅长领域",
                  content: "前端交互设计、官网品牌升级、设计工程化、AI 产品表达",
                },
                {
                  title: "个人理念",
                  content: "高级感来自节奏、留白与边界感，而不是堆叠更多视觉噪音。",
                },
                {
                  title: "内容方法",
                  content: "用专题化输出沉淀认知，把零散经验组织成可复用的知识体系。",
                },
                {
                  title: "合作方向",
                  content: "个人品牌站、内容型官网、AI 工具展示页、技术内容包装升级。",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[24px] border border-border/70 bg-background/55 p-5">
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                  <p className="mt-3 text-sm leading-7 text-foreground">{item.content}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3">
              {timeline.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-[22px] border border-border/70 bg-background/45 px-4 py-4">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
                  <p className="text-sm leading-7 text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="anchor-offset section-shell section-space pt-0">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en text-sm uppercase tracking-[0.3em] text-primary/75">Core Capability</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">把视觉表达、产品思维与前端工程真正打通</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            保留原 Demo 的分区结构，但将每个版块升级为更贴合个人 IP 场景的内容表达与交互路径。
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {capabilityCards.map((item) => {
            const Icon = item.icon

            return (
              <article key={item.title} className="glass-card group p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/30">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section id="portfolio" className="anchor-offset section-shell section-space pt-0">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-en text-sm uppercase tracking-[0.3em] text-primary/75">Selected Work</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">作品集专区</h2>
          </div>
          <div className="rounded-full border border-border/70 bg-background/60 px-4 py-2 text-sm text-muted-foreground">
            支持按方向分类扩展：品牌官网 / 内容专题 / 技术实验
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <article key={item.name} className="glass-card overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30">
              <div
                className={`relative overflow-hidden rounded-[28px] border border-border/70 bg-gradient-to-br p-5 ${
                  index === 0
                    ? "from-primary/20 via-background to-cyan-400/10"
                    : index === 1
                      ? "from-accent/18 via-background to-primary/10"
                      : "from-teal-400/16 via-background to-primary/12"
                }`}
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <span>{item.type}</span>
                  <span>Case 0{index + 1}</span>
                </div>
                <div className="mt-10 rounded-[24px] border border-border/70 bg-background/70 p-4">
                  <div className="grid gap-3">
                    {item.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center justify-between rounded-2xl border border-border/70 px-3 py-2 text-sm">
                        <span>{highlight}</span>
                        <ArrowRight className="h-4 w-4 text-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-2xl font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tag) => (
                    <span key={tag} className="rounded-full border border-border/70 px-3 py-2 text-xs text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="#contact">获取在线预览</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full border-border/80 bg-background/60">
                    <Link href="#contact">获取源码说明</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="creator" className="anchor-offset section-shell section-space pt-0">
        <div className="glass-card-strong p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-en text-sm uppercase tracking-[0.3em] text-primary/75">Creator Matrix</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">UP 主内容专区</h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              以 AI 技术、前端开发、个人成长三条内容赛道构建长期更新的品牌内容矩阵，兼顾专业度与亲和力。
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {creatorSeries.map((item) => (
              <article key={item.title} className="relative overflow-hidden rounded-[30px] border border-border/70 bg-background/60 p-6">
                <div className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-r ${item.accent}`} />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-3 py-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
                    <PlayCircle className="h-4 w-4 text-primary" />
                    {item.metric}
                  </div>
                  <h3 className="mt-16 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.description}</p>
                  <div className="mt-6 flex items-center gap-2 text-sm text-primary">
                    <TrendingUp className="h-4 w-4" />
                    适合延展为最新视频、热门合集、爆款专题三种卡片维度
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-4 rounded-[28px] border border-border/70 bg-background/55 p-5 sm:grid-cols-3">
            {[
              "最新视频位：适合接入封面、标题、简介与平台跳转",
              "热门合集位：适合沉淀系列教程与专题策划",
              "爆款内容位：适合承接高传播内容与活动联动",
            ].map((item) => (
              <div key={item} className="rounded-[22px] border border-border/70 bg-background/65 px-4 py-4 text-sm leading-7 text-muted-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="articles" className="anchor-offset section-shell section-space pt-0">
        <div className="mx-auto max-w-3xl">
          <aside className="glass-card p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">内容运营建议位</h3>
            <div className="mt-6 grid gap-4">
              {[
                { title: "分类筛选", text: "建议接入 AI 技术、前端开发、个人成长三级分类，并支持标签过滤。" },
                { title: "阅读指标", text: "为文章预留发布时间、阅读量、推荐标签等信息，增强内容可信度。" },
                { title: "长文体验", text: "正文页建议延续当前双主题体系，统一代码块、引用、目录与分享组件。" },
              ].map((item) => (
                <div key={item.title} className="rounded-[24px] border border-border/70 bg-background/55 p-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold">{item.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[24px] border border-dashed border-primary/35 bg-primary/6 p-5">
              <div className="text-sm text-muted-foreground">内容订阅接入位</div>
              <p className="mt-2 text-sm leading-7 text-foreground">
                当前保留订阅表单与统计脚本接入点，后续可直接挂载邮件服务、埋点系统或 CRM 工具。
              </p>
              <div className="mt-4 flex gap-3">
                <Input aria-label="内容订阅邮箱预留输入框" placeholder="your@email.com" className="h-11 rounded-full bg-background/70" />
                <Button type="button" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  预留按钮
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="growth" className="anchor-offset section-shell section-space pt-0">
        <div className="mx-auto max-w-4xl">
          <div className="glass-card p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: TimerReset,
                  title: "响应式体验",
                  text: "PC、平板、手机三档布局统一，按钮、间距与字体按 8px 栅格节奏调整。",
                },
                {
                  icon: BriefcaseBusiness,
                  title: "商业转化",
                  text: "强化 CTA、合作路径与社交入口，帮助网站真正承接品牌合作线索。",
                },
                {
                  icon: Radar,
                  title: "SEO 与可访问性",
                  text: "加入语义化结构、元信息、键盘可访问交互与更稳妥的对比度控制。",
                },
                {
                  icon: Github,
                  title: "工程化迭代",
                  text: "保留组件化开发方式，便于后续接入真实数据、CMS、埋点与统计工具。",
                },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <article key={item.title} className="rounded-[24px] border border-border/70 bg-background/55 p-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="anchor-offset section-shell section-space pt-0">
        <div className="glass-card-strong p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <p className="font-en text-sm uppercase tracking-[0.3em] text-primary/75">Collaboration</p>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">合作与联系方式专区</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
                这里预留了全平台社交入口、商务合作说明与邀约承接路径。上线时只需替换为真实账号链接、邮箱地址与备案信息，即可直接投入使用。
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  {
                    title: "商务合作说明",
                    text: "适合内容联动、技术分享、品牌官网升级、专题页设计与前端体验优化。",
                  },
                  {
                    title: "沟通建议",
                    text: "建议优先补齐 B站、GitHub、知乎、小红书、邮箱与微信商务入口的真实链接。",
                  },
                  {
                    title: "合规预留",
                    text: "页脚已预留 ICP 备案号、统计脚本与客服工具接入位置，便于生产部署。",
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-[24px] border border-border/70 bg-background/55 p-5">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {socialEntrances.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group rounded-[26px] border border-border/70 bg-background/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-background/72"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-semibold">{item.label}</div>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.note}</p>
                    </div>
                    <MoveRightMark />
                  </div>
                </Link>
              ))}

              <div className="rounded-[28px] border border-dashed border-primary/35 bg-primary/6 p-5">
                <div className="inline-flex items-center gap-2 text-sm text-primary">
                  <Mail className="h-4 w-4" />
                  联系信息预留位
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  建议上线前补充真实合作邮箱、媒体合作说明与自动回复文案，让站点从展示页升级为真正可运营的品牌阵地。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="section-shell pb-10">
        <div className="glass-card flex flex-col gap-6 px-6 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold">刘昊煜</p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              用设计思维做前端，用内容表达做品牌。这个首页既能展示专业能力，也能承接长期内容影响力。
            </p>
          </div>
          <div className="text-sm leading-7 text-muted-foreground">
            <p>Copyright © {new Date().getFullYear()} 刘昊煜. All rights reserved.</p>
            <p>ICP备案号预留位：上线时替换为真实备案信息与跳转链接。</p>
          </div>
        </div>
      </footer>

      <BackToTop />
      <SiteEasterEgg />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </main>
  )
}

function MoveRightMark() {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/70 text-primary transition duration-300 group-hover:translate-x-0.5">
      <ArrowRight className="h-5 w-5" />
    </span>
  )
}
