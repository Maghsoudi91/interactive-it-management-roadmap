import { isTheories } from "../data/bi";

export default function TheoriesSection() {
  return (
    <section id="theories" className="relative scroll-mt-28 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="reveal mb-10 max-w-3xl">
          <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-bold text-cyan-200">شناسنامه نظری رشته</span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">نظریه‌های مرجع که باید در جیب داشته باشید</h2>
          <p className="ltr mt-1 text-xs text-blue-300/70">Reference Theories in IS & BI Research</p>
          <p className="mt-4 leading-8 text-blue-100/75">
            هر رساله دکتری بر یک یا چند «لنز نظری» استوار است. این نظریه‌ها بارها در دروس مختلف تکرار شده‌اند؛ اینجا یکجا و با
            کاربردشان در پژوهش هوشمندی کسب‌وکار مرور می‌شوند.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {isTheories.map((t, i) => (
            <div key={t.name} className="glass card-hover reveal rounded-2xl p-5" style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="ltr text-right text-base font-extrabold text-white" dir="ltr">
                    {t.name}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-200">{t.fa}</p>
                </div>
                <span className="ltr shrink-0 rounded-lg bg-white/5 px-2 py-1 text-[10px] text-blue-200/80 ring-1 ring-white/10">
                  {t.authors} · {t.year}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-blue-50/85">{t.core}</p>
              <div className="mt-3 rounded-xl bg-cyan-500/10 p-3 ring-1 ring-cyan-400/20">
                <p className="text-[11px] font-bold text-cyan-200">کاربرد در پژوهش BI</p>
                <p className="mt-1 text-xs leading-6 text-blue-100/85">{t.useInBI}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
