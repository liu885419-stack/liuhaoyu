"use client"

import { Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

export function SiteEasterEgg() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    console.info(
      [
        "Hi, 我是刘昊煜的个人官网。",
        "这里聚焦 AI 技术干货、前端开发教程与个人成长分享。",
        "合作与内容共创入口已预留，如需联动可前往页面底部联系区。",
      ].join("\n"),
    )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.shiftKey && event.key.toLowerCase() === "a") {
        setActive(true)
        window.setTimeout(() => setActive(false), 2400)
      }
    }

    window.addEventListener("keydown", onKeyDown)

    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/88 px-4 py-2 text-sm text-foreground shadow-[0_24px_60px_-36px_rgba(37,99,235,0.85)] backdrop-blur-xl transition-all duration-300",
        active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
      )}
      aria-live="polite"
      aria-hidden={!active}
    >
      <Sparkles className="h-4 w-4 text-primary" />
      <span>彩蛋已激活：灵感模式 ON</span>
    </div>
  )
}
