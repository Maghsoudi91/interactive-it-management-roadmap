import { goldenBooks, journals } from "../data/bi";

export default function LibrarySection() {
  return (
    <section id="library" className="relative scroll-mt-28 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="reveal mb-10 max-w-3xl">
          <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-bold text-cyan-200">قفسه طلایی</span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">دوازده کتاب و مقاله‌ای که باید همیشه دم دست باشد</h2>
          <p className="ltr mt-1 text-xs text-blue-300/70">The Golden Shelf of an ITM/BI Scholar</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {goldenBooks.map((b, i) => (
            <div key={b.title} className="glass card-hover reveal flex gap-4 rounded-2xl p-4" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <div className="flex h-20 w-14 shrink-0 flex-col items-center justify-between rounded-md bg-gradient-to-b from-blue-500 to-blue-800 p-1.5 shadow-lg shadow-blue-900/50 ring-1 ring-white/20">
                <span className="h-1 w-full rounded bg-white/30" />
                <span className="num-ltr text-lg font-black text-white/90">{(i + 1).toString().padStart(2, "0")}</span>
                <span className="h-1 w-full rounded bg-white/30" />
              </div>
              <div className="min-w-0">
                <p className="ltr text-right text-sm font-extrabold leading-6 text-white" dir="ltr">
                  {b.title}
                </p>
                <p className="ltr text-right text-xs text-blue-300/80" dir="ltr">
                  {b.authors}
                </p>
                <p className="mt-1.5 text-xs leading-6 text-blue-100/80">{b.why}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Journals */}
        <div className="reveal mt-20">
          <div className="mb-8 max-w-3xl">
            <h3 className="text-2xl font-black text-white sm:text-3xl">نشریات مرجع برای مطالعه و انتشار</h3>
            <p className="ltr mt-1 text-xs text-blue-300/70">Where to Read — and Where to Publish</p>
            <p className="mt-3 text-sm leading-7 text-blue-100/70">
              «سبد هشت‌گانه» انجمن سیستم‌های اطلاعاتی (AIS Senior Scholars' Basket) معیار اعتبار در رشته است؛ در کنار آن، نشریات تخصصی BI و
              تحلیلگری خانه اصلی پژوهش‌های کاربردی هستند.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
            <table className="w-full text-sm">
              <thead className="bg-blue-600/20 text-right text-xs text-cyan-100">
                <tr>
                  <th className="px-4 py-3 font-bold">نشریه</th>
                  <th className="hidden px-4 py-3 font-bold sm:table-cell">حوزه تمرکز</th>
                  <th className="px-4 py-3 font-bold">رده</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {journals.map((j) => (
                  <tr key={j.abbr} className="bg-white/[0.02] transition hover:bg-white/[0.06]">
                    <td className="px-4 py-3">
                      <p className="ltr text-right font-bold text-white" dir="ltr">
                        {j.name}
                      </p>
                      <p className="ltr text-right text-[11px] text-blue-300/70" dir="ltr">
                        {j.abbr}
                      </p>
                    </td>
                    <td className="hidden px-4 py-3 text-blue-100/80 sm:table-cell">{j.focus}</td>
                    <td className="px-4 py-3">
                      <span className="ltr inline-block rounded-md bg-cyan-500/15 px-2 py-0.5 text-[11px] font-bold text-cyan-200 ring-1 ring-cyan-400/30">
                        {j.tier}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
