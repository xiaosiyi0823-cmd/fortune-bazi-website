"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpenText, LockKeyhole, ScrollText } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaymentPlans } from "@/components/PaymentPlans";
import { ReportActions } from "@/components/ReportActions";
import { SiteHeader } from "@/components/SiteHeader";
import { generateFortuneReport, type FortuneInput, type FortuneReport } from "@/lib/fortune";

const sampleInput: FortuneInput = { nickname: "体验用户", gender: "unknown", birthDate: "1996-06-18", birthHour: "9", birthPlace: "", focus: "self_growth" };

function readStoredInput() {
  try {
    const raw = localStorage.getItem("fortuneInput");
    return raw ? (JSON.parse(raw) as FortuneInput) : sampleInput;
  } catch {
    return sampleInput;
  }
}

function readUnlocked() {
  try {
    return localStorage.getItem("fortuneUnlocked") === "true";
  } catch {
    return false;
  }
}

export default function ReportPage() {
  const [report, setReport] = useState<FortuneReport>(() => generateFortuneReport(sampleInput));
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    setReport(generateFortuneReport(readStoredInput()));
    setUnlocked(readUnlocked());
    const timer = window.setInterval(() => setUnlocked(readUnlocked()), 500);
    return () => window.clearInterval(timer);
  }, []);

  const sections = unlocked ? [...report.freeSections, ...report.paidSections] : report.paidSections.slice(0, 2);
  const allTitles = [...report.freeSections, ...report.paidSections].map((section) => section.title);

  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="content-wrap pb-16 pt-8">
        <div className="paper-panel">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.34fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold text-cinnabar">{unlocked ? "完整报告" : "完整报告预览"}</p>
              <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">{report.displayName}的传统文化参考报告</h1>
              <p className="mt-4 max-w-4xl text-lg leading-9 text-ink/72">{report.summary}</p>
            </div>
            <div className="no-print flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white/60 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink/70">
                <BookOpenText className="h-4 w-4 text-cinnabar" />
                报告操作
              </div>
              {unlocked ? <ReportActions report={report} /> : <div className="rounded-full border border-ink/15 px-4 py-2 text-center text-sm text-ink/65">当前为预览状态</div>}
            </div>
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-[0.28fr_1fr]">
            <aside className="no-print lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
                <p className="mb-3 text-sm font-semibold text-cinnabar">章节目录</p>
                <div className="grid gap-2">
                  {allTitles.map((title, index) => (
                    <div key={title} className={`rounded-xl px-3 py-2 text-sm ${unlocked || index < 2 ? "bg-paper text-ink/75" : "bg-ink/5 text-ink/35"}`}>
                      {index + 1}. {title}
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div>
              {!unlocked && (
                <div className="no-print mb-5 rounded-2xl border border-gold/30 bg-gold/10 p-5">
                  <div className="flex items-start gap-3">
                    <LockKeyhole className="mt-1 h-5 w-5 shrink-0 text-cinnabar" />
                    <div>
                      <h2 className="text-xl font-semibold">完整章节待解锁</h2>
                      <p className="mt-2 leading-8 text-ink/70">这里展示部分样例片段。模拟解锁后可查看事业、感情、财富习惯、未来一年趋势、专属行动建议，并使用保存、复制、分享按钮。</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-5">
                {sections.map((section, index) => (
                  <article key={`${section.title}-${index}`} className="report-card">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-gold">{index + 1}</span>
                      <h2 className="text-2xl font-semibold">{section.title}</h2>
                    </div>
                    <div className="grid gap-3">
                      <p className="rounded-xl bg-paper/70 p-4 leading-8 text-ink/75"><span className="font-semibold text-ink">解读：</span>{section.interpretation}</p>
                      <p className="rounded-xl bg-white/70 p-4 leading-8 text-ink/75"><span className="font-semibold text-ink">建议：</span>{section.advice}</p>
                    </div>
                  </article>
                ))}
              </div>

              {!unlocked && (
                <div className="no-print mt-6 rounded-2xl border border-ink/10 bg-white/50 p-5">
                  <div className="flex items-center gap-3 text-ink/70">
                    <ScrollText className="h-5 w-5 text-cinnabar" />
                    <span>另有 6 个完整章节将在解锁后展示。</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8">
            <ComplianceNotice />
          </div>
        </div>
      </section>

      {!unlocked && (
        <section className="content-wrap no-print pb-16">
          <PaymentPlans showReportLink={false} />
        </section>
      )}

      <section className="content-wrap no-print pb-16">
        <div className="paper-panel flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="muted">想重新生成一份报告？可以回到免费测算页修改基础信息。</p>
          <Link href="/measure" className="secondary-button w-full sm:w-auto">
            重新测算
          </Link>
        </div>
      </section>
    </main>
  );
}
