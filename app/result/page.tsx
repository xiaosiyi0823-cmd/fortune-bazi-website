"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BarChart3, CheckCircle2, Compass, LockKeyhole } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaymentPlans } from "@/components/PaymentPlans";
import { SiteHeader } from "@/components/SiteHeader";
import { generateFortuneReport, type FortuneInput, type FortuneReport } from "@/lib/fortune";

const fallbackInput: FortuneInput = { nickname: "体验用户", gender: "unknown", birthDate: "1996-06-18", birthHour: "9", birthPlace: "", focus: "general" };
const elementLabels = { wood: "木", fire: "火", earth: "土", metal: "金", water: "水" };
const lockedSections = ["八字结构详解", "五行强弱分析", "性格优势与短板", "事业方向建议", "感情关系建议", "财富习惯建议", "未来一年趋势参考", "专属行动建议"];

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
      <section className="content-wrap pb-16 pt-8">
        <div className="mb-8 text-paper">
          <p className="eyebrow">免费基础报告已生成</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{report.displayName}的传统文化参考摘要</h1>
          <p className="mt-4 max-w-3xl text-lg leading-9 text-paper/72">{report.summary}</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
          <div className="paper-panel">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-jade" />
              <h2 className="text-2xl font-semibold">免费报告内容</h2>
            </div>
            <div className="mt-6 grid gap-4">
              {report.freeSections.map((section) => (
                <article key={section.title} className="report-card">
                  <h3 className="text-xl font-semibold">{section.title}</h3>
                  <p className="mt-3 leading-8 text-ink/75">解读：{section.interpretation}</p>
                  <p className="mt-2 leading-8 text-ink/75">建议：{section.advice}</p>
                </article>
              ))}
            </div>
            <article className="mt-4 report-card border-cinnabar/20 bg-cinnabar/5">
              <h3 className="text-xl font-semibold">当前关注：{report.focusLabel}</h3>
              <p className="mt-3 leading-8 text-ink/75">{report.focusAdvice}</p>
            </article>
          </div>

          <aside className="grid gap-5">
            <div className="paper-panel">
              <div className="mb-5 flex items-center gap-3">
                <Compass className="h-6 w-6 text-cinnabar" />
                <h2 className="text-2xl font-semibold">五行倾向</h2>
              </div>
              <div className="grid gap-4">
                {Object.entries(report.elements).map(([key, value]) => (
                  <div key={key}>
                    <div className="mb-1 flex justify-between text-sm font-semibold">
                      <span>{elementLabels[key as keyof typeof elementLabels]}</span>
                      <span>{value}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-ink/10">
                      <div className="h-2.5 rounded-full bg-cinnabar" style={{ width: `${Math.min(value, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="paper-panel border-gold/35">
              <div className="mb-3 flex items-center gap-3">
                <LockKeyhole className="h-6 w-6 text-cinnabar" />
                <h2 className="text-2xl font-semibold">完整报告已为你生成</h2>
              </div>
              <p className="leading-8 text-ink/70">如果你想看到更完整的章节和行动建议，可以解锁完整报告。内容会保持温和表达，仅供传统文化和娱乐参考。</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {lockedSections.map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white/60 px-3 py-2 text-sm text-ink/70">
                    <BarChart3 className="h-4 w-4 text-gold" />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/report" className="primary-button mt-6 w-full">
                解锁并查看完整报告
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ComplianceNotice compact />
          </aside>
        </div>
      </section>

      <section className="content-wrap pb-16">
        <PaymentPlans />
      </section>
    </main>
  );
}
