import Link from "next/link";
import { ArrowRight, BookOpenText, CheckCircle2, Gem, ScrollText, ShieldCheck, Sparkles, Users } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { PaymentPlans } from "@/components/PaymentPlans";
import { SiteHeader } from "@/components/SiteHeader";

const gains = ["五行倾向", "性格特质", "事业/感情/财富习惯建议", "未来一年趋势参考"];
const sellingPoints = [
  { icon: BookOpenText, title: "专业但易读", text: "保留八字、五行、生肖、节气等传统文化线索，用大众语言解释。" },
  { icon: Gem, title: "先体验再解锁", text: "免费生成基础报告，完整报告展示更多章节、样例和行动建议。" },
  { icon: Users, title: "适合保存分享", text: "报告按章节呈现，适合复制、保存或分享给朋友、伴侣一起参考。" }
];
const audiences = ["想了解自我性格与行动节奏的人", "对八字五行和传统文化感兴趣的人", "希望获得轻量建议与情绪价值的人", "想为朋友或伴侣生成分享报告的人"];
const faqs = [
  { q: "这个报告是确定性预测吗？", a: "不是。报告基于传统民俗文化符号和内容模板生成，只适合作为文化体验、娱乐参考和自我观察线索。" },
  { q: "出生时间不确定还能测吗？", a: "可以。系统会使用更宽泛的方式生成参考内容，适合先做免费体验。" },
  { q: "付费报告现在会真实扣款吗？", a: "当前版本是模拟付费流程，用于展示产品路径，不会产生真实订单或扣款。" }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <SiteHeader />

      <section className="content-wrap grid gap-8 pb-16 pt-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:pb-20">
        <div className="text-paper">
          <p className="eyebrow">传统文化解读 · 个性化报告 · 娱乐参考</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            输入出生信息，生成一份传统文化个性化解读报告
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-9 text-paper/78 sm:text-xl">
            从八字、五行、生肖与节气线索出发，生成适合现代人阅读的性格特质、关系节奏、事业方向和年度趋势参考。
          </p>
          <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-2">
            {gains.map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-full border border-paper/12 bg-paper/[0.07] px-4 py-2 text-sm text-paper/82">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/measure" className="primary-button w-full sm:w-auto">
              开始免费测算
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/report" className="secondary-button w-full sm:w-auto">
              查看报告样例
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-paper/62">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-gold" />仅供传统文化与娱乐参考</span>
            <span>不代表确定性预测</span>
            <span>免费生成基础报告</span>
          </div>
        </div>

        <div className="paper-panel relative overflow-hidden">
          <div className="absolute right-6 top-6 h-28 w-28 rounded-full border border-gold/25" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-cinnabar">报告样例预览</p>
                <h2 className="mt-2 text-2xl font-semibold">基础命盘摘要</h2>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-full bg-ink text-gold">
                <ScrollText className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-5 leading-8 text-ink/72">
              你的五行结构更容易呈现“稳中求进”的倾向，适合通过长期习惯、清晰目标和阶段复盘来形成自己的节奏。
            </p>
            <div className="mt-6 grid gap-3">
              {["五行倾向：木火较活跃，适合关注节奏平衡", "性格特质：重视真实感，适合逐步建立信任", "行动建议：先整理目标，再选择可持续行动"].map((item) => (
                <div key={item} className="rounded-xl border border-ink/10 bg-white/65 p-4 text-sm leading-7 text-ink/75">
                  {item}
                </div>
              ))}
            </div>
            <Link href="/measure" className="primary-button mt-6 w-full">
              生成我的免费解读
            </Link>
          </div>
        </div>
      </section>

      <section className="soft-section">
        <div className="content-wrap">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold text-cinnabar">你可以获得什么</p>
            <h2 className="mt-2 section-title">从文化符号到现实建议</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {sellingPoints.map((item) => (
              <div key={item.title} className="report-card">
                <item.icon className="mb-4 h-7 w-7 text-cinnabar" />
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-wrap grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="paper-panel">
          <p className="text-sm font-semibold text-cinnabar">适用人群</p>
          <h2 className="mt-2 section-title">为好奇与自我了解而来</h2>
          <div className="mt-6 grid gap-3">
            {audiences.map((item) => (
              <div key={item} className="flex gap-3 rounded-xl border border-ink/10 bg-white/60 p-4">
                <Sparkles className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <PaymentPlans />
      </section>

      <section className="soft-section">
        <div className="content-wrap grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-cinnabar">FAQ</p>
            <h2 className="mt-2 section-title">常见问题</h2>
            <div className="mt-6 grid gap-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="rounded-2xl border border-ink/10 bg-white/70 p-5">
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
