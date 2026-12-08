export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="glass rounded-3xl p-8 text-center">
          <p className="text-2xl font-black text-white">🎓 مسیر طی شد؛ اکنون نوبت ساختن است.</p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-blue-100/75">
            دکتری پایان یادگیری نیست، بلکه گواهی آغاز توانایی یادگیری مستقل است. آنچه در این نقشه راه مرور کردید، شالوده‌ای است برای
            پژوهشی که سازمان‌ها را هوشمندتر و تصمیم‌ها را عادلانه‌تر و دقیق‌تر کند.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 text-xs text-blue-300/60 sm:flex-row">
          <div className="text-center sm:text-right">
            <p>نقشه راه تحصیلی دکتری مدیریت فناوری اطلاعات — با تمرکز بر هوشمندی کسب‌وکار</p>
            <p className="mt-1">محتوا بر اساس سرفصل‌های مصوب وزارت علوم و منابع مرجع بین‌المللی گردآوری شده است.</p>
          </div>

          <div className="ltr text-center sm:text-left" dir="ltr">
            <p className="text-blue-200/70">
              Created by{" "}
              <a
                href="https://scholar.google.com/citations?hl=en&user=IXSuDEgAAAAJ&view_op=list_works&sortby=pubdate"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-100 underline-offset-4 transition hover:text-cyan-200 hover:underline"
              >
                Mehrdad Maghsoudi
              </a>
            </p>
            <p className="mt-0.5">
              <a href="mailto:M_Maghsoudi@sbu.ac.ir" className="transition hover:text-cyan-200">
                M_Maghsoudi@sbu.ac.ir
              </a>
            </p>
            <p className="mt-0.5">Management and Accounting Faculty, Shahid Beheshti University, Tehran, Iran</p>
            <p className="mt-0.5 text-[11px] text-blue-300/50">Applied Data Science · Artificial Intelligence · Business Analytics · Social Network Analysis</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
