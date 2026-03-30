import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MahjongStoreProvider } from "@/components/mahjong-store-provider";
import NavigationMenu from "@/components/navigation-menu";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "麻将记分台",
    template: "%s | 麻将记分台",
  },
  description: "用前端本地缓存记录麻将输赢、筛选战绩并快速查看胜率。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <MahjongStoreProvider>
          <div className="mx-auto flex min-h-screen w-full max-w-[470px] items-stretch px-3 py-4 sm:py-6">
            <div className="screen-shell flex w-full flex-col px-4 pb-5 pt-5 sm:px-5">
              <header className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-mahjong-muted">
                    Mahjong Ledger
                  </p>
                  <h1 className="mt-2 text-[1.85rem] font-semibold tracking-tight text-mahjong-text">
                    麻将记分台
                  </h1>
                  <p className="mt-1 text-sm text-mahjong-muted">
                    本地缓存记分、筛选战绩、快速查看胜率
                  </p>
                </div>
                <NavigationMenu />
              </header>
              <main className="flex-1">{children}</main>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(243,247,242,0)_0%,rgba(243,247,242,0.78)_100%)]" />
            </div>
          </div>
        </MahjongStoreProvider>
      </body>
    </html>
  );
}
