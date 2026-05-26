"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LockKeyhole, ScrollText } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaymentPlans } from "@/components/PaymentPlans";
import { ReportActions } from "@/components/ReportActions";
import { SiteHeader } from "@/components/SiteHeader";
import { generateFortuneReport, type FortuneInput, type FortuneReport } from "@/lib/fortune";

const sampleInput: FortuneInput = {
  nickname: "体验用户",
  gender: "unknown",
  birthDate: "1996-06-18",
  birthHour: "9",
  birthPlace: "",
  focus: "self_growth"
};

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

    const timer = window.setInterval(() => {
      setUnlocked(readUnlocked());
    }, 500);
    return () => window.clearInterval(timer);
  }, []);

  const sections = unlocked ? [...report.freeSections, ...report.paidSections] : report.paidSections.slice(0, 2);

  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="content-wrap pb-14 pt-6">
        <div className="paper-panel">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-cinnabar">完整报告展示页</p>
              <h1 className="mt-2 text-4xl font-semibold leading-tight">{report.displayName}的传统文化参考报告</h1>
              <p className="mt-4 max-w-3xl text-lg leading-9 text-ink/75">{report.summary}</p>
            </div>
            {unlocked ? (
              <ReportActions report={report} />
            ) : (
              <div className="no-print rounded-full border border-ink/15 px-4 py-2 text-sm text-ink/65">当前为预览状态</div>
            )}
          </div>

          {!unlocked && (
            <div className="no-print mt-7 rounded-lg border border-gold/30 bg-gold/10 p-5">
              <div className="flex items-start gap-3">
                <LockKeyhole className="mt-1 h-5 w-5 shrink-0 text-cinnabar" />
                <div>
                  <h2 className="text-xl font-semibold">完整章节待解锁</h2>
                  <p className="mt-2 leading-8 text-ink/70">
                    这里展示部分样例片段。模拟解锁后可查看事业、感情、财富习惯、未来一年趋势、专属行动建议，并使用保存、复制、分享按钮。
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 grid gap-5">
            {sections.map((section, index) => (
              <article key={`${section.title}-${index}`} className="report-card">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm text-gold">{index + 1}</span>
                  <h2 className="text-2xl font-semibold">{section.title}</h2>
                </div>
                <p className="leading-8 text-ink/75">解读：{section.interpretation}</p>
                <p className="mt-3 leading-8 text-ink/75">建议：{section.advice}</p>
              </article>
            ))}
          </div>

          {!unlocked && (
            <div className="no-print mt-6 overflow-hidden rounded-lg border border-ink/10 bg-white/45 p-5">
              <div className="flex items-center gap-3 text-ink/70">
                <ScrollText className="h-5 w-5 text-cinnabar" />
                <span>另有 6 个完整章节将在解锁后展示。</span>
              </div>
            </div>
          )}

          <div className="mt-8">
            <ComplianceNotice />
          </div>
        </div>
      </section>

      {!unlocked && (
        <section className="content-wrap no-print pb-14">
          <PaymentPlans showReportLink={false} />
        </section>
      )}

      <section className="content-wrap no-print pb-14">
        <div className="paper-panel flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="muted">想重新生成一份报告？可以回到免费测算页修改基础信息。</p>
          <Link href="/measure" className="secondary-button">
            重新测算
          </Link>
        </div>
      </section>
    </main>
  );
}
