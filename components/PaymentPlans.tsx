"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Crown, LockKeyhole, Sparkles } from "lucide-react";

// MOCK_PAYMENT: These plans are display-only in the MVP. Replace this block with
// real products/prices from a payment provider when Stripe or another gateway is added.
const plans = [
  { name: "基础版报告", price: "9.9", desc: "命盘摘要、五行倾向、性格简析", tag: "轻量体验", cta: "解锁基础版" },
  { name: "完整命理解读", price: "19.9", desc: "八字结构、事业、感情、财富习惯与行动建议", tag: "推荐", cta: "解锁完整报告" },
  { name: "年度趋势报告", price: "49", desc: "完整报告 + 未来一年趋势参考 + 阶段关注点", tag: "进阶", cta: "查看年度趋势" },
  { name: "人工精修版报告", price: "99", desc: "后续扩展，人工润色与专项建议", tag: "预留", cta: "预约人工精修" }
];

export function PaymentPlans({ showReportLink = true }: { showReportLink?: boolean }) {
  const [selected, setSelected] = useState("完整命理解读");
  const [status, setStatus] = useState<"idle" | "pending" | "unlocked">("idle");

  useEffect(() => {
    try {
      if (localStorage.getItem("fortuneUnlocked") === "true") {
        setStatus("unlocked");
      }
    } catch {
      setStatus("idle");
    }
  }, []);

  function unlock() {
    // MOCK_PAYMENT: This does not create an order or charge money. It only stores
    // a browser-side unlock flag so the Vercel preview can demonstrate the flow.
    setStatus("pending");
    window.setTimeout(() => {
      try {
        localStorage.setItem("fortuneUnlocked", "true");
        localStorage.setItem("fortunePlan", selected);
      } finally {
        setStatus("unlocked");
      }
    }, 700);
  }

  return (
    <section className="rounded-2xl border border-gold/25 bg-ink p-5 text-paper shadow-warm sm:p-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-gold">报告解锁方案</p>
          <h2 className="mt-1 text-2xl font-semibold">选择适合你的完整解读</h2>
          <p className="mt-2 text-sm leading-6 text-paper/60">当前为演示支付，不会产生真实扣款。</p>
        </div>
        <div className="w-fit rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-sm text-paper/75">
          订单状态：{status === "idle" ? "待选择" : status === "pending" ? "模拟支付中" : "已解锁"}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const active = selected === plan.name;
          const recommended = plan.tag === "推荐";
          return (
            <button
              key={plan.name}
              onClick={() => setSelected(plan.name)}
              className={`relative min-h-48 rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${
                active ? "border-gold bg-paper text-ink shadow-lift" : "border-paper/15 bg-paper/5 hover:border-gold/50 hover:bg-paper/10"
              }`}
            >
              {recommended && <span className="absolute right-4 top-4 rounded-full bg-cinnabar px-2.5 py-1 text-xs font-semibold text-paper">推荐</span>}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="pr-12 text-base font-semibold">{plan.name}</span>
                {!recommended && <span className={`rounded-full px-2 py-1 text-xs ${active ? "bg-ink/10 text-cinnabar" : "bg-paper/10 text-gold"}`}>
                  {plan.tag}
                </span>}
              </div>
              <div className="mb-2 text-3xl font-semibold">¥{plan.price}</div>
              <p className={`text-sm leading-6 ${active ? "text-ink/70" : "text-paper/65"}`}>{plan.desc}</p>
              <div className={`mt-4 text-sm font-semibold ${active ? "text-cinnabar" : "text-gold"}`}>{plan.cta}</div>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={unlock}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-paper sm:w-auto"
        >
          {status === "unlocked" ? <Check className="h-4 w-4" /> : <LockKeyhole className="h-4 w-4" />}
          {status === "pending" ? "正在生成模拟订单..." : status === "unlocked" ? "已解锁完整报告" : plans.find((plan) => plan.name === selected)?.cta}
        </button>
        {showReportLink && (
          <Link
            href="/report"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-paper/20 px-6 py-3 font-semibold text-paper transition hover:bg-paper/10 sm:w-auto"
          >
            <Crown className="h-4 w-4" />
            查看完整报告
          </Link>
        )}
      </div>
      <p className="mt-4 flex gap-2 text-sm leading-6 text-paper/60">
        <Sparkles className="mt-1 h-4 w-4 shrink-0 text-gold" />
        MVP 阶段仅模拟支付与解锁状态，不会产生真实扣款。后续可接入支付、订单和会员系统。
      </p>
    </section>
  );
}
