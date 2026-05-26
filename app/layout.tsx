import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "玄观阁 | 传统命理文化生成报告",
  description: "基于八字、五行、生肖等传统文化符号生成个性化解读报告，仅供文化体验、娱乐和自我参考。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
