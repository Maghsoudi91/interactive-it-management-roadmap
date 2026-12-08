import { useState } from "react";
import { biStack, competencies, thinkers } from "../data/bi";
import { cn } from "../utils/cn";

export default function BISection() {
  const [active, setActive] = useState(biStack[2].id);
  const layer = biStack.find((l) => l.id === active)!;

  return (
    <section id="bi" className="relative scroll-mt-28 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="reveal mx-auto mb-12 max-w-3xl text-center">
          <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-bold text-cyan-200">کانون تمرکز</span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            معماری <span className="text-gradient">هوشمندی کسب‌وکار</span>
          </h2>
          <p className="ltr mt-2 text-sm text-blue-300/70">Business Intelligence Reference Architecture</p>
          <p className="mt-5 leading-8 text-blue-100/75">
            هوشمندی کسب‌وکار (هوش تجاری) مجموعه‌ای از معماری‌ها، ابزارها، پایگاه‌های داده، ابزارهای تحلیلی، کاربردها و روش‌شناسی‌هاست
            که داده را به اطلاعات و اطلاعات را به دانشِ تصمیم‌ساز تبدیل می‌کند. تمام دروس گرایش BI در ارشد و دکتری، در نهایت
            به یکی از این شش لایه بازمی‌گردند. روی هر لایه کلیک کنید.
          </p>
        </div>

        {/* Stack */}
        <div className="reveal grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col-reverse gap-2.5">
            {biStack.map((l, i) => {
              const isActive = l.id === active;
              return (
                <button
                  key={l.id}
                  onClick={() => setActive(l.id)}
                  className={cn(
                    "group relative flex items-center gap-4 rounded-2xl p-4 text-right transition-all duration-300",
                    isActive ? "glass-strong scale-[1.02] shadow-xl shadow-blue-900/50 ring-1 ring-cyan-300/50" : "glass hover:bg-white/[0.07]"
                  )}
                  style={{ marginInline: isActive ? 0 : `${Math.abs(2.5 - i) * 6}px` }}
                >
                  <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-black text-white shadow-lg", l.color)}>
                    {(i + 1).toLocaleString("fa-IR")}
                  </span>
                  <span className="flex-1">
                    <span className="block text-base font-extrabold text-white">{l.fa}</span>
                    <span className="ltr block text-right text-[11px] text-blue-300/70" dir="ltr">
                      {l.en}
                    </span>
                  </span>
                  <svg viewBox="0 0 24 24" className={cn("h-5 w-5 transition", isActive ? "text-cyan-300" : "text-blue-300/40 group-hover:text-blue-200")} fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m15 6-6 6 6 6" />
                  </svg>
                  {i < biStack.length - 1 && (
                    <span className="absolute -top-2.5 right-9 h-2.5 w-px bg-cyan-400/40" />
                  )}
                </button>
              );
            })}
            <p className="mt-2 text-center text-[11px] text-blue-300/60">جریان داده از پایین (منابع) به بالا (تصمیم) — حلقه بازخورد به پایین</p>
          </div>

          <div className="glass-strong rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className={cn("h-10 w-1.5 rounded-full bg-gradient-to-b", layer.color)} />
              <div>
                <h3 className="text-2xl font-black text-white">{layer.fa}</h3>
                <p className="ltr text-right text-xs text-blue-300/70" dir="ltr">
                  {layer.en}
                </p>
              </div>
            </div>
            <p className="mt-4 leading-8 text-blue-50/85">{layer.description}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-bold text-cyan-200">مؤلفه‌ها و مفاهیم</p>
                <ul className="space-y-1.5">
                  {layer.components.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-blue-100/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold text-cyan-200">ابزارهای رایج</p>
                <div className="flex flex-wrap gap-1.5">
                  {layer.tools.map((t) => (
                    <span key={t} className="ltr rounded-lg bg-white/5 px-2.5 py-1 text-xs text-blue-100 ring-1 ring-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics levels */}
        <div className="reveal mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { fa: "توصیفی", en: "Descriptive", q: "چه اتفاقی افتاد؟", tool: "گزارش، داشبورد، OLAP", c: "from-sky-500/30" },
            { fa: "تشخیصی", en: "Diagnostic", q: "چرا اتفاق افتاد؟", tool: "Drill-down، تحلیل علّی، همبستگی", c: "from-blue-500/30" },
            { fa: "پیش‌بینانه", en: "Predictive", q: "چه اتفاقی خواهد افتاد؟", tool: "داده‌کاوی، یادگیری ماشین، پیش‌بینی", c: "from-indigo-500/30" },
            { fa: "تجویزی", en: "Prescriptive", q: "چه باید کرد؟", tool: "بهینه‌سازی، شبیه‌سازی، MCDM", c: "from-violet-500/30" },
          ].map((a, i) => (
            <div key={a.en} className={cn("glass card-hover rounded-2xl bg-gradient-to-b to-transparent p-5", a.c)}>
              <div className="flex items-center justify-between">
                <span className="text-xs text-blue-300/60">سطح {(i + 1).toLocaleString("fa-IR")}</span>
                <span className="ltr text-[11px] font-bold text-cyan-200/80">{a.en}</span>
              </div>
              <h4 className="mt-2 text-xl font-black text-white">تحلیلگری {a.fa}</h4>
              <p className="mt-1 text-sm font-semibold text-blue-100">{a.q}</p>
              <p className="mt-2 text-xs leading-6 text-blue-200/70">{a.tool}</p>
            </div>
          ))}
        </div>

        {/* Competencies */}
        <div className="reveal mt-20">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-black text-white sm:text-3xl">نقشه شایستگی‌های دکتر مدیریت فناوری اطلاعات (BI)</h3>
            <p className="ltr mt-1 text-xs text-blue-300/70">Competency Map — T-shaped Profile</p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-blue-100/70">
              ترکیب عمق فنی–تحلیلی با عرض مدیریتی–نظری؛ آنچه شما را از یک «تحلیلگر داده» به یک «نظریه‌پرداز و معمار تصمیم» متمایز می‌کند.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {competencies.map((c) => (
              <div key={c.area} className="glass card-hover rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{c.icon}</span>
                  <div>
                    <h4 className="font-extrabold text-white">{c.fa}</h4>
                    <p className="ltr text-right text-[11px] text-blue-300/70" dir="ltr">
                      {c.area}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-sm text-blue-100/85">
                      <svg viewBox="0 0 24 24" className="mt-1 h-4 w-4 shrink-0 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="m5 12 5 5L20 7" />
                      </svg>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Thinkers */}
        <div className="reveal mt-20">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-black text-white sm:text-3xl">اندیشمندان کلیدی حوزه</h3>
            <p className="ltr mt-1 text-xs text-blue-300/70">Key Thinkers You Should Know by Name</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {thinkers.map((t) => (
              <div key={t.name} className="glass card-hover rounded-2xl p-4">
                <p className="ltr text-right text-sm font-extrabold text-white" dir="ltr">
                  {t.name}
                </p>
                <p className="text-xs text-cyan-200/80">{t.fa}</p>
                <p className="mt-2 text-xs leading-6 text-blue-100/80">{t.contribution}</p>
                <p className="ltr mt-2 truncate text-right text-[10px] text-blue-300/60" dir="ltr" title={t.work}>
                  {t.work}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
