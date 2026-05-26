"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Clock3, MapPin, Sparkles, UserRound } from "lucide-react";
import { ComplianceNotice } from "@/components/ComplianceNotice";
import { SiteHeader } from "@/components/SiteHeader";
import { focusOptions, type FocusKey, type FortuneInput } from "@/lib/fortune";

export default function MeasurePage() {
  const router = useRouter();
  const [form, setForm] = useState<FortuneInput>({
    nickname: "",
    gender: "unknown",
    birthDate: "",
    birthHour: "unknown",
    birthPlace: "",
    focus: "general"
  });

  function update<K extends keyof FortuneInput>(key: K, value: FortuneInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      localStorage.setItem("fortuneInput", JSON.stringify(form));
      localStorage.removeItem("fortuneUnlocked");
    } catch {
      // localStorage may be blocked in private modes; the result page still has a fallback sample.
    }
    router.push("/result");
  }

  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="content-wrap grid gap-8 pb-16 pt-8 lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="text-paper">
          <p className="eyebrow">免费基础测算</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">填写基础信息，生成你的免费解读</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-paper/72">
            免费报告会生成基础命盘摘要、五行倾向、性格特质和当前关注问题的简短建议。出生时间不确定也可以继续。
          </p>
          <div className="mt-6 grid gap-3">
            {["约 1 分钟填写", "不需要注册账号", "仅供传统文化和娱乐参考"].map((item) => (
              <div key={item} className="dark-card flex items-center gap-3 text-paper/78">
                <Sparkles className="h-4 w-4 text-gold" />
                {item}
              </div>
            ))}
          </div>
        </aside>

        <form onSubmit={submit} className="paper-panel grid gap-6">
          <section>
            <h2 className="mb-4 text-xl font-semibold">基础信息</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 flex items-center gap-2 font-semibold">
                  <UserRound className="h-4 w-4 text-cinnabar" />
                  姓名或昵称
                </label>
                <input required className="input-field" value={form.nickname} onChange={(event) => update("nickname", event.target.value)} placeholder="例如：小林" />
                <p className="mt-2 text-xs text-ink/50">用于报告称呼，不需要填写真实姓名。</p>
              </div>
              <div>
                <label className="mb-2 block font-semibold">性别，可选</label>
                <select className="input-field" value={form.gender} onChange={(event) => update("gender", event.target.value as FortuneInput["gender"])}>
                  <option value="unknown">不透露</option>
                  <option value="female">女</option>
                  <option value="male">男</option>
                  <option value="other">其他</option>
                </select>
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold">
                  <CalendarDays className="h-4 w-4 text-cinnabar" />
                  出生日期，公历
                </label>
                <input required type="date" className="input-field" value={form.birthDate} onChange={(event) => update("birthDate", event.target.value)} />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">时间与地点</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold">
                  <Clock3 className="h-4 w-4 text-cinnabar" />
                  出生时间
                </label>
                <select className="input-field" value={form.birthHour} onChange={(event) => update("birthHour", event.target.value)}>
                  <option value="unknown">不确定</option>
                  {Array.from({ length: 24 }, (_, hour) => (
                    <option key={hour} value={String(hour)}>
                      {String(hour).padStart(2, "0")}:00 左右
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-ink/50">不确定时会以宽泛参考生成。</p>
              </div>
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold">
                  <MapPin className="h-4 w-4 text-cinnabar" />
                  出生地，可选
                </label>
                <input className="input-field" value={form.birthPlace} onChange={(event) => update("birthPlace", event.target.value)} placeholder="例如：杭州" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold">当前最关心的问题</h2>
            <p className="mb-4 text-sm text-ink/60">选择一个方向，免费报告会优先给出对应建议。</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {focusOptions.map((option) => {
                const active = form.focus === option.value;
                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-2xl border p-4 text-center text-sm font-semibold transition ${
                      active ? "border-cinnabar bg-cinnabar text-paper shadow-sm" : "border-ink/10 bg-white/65 text-ink hover:border-gold hover:bg-white"
                    }`}
                  >
                    <input className="sr-only" type="radio" name="focus" value={option.value} checked={active} onChange={(event) => update("focus", event.target.value as FocusKey)} />
                    {option.label}
                  </label>
                );
              })}
            </div>
          </section>

          <ComplianceNotice compact />
          <button className="primary-button w-full" type="submit">
            生成我的免费解读
          </button>
        </form>
      </section>
    </main>
  );
}
