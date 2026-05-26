"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BarChart3, Compass } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaymentPlans } from "@/components/PaymentPlans";
import { SiteHeader } from "@/components/SiteHeader";
import { generateFortuneReport, type FortuneInput, type FortuneReport } from "@/lib/fortune";

const fallbackInput: FortuneInput = {
  nickname: "体验用户",
  gender: "unknown",
  birthDate: "1996-06-18",
  birthHour: "9",
  birthPlace: "",
  focus: "general"
};

const elementLabels = {
  wood: "木",
  fire: "火",
  earth: "土",
  metal: "金",
  water: "水"
};

function readStoredInput() {
  try {
    const raw = localStorage.getItem("fortuneInput");
    return raw ? (JSON.parse(raw) as FortuneInput) : fallbackInput;
  } catch {
    return fallbackInput;
  }
}

export default function ResultPage() {
  const [report, setReport] = useState<FortuneReport>(() => generateFortuneReport(fallbackInput));

  useEffect(() => {
    setReport(generateFortuneReport(readStoredInput()));
  }, []);

  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="content-wrap grid gap-8 pb-14 pt-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="paper-panel">
          <p className="text-sm font-semibold text-cinnabar">免费报告</p>
          <h1 className="mt-2 text-4xl font-semibold">{report.displayName}的基础命盘摘要</h1>
          <p className="mt-4 text-lg leading-9 text-ink/75">{report.summary}</p>

          <div className="mt-7 grid gap-4">
            {report.freeSections.map((section) => (
              <article key={section.title} className="report-card">
                <h2 className="text-xl font-semibold">{section.title}</h2>
                <p className="mt-3 leading-8 text-ink/75">解读：{section.interpretation}</p>
                <p className="mt-2 leading-8 text-ink/75">建议：{section.advice}</p>
              </article>
            ))}
          </div>

          <article className="mt-4 report-card">
            <h2 className="text-xl font-semibold">当前关注：{report.focusLabel}</h2>
            <p className="mt-3 leading-8 text-ink/75">{report.focusAdvice}</p>
          </article>
        </div>

        <aside className="grid gap-5">
          <div className="paper-panel">
            <div className="mb-5 flex items-center gap-3">
              <Compass className="h-6 w-6 text-cinnabar" />
              <h2 className="text-2xl font-semibold">五行倾向</h2>
            </div>
            <div className="grid gap-3">
              {Object.entries(report.elements).map(([key, value]) => (
                <div key={key}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{elementLabels[key as keyof typeof elementLabels]}</span>
                    <span>{value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-ink/10">
                    <div className="h-2 rounded-full bg-cinnabar" style={{ width: `${Math.min(value, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="paper-panel">
            <div className="mb-3 flex items-center gap-3">
              <BarChart3 className="h-6 w-6 text-cinnabar" />
              <h2 className="text-2xl font-semibold">解锁后可看</h2>
            </div>
            <ul className="grid gap-2 text-sm leading-7 text-ink/72">
              <li>八字结构详解与五行强弱分析</li>
              <li>性格优势、短板与行为模式建议</li>
              <li>事业、感情、财富习惯专项章节</li>
              <li>未来一年趋势参考和专属行动建议</li>
            </ul>
            <Link href="/report" className="primary-button mt-5 w-full">
              查看完整报告
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ComplianceNotice compact />
        </aside>
      </section>

      <section className="content-wrap pb-14">
        <PaymentPlans />
      </section>
    </main>
  );
}
