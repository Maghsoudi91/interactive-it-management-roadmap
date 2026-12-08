import { useEffect } from "react";
import type { Course } from "../data/types";
import { BIDots } from "./CourseCard";
import { cn } from "../utils/cn";

interface Props {
  course: Course | null;
  onClose: () => void;
  reviewed: boolean;
  onToggle: (id: string) => void;
}

const kindStyle: Record<string, string> = {
  "کتاب": "bg-blue-500/20 text-blue-200",
  "کتاب فارسی": "bg-emerald-500/20 text-emerald-200",
  "مقاله": "bg-cyan-500/20 text-cyan-200",
  "استاندارد": "bg-amber-500/20 text-amber-200",
  "ابزار": "bg-violet-500/20 text-violet-200",
};

export default function CourseModal({ course, onClose, reviewed, onToggle }: Props) {
  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="glass-strong scrollbar-thin animate-fade-up relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl shadow-2xl shadow-blue-950 sm:rounded-3xl">
        {/* header */}
        <div className="sticky top-0 z-10 border-b border-white/10 bg-navy-900/85 px-6 py-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-500/20 px-2 py-0.5 text-[11px] font-bold text-blue-200 ring-1 ring-blue-400/30">{course.type}</span>
                <span className="num-ltr rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-blue-200/80">{course.credits} واحد</span>
                <span className="flex items-center gap-1.5 text-[11px] text-cyan-200/80">
                  ارتباط با BI <BIDots level={course.biRelevance} />
                </span>
              </div>
              <h3 className="text-xl font-black leading-8 text-white sm:text-2xl">{course.fa}</h3>
              <p className="ltr mt-1 text-right text-sm text-blue-300/80" dir="ltr">
                {course.en}
              </p>
            </div>
            <button onClick={onClose} className="rounded-xl p-2 text-blue-200 transition hover:bg-white/10" aria-label="بستن">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="space-y-8 px-6 py-6 sm:px-8">
          {/* summary */}
          <section>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-cyan-200">
              <span className="h-5 w-1 rounded-full bg-cyan-400" /> چیستی و چرایی درس
            </h4>
            <p className="leading-8 text-blue-50/85">{course.summary}</p>
          </section>

          {/* outcomes */}
          <section>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-cyan-200">
              <span className="h-5 w-1 rounded-full bg-cyan-400" /> آنچه باید در این درس آموخته می‌شد
              <span className="ltr text-[11px] font-normal text-blue-300/60">Learning Outcomes</span>
            </h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {course.outcomes.map((o, i) => (
                <li key={i} className="flex gap-3 rounded-xl bg-white/[0.04] p-3 text-sm leading-7 text-blue-50/85 ring-1 ring-white/5">
                  <span className="num-ltr mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-[11px] font-bold text-blue-200">
                    {(i + 1).toLocaleString("fa-IR")}
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </section>

          {/* terms */}
          <section>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-cyan-200">
              <span className="h-5 w-1 rounded-full bg-cyan-400" /> واژگان تخصصی کلیدی
              <span className="ltr text-[11px] font-normal text-blue-300/60">Key Terminology</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {course.terms.map((t) => (
                <div key={t.en} className="flex items-center overflow-hidden rounded-xl ring-1 ring-blue-400/20">
                  <span className="bg-blue-500/15 px-3 py-1.5 text-xs font-semibold text-white">{t.fa}</span>
                  <span className="ltr bg-white/[0.04] px-3 py-1.5 text-xs text-cyan-200/90">{t.en}</span>
                </div>
              ))}
            </div>
          </section>

          {/* resources */}
          <section>
            <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-cyan-200">
              <span className="h-5 w-1 rounded-full bg-cyan-400" /> مهم‌ترین منابع مرجع
              <span className="ltr text-[11px] font-normal text-blue-300/60">Core References</span>
            </h4>
            <ol className="space-y-2">
              {course.resources.map((r, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/5">
                  <span className={cn("mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold", kindStyle[r.kind])}>{r.kind}</span>
                  <div className="min-w-0 flex-1">
                    <p className={cn("text-sm font-bold text-white", r.kind !== "کتاب فارسی" && "ltr text-right")} dir={r.kind === "کتاب فارسی" ? "rtl" : "ltr"}>
                      {r.title}
                    </p>
                    <p className={cn("mt-0.5 text-xs text-blue-200/75", r.kind !== "کتاب فارسی" && "ltr text-right")} dir={r.kind === "کتاب فارسی" ? "rtl" : "ltr"}>
                      {r.authors}
                      {r.year && <span className="num-ltr"> · {r.year}</span>}
                    </p>
                    {r.note && <p className="mt-1 text-[11px] text-cyan-200/70">◂ {r.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex items-center justify-between rounded-2xl bg-gradient-to-l from-blue-600/20 to-cyan-500/10 p-4 ring-1 ring-cyan-400/20">
            <p className="text-sm text-blue-100/80">این درس را مرور کردید؟ وضعیت آن را ثبت کنید.</p>
            <button
              onClick={() => onToggle(course.id)}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-bold transition",
                reviewed ? "bg-cyan-400 text-navy-950" : "bg-white/10 text-white hover:bg-white/20"
              )}
            >
              {reviewed ? "✓ مرور شد" : "علامت‌گذاری به‌عنوان مرورشده"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
