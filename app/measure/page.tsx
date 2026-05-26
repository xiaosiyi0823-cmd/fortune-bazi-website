"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, UserRound } from "lucide-react";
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
      <section className="content-wrap grid gap-8 pb-14 pt-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="text-paper">
          <p className="mb-4 inline-flex rounded-full border border-gold/40 px-4 py-2 text-sm text-gold">免费测算入口</p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">输入基础信息，生成你的文化参考报告</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-paper/72">
            MVP 阶段使用本地模拟逻辑生成内容。出生时间不确定也可以继续，报告会以更宽泛的方式呈现。
          </p>
        </div>

        <form onSubmit={submit} className="paper-panel grid gap-5">
          <div>
            <label className="mb-2 flex items-center gap-2 font-semibold">
              <UserRound className="h-4 w-4 text-cinnabar" />
              姓名或昵称
            </label>
            <input
              required
              className="input-field"
              value={form.nickname}
              onChange={(event) => update("nickname", event.target.value)}
              placeholder="例如：小林"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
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
              <input
                required
                type="date"
                className="input-field"
                value={form.birthDate}
                onChange={(event) => update("birthDate", event.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold">出生时间</label>
              <select className="input-field" value={form.birthHour} onChange={(event) => update("birthHour", event.target.value)}>
                <option value="unknown">不确定</option>
                {Array.from({ length: 24 }, (_, hour) => (
                  <option key={hour} value={String(hour)}>
                    {String(hour).padStart(2, "0")}:00 左右
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 flex items-center gap-2 font-semibold">
                <MapPin className="h-4 w-4 text-cinnabar" />
                出生地，可选
              </label>
              <input
                className="input-field"
                value={form.birthPlace}
                onChange={(event) => update("birthPlace", event.target.value)}
                placeholder="例如：杭州"
              />
            </div>
          </div>

          <div>
            <label className="mb-3 block font-semibold">当前最关心的问题</label>
            <div className="grid gap-3 sm:grid-cols-2">
              {focusOptions.map((option) => (
                <label key={option.value} className="flex cursor-pointer items-center gap-3 rounded-lg border border-ink/10 bg-white/60 p-3">
                  <input
                    type="radio"
                    name="focus"
                    value={option.value}
                    checked={form.focus === option.value}
                    onChange={(event) => update("focus", event.target.value as FocusKey)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <ComplianceNotice compact />
          <button className="primary-button w-full" type="submit">
            生成免费报告
          </button>
        </form>
      </section>
    </main>
  );
}
