import type { Course } from "../data/types";
import { cn } from "../utils/cn";

interface Props {
  course: Course;
  reviewed: boolean;
  onToggle: (id: string) => void;
  onOpen: (course: Course) => void;
}

const typeColor: Record<string, string> = {
  "پایه": "bg-slate-500/20 text-slate-200 ring-slate-400/30",
  "اصلی": "bg-blue-500/20 text-blue-200 ring-blue-400/30",
  "الزامی": "bg-blue-500/20 text-blue-200 ring-blue-400/30",
  "تخصصی": "bg-cyan-500/20 text-cyan-200 ring-cyan-400/30",
  "اختیاری": "bg-indigo-500/20 text-indigo-200 ring-indigo-400/30",
  "سمینار/رساله": "bg-violet-500/20 text-violet-200 ring-violet-400/30",
};

export function BIDots({ level }: { level?: number }) {
  return (
    <span className="flex items-center gap-0.5" title="میزان ارتباط با هوشمندی کسب‌وکار">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            (level ?? 0) >= i ? "bg-cyan-300 shadow-[0_0_6px_rgba(103,232,249,0.9)]" : "bg-white/15"
          )}
        />
      ))}
    </span>
  );
}

export default function CourseCard({ course, reviewed, onToggle, onOpen }: Props) {
  return (
    <article
      className={cn(
        "glass card-hover group relative flex cursor-pointer flex-col rounded-2xl p-5",
        reviewed && "ring-1 ring-cyan-400/40"
      )}
      onClick={() => onOpen(course)}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <span className={cn("rounded-md px-2 py-0.5 text-[10px] font-bold ring-1", typeColor[course.type])}>{course.type}</span>
        <div className="flex items-center gap-2">
          <BIDots level={course.biRelevance} />
          <span className="num-ltr rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-blue-200/70">{course.credits} واحد</span>
        </div>
      </div>
      <h4 className="text-base font-extrabold leading-7 text-white">{course.fa}</h4>
      <p className="ltr mt-0.5 text-right text-[11px] text-blue-300/70" dir="ltr">
        {course.en}
      </p>
      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-blue-100/70">{course.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {course.terms.slice(0, 3).map((t) => (
          <span key={t.en} className="ltr rounded-md bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-200/80 ring-1 ring-blue-400/15">
            {t.en}
          </span>
        ))}
        {course.terms.length > 3 && <span className="rounded-md px-1 text-[10px] text-blue-300/60">+{course.terms.length - 3}</span>}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
        <span className="text-xs text-blue-200/60">{course.resources.length} منبع مرجع</span>
        <label
          className="flex cursor-pointer select-none items-center gap-2 text-xs text-blue-100/80"
          onClick={(e) => e.stopPropagation()}
        >
          <input type="checkbox" className="peer sr-only" checked={reviewed} onChange={() => onToggle(course.id)} />
          <span className="flex h-4 w-4 items-center justify-center rounded border border-blue-300/40 transition peer-checked:border-cyan-300 peer-checked:bg-cyan-400/80">
            {reviewed && (
              <svg viewBox="0 0 24 24" className="h-3 w-3 text-navy-950" fill="none" stroke="currentColor" strokeWidth="3.5">
                <path d="m5 12 5 5L20 7" />
              </svg>
            )}
          </span>
          مرور شد
        </label>
      </div>
      <span className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition group-hover:opacity-100" />
    </article>
  );
}
