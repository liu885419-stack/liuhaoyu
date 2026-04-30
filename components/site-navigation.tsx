"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "首页", href: "#hero" },
  { label: "关于我", href: "#about" },
  { label: "作品集", href: "#portfolio" },
  { label: "UP主内容", href: "#creator" },
  { label: "文章", href: "#articles" },
  { label: "联系合作", href: "#contact" },
]

export function SiteNavigation() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        className={cn(
          "mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-border/70 px-4 py-3 transition-all duration-300 sm:px-5",
          scrolled
            ? "bg-background/82 shadow-[0_20px_60px_-36px_rgba(37,99,235,0.8)] backdrop-blur-xl"
            : "bg-background/60 backdrop-blur-md",
        )}
        aria-label="主导航"
      >
        <Link href="#hero" className="group inline-flex items-center gap-3" aria-label="返回首页">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 text-sm font-semibold text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
            LH
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold tracking-[0.18em] text-primary/80">LIU HAOYU</span>
            <span className="block text-sm text-muted-foreground">前端设计师 / 知识区UP主</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition duration-300 hover:bg-primary/10 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            asChild
            className="hidden rounded-full bg-primary px-5 text-primary-foreground shadow-[0_16px_40px_-24px_rgba(37,99,235,0.9)] hover:bg-primary/90 sm:inline-flex"
          >
            <Link href="#portfolio">查看作品集</Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-card/70 lg:hidden"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "mx-auto mt-3 w-full max-w-7xl overflow-hidden rounded-[28px] border border-border/70 bg-background/90 backdrop-blur-xl transition-all duration-300 lg:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="flex flex-col gap-2 p-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-foreground transition duration-300 hover:bg-primary/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="mt-2 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="#contact" onClick={() => setOpen(false)}>
              发起合作咨询
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
