"use client";

import { Copy, Printer, Share2 } from "lucide-react";
import type { FortuneReport } from "@/lib/fortune";
import { reportToText } from "@/lib/fortune";

async function copyTextWithFallback(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "true");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}

export function ReportActions({ report }: { report: FortuneReport }) {
  async function copyReport() {
    try {
      const copied = await copyTextWithFallback(reportToText(report));
      alert(copied ? "报告内容已复制。" : "当前浏览器不支持自动复制，请手动选择报告内容保存。");
    } catch {
      alert("复制失败，请手动选择报告内容保存。");
    }
  }

  async function shareReport() {
    const text = reportToText(report);
    try {
      if (navigator.share) {
        await navigator.share({ title: "我的传统文化参考报告", text });
        return;
      }

      const copied = await copyTextWithFallback(text);
      alert(copied ? "当前浏览器不支持系统分享，已复制报告内容。" : "当前浏览器不支持系统分享，请手动复制报告内容。");
    } catch {
      alert("分享未完成，你仍可以使用复制或保存功能。");
    }
  }

  return (
    <div className="flex w-full flex-wrap gap-3 sm:w-auto sm:justify-end">
      <button onClick={() => window.print()} className="icon-button" title="保存为 PDF 或打印">
        <Printer className="h-4 w-4" />
        <span>保存</span>
      </button>
      <button onClick={copyReport} className="icon-button" title="复制报告文本">
        <Copy className="h-4 w-4" />
        <span>复制</span>
      </button>
      <button onClick={shareReport} className="icon-button" title="分享报告">
        <Share2 className="h-4 w-4" />
        <span>分享</span>
      </button>
    </div>
  );
}
