import type React from "react"
import type { Metadata } from "next"
import { Inter, Noto_Sans_SC } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"

import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  variable: "--font-noto-sc",
  weight: ["400", "500", "700", "900"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://liuhaoyu.dev"),
  title: {
    default: "刘昊煜 | 前端设计师与知识区UP主",
    template: "%s | 刘昊煜",
  },
  description:
    "刘昊煜的个人品牌官网，聚焦 AI 技术干货、前端开发教程与个人成长分享，展示作品案例、内容矩阵与合作方式。",
  keywords: ["刘昊煜", "前端设计师", "知识区UP主", "AI技术", "前端开发", "个人品牌官网"],
  applicationName: "刘昊煜个人品牌官网",
  authors: [{ name: "刘昊煜" }],
  creator: "刘昊煜",
  publisher: "刘昊煜",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "刘昊煜 | 前端设计师与知识区UP主",
    description:
      "聚焦 AI 技术干货、前端开发教程与个人成长分享，兼具专业度、内容力与个人品牌辨识度。",
    url: "/",
    siteName: "刘昊煜个人品牌官网",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "刘昊煜 | 前端设计师与知识区UP主",
    description: "作品展示、内容矩阵、合作入口与个人品牌故事集中呈现。",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={`${inter.variable} ${notoSansSC.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
