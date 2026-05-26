import Link from "next/link";
import { ArrowRight, BookOpenText, CheckCircle2, Gem, ScrollText, Users } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaymentPlans } from "@/components/PaymentPlans";
import { SiteHeader } from "@/components/SiteHeader";

const sellingPoints = [
  "八字结构与五行倾向的通俗解读",
  "性格优势、行为模式与现实建议",
  "事业、感情、财富习惯与年度趋势参考",
  "可复制、保存、分享的章节式报告"
];

const audiences = [
  "想了解自我性格与行动节奏的人",
  "对八字五行和传统文化感兴趣的人",
  "希望获得轻量建议与情绪价值的人",
  "想为朋友或伴侣生成分享报告的人"
];

const faqs = [
  {
    q: "这个报告是确定性预测吗？",
    a: "不是。报告基于传统民俗文化符号和内容模板生成，只适合作为文化体验、娱乐参考和自我观察线索。"
  },
  {
    q: "出生时间不确定还能测吗？",
    a: "可以。MVP 会使用默认时段生成参考内容，但完整度会低于精确到小时的信息。"
  },
  {
    q: "付费报告现在会真实扣款吗？",
    a: "当前版本是模拟付费流程，用于展示产品路径，不会产生真实订单或扣款。"
  }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="content-wrap grid gap-8 pb-14 pt-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div className="text-paper">
          <p className="mb-4 inline-flex rounded-full border border-gold/40 px-4 py-2 text-sm text-gold">传统文化 · 个性化内容生成 · 娱乐参考</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">玄观阁</h1>
          <p className="mt-5 max-w-2xl text-2xl leading-10 text-paper/90">以八字、五行、生肖与节气为线索，生成一份适合现代人阅读的传统命理文化参考报告。</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-paper/70">
            不做绝对化预测，不制造焦虑。报告重点呈现性格倾向、行为模式、现实建议和可分享的内容体验。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/measure" className="primary-button">
              免费开始测算
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/report" className="secondary-button">
              查看报告样式
            </Link>
          </div>
        </div>
        <div className="paper-panel relative overflow-hidden">
          <div className="absolute right-5 top-5 h-28 w-28 rounded-full border border-gold/30" />
          <div className="relative">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-gold">
              <ScrollText className="h-8 w-8" />
            </div>
            <h2 className="section-title">你将获得什么</h2>
            <div className="mt-5 grid gap-3">
              {sellingPoints.map((item) => (
                <div key={item} className="flex gap-3 rounded-lg bg-white/55 p-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-jade" />
                  <span className="leading-7">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14">
        <div className="content-wrap grid gap-8 lg:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-cinnabar">完整报告卖点</p>
            <h2 className="mt-2 section-title">从符号解读到行动建议</h2>
          </div>
          {[
            { icon: BookOpenText, title: "专业但易读", text: "保留八字、五行、节气等文化味道，同时用大众语言解释。" },
            { icon: Gem, title: "有付费价值", text: "免费报告给入口，完整报告展示目录、样例与更细章节。" },
            { icon: Users, title: "适合分享", text: "分章节内容适合保存、复制和分享给朋友或伴侣。" }
          ].map((item) => (
            <div key={item.title} className="report-card">
              <item.icon className="mb-4 h-7 w-7 text-cinnabar" />
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-wrap grid gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="paper-panel">
          <p className="text-sm font-semibold text-cinnabar">适用人群</p>
          <h2 className="mt-2 section-title">为好奇与自我了解而来</h2>
          <div className="mt-6 grid gap-3">
            {audiences.map((item) => (
              <div key={item} className="rounded-lg border border-ink/10 bg-white/55 p-4">
                {item}
              </div>
            ))}
          </div>
        </div>
        <PaymentPlans />
      </section>

      <section className="bg-paper py-14">
        <div className="content-wrap grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-cinnabar">FAQ</p>
            <h2 className="mt-2 section-title">常见问题</h2>
            <div className="mt-6 grid gap-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="rounded-lg border border-ink/10 bg-white/65 p-4">
                  <summary className="cursor-pointer font-semibold">{faq.q}</summary>
                  <p className="mt-3 muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
          <ComplianceNotice />
        </div>
      </section>
    </main>
  );
}
