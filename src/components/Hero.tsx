interface Props {
  totalCourses: number;
  totalResources: number;
  totalTerms: number;
}

export default function Hero({ totalCourses, totalResources, totalTerms }: Props) {
  return (
    <section id="overview" className="relative flex min-h-[92vh] items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="animate-fade-up">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
            ویژه دانشجویان دکتری در آستانه فارغ‌التحصیلی
          </span>
          <h1 className="mt-6 text-4xl font-black leading-[1.25] text-white sm:text-5xl lg:text-6xl">
            نقشه راه تحصیلی
            <br />
            <span className="text-gradient">مدیریت فناوری اطلاعات</span>
          </h1>
          <p className="mt-4 text-lg font-medium text-blue-100/90 sm:text-xl">
            از کارشناسی تا دکتری؛ با تمرکز بر <span className="font-extrabold text-cyan-300">هوشمندی کسب‌وکار</span>
            <span className="ltr mx-2 inline-block text-base text-blue-300/70">(Business Intelligence)</span>
          </p>
          <p className="mt-6 max-w-2xl leading-8 text-blue-100/70">
            این نقشه راه، مسیر طی‌شده را یک‌بار دیگر از ابتدا مرور می‌کند: هر درسی که خوانده‌اید، چه شایستگی‌هایی باید از آن به دست
            می‌آوردید، کدام واژگان تخصصی هسته آن بودند و مهم‌ترین منابع مرجع آن کدام‌اند. هدف، بازسازی «تصویر بزرگ» است — پیش از آن که با
            عنوان دکتر، به میدان عمل یا پژوهش قدم بگذارید.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#bsc"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-blue-600/30 transition hover:shadow-cyan-500/40"
            >
              شروع مرور مسیر
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12H5m7-7-7 7 7 7" />
              </svg>
            </a>
            <a href="#bi" className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-blue-100 transition hover:bg-white/10">
              معماری هوشمندی کسب‌وکار
            </a>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            {[
              { v: totalCourses, l: "درس تخصصی و نیمه‌تخصصی" },
              { v: totalResources, l: "منبع مرجع" },
              { v: totalTerms, l: "واژه تخصصی دوزبانه" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-4 text-center">
                <dt className="num-ltr text-3xl font-black text-white">{s.v.toLocaleString("fa-IR")}+</dt>
                <dd className="mt-1 text-[11px] leading-5 text-blue-200/70">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Journey visual */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-10 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative space-y-4">
            {[
              { n: "۰۱", fa: "کارشناسی", en: "B.Sc.", d: "زبان مشترک مدیریت، داده و سیستم", delay: "0s" },
              { n: "۰۲", fa: "کارشناسی ارشد", en: "M.Sc. ITM", d: "ورود به گرایش؛ انبار داده، داده‌کاوی، DSS", delay: "0.15s" },
              { n: "۰۳", fa: "دکتری", en: "Ph.D. ITM", d: "نظریه‌پردازی، روش‌شناسی، سهم اصیل در دانش", delay: "0.3s" },
            ].map((s, i) => (
              <div
                key={s.n}
                className="glass-strong card-hover animate-fade-up flex items-center gap-4 rounded-2xl p-5"
                style={{ animationDelay: s.delay, marginInlineStart: `${i * 28}px` }}
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-400/20 text-xl font-black text-cyan-200 ring-1 ring-cyan-300/30">
                  {s.n}
                </span>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-lg font-extrabold text-white">{s.fa}</h3>
                    <span className="ltr text-xs text-blue-300/70">{s.en}</span>
                  </div>
                  <p className="mt-1 text-sm text-blue-100/70">{s.d}</p>
                </div>
                {i === 2 && (
                  <span className="rounded-full bg-cyan-400/15 px-2.5 py-1 text-[10px] font-bold text-cyan-200 ring-1 ring-cyan-300/30">شما اینجایید</span>
                )}
              </div>
            ))}
            <div className="glass animate-float mr-auto flex w-fit items-center gap-3 rounded-2xl px-5 py-3 text-sm">
              <span className="text-2xl">🎓</span>
              <div>
                <p className="font-bold text-white">فارغ‌التحصیلی</p>
                <p className="text-xs text-blue-200/70">دکتر مدیریت فناوری اطلاعات — گرایش هوشمندی کسب‌وکار</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#bsc" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-blue-300/50 transition hover:text-blue-200" aria-label="پایین">
        <svg viewBox="0 0 24 24" className="h-7 w-7 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
