import { useMemo, useState } from "react";
import type { Course, Stage } from "../data/types";
import CourseCard from "./CourseCard";
import { cn } from "../utils/cn";

interface Props {
  stage: Stage;
  index: number;
  reviewed: Set<string>;
  onToggle: (id: string) => void;
  onOpen: (c: Course) => void;
  search: string;
  biOnly: boolean;
}

export default function StageSection({ stage, index, reviewed, onToggle, onOpen, search, biOnly }: Props) {
  const [activeTrack, setActiveTrack] = useState<string>("core");

  const filterCourses = (list: Course[]) =>
    list.filter((c) => {
      if (biOnly && (c.biRelevance ?? 0) < 3) return false;
      if (!search.trim()) return true;
      const q = search.trim().toLowerCase();
      return (
        c.fa.includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.summary.includes(q) ||
        c.terms.some((t) => t.en.toLowerCase().includes(q) || t.fa.includes(q)) ||
        c.resources.some((r) => r.title.toLowerCase().includes(q) || r.authors.toLowerCase().includes(q))
      );
    });

  const allCourses = useMemo(
    () => [...stage.coreCourses, ...(stage.tracks?.flatMap((t) => t.courses) ?? [])],
    [stage]
  );
  const stageReviewed = allCourses.filter((c) => reviewed.has(c.id)).length;
  const pct = Math.round((stageReviewed / allCourses.length) * 100);

  const isFiltering = !!search.trim() || biOnly;

  const visibleCore = filterCourses(stage.coreCourses);
  const currentTrack = stage.tracks?.find((t) => t.id === activeTrack);
  const visibleTrack = currentTrack ? filterCourses(currentTrack.courses) : [];

  // when filtering, show everything flattened with group labels
  const groups: { label: string; en: string; emphasis?: boolean; courses: Course[] }[] = isFiltering
    ? [
        { label: "دروس مشترک / اصلی", en: "Core", courses: visibleCore },
        ...(stage.tracks ?? []).map((t) => ({ label: `گرایش ${t.fa}`, en: t.en, emphasis: t.emphasis, courses: filterCourses(t.courses) })),
      ].filter((g) => g.courses.length)
    : [];

  return (
    <section id={stage.id} className="relative scroll-mt-28 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4">
        {/* Stage header */}
        <div className="reveal relative mb-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-2xl font-black text-white shadow-2xl shadow-blue-600/40">
                {(index + 1).toLocaleString("fa-IR").padStart(2, "۰")}
                <span className="absolute -inset-1 -z-10 rounded-3xl bg-blue-500/30 blur-lg" />
              </span>
              <div>
                <p className="ltr text-right text-xs font-semibold tracking-wider text-cyan-300/80" dir="ltr">
                  {stage.en}
                </p>
                <h2 className="text-3xl font-black text-white sm:text-4xl">{stage.fa}</h2>
              </div>
            </div>
            <p className="mt-4 text-lg font-bold text-blue-200">{stage.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="glass rounded-lg px-3 py-1.5 text-blue-100">⏳ {stage.duration}</span>
              <span className="glass rounded-lg px-3 py-1.5 text-blue-100">📚 {stage.credits}</span>
              <span className="glass rounded-lg px-3 py-1.5 text-blue-100">
                🗂 {allCourses.length.toLocaleString("fa-IR")} درس در این نقشه
              </span>
            </div>
            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between text-xs text-blue-200/70">
                <span>پیشرفت مرور این مقطع</span>
                <span className="num-ltr font-bold text-cyan-200">{pct}٪</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-blue-500 transition-all duration-700" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
          <div className="glass rounded-3xl p-6">
            <p className="leading-8 text-blue-50/85">{stage.description}</p>
            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-3 text-xs font-bold text-cyan-200">نقاط عطف مسیر</p>
              <ol className="relative space-y-2.5 border-r-2 border-blue-500/30 pr-5">
                {stage.milestones.map((m, i) => (
                  <li key={i} className="relative text-sm leading-6 text-blue-100/80">
                    <span className="absolute -right-[27px] top-1.5 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-navy-900" />
                    {m}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Tracks */}
        {!isFiltering && stage.tracks && (
          <div className="reveal mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTrack("core")}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-bold transition",
                activeTrack === "core" ? "bg-gradient-to-l from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/30" : "glass text-blue-100 hover:bg-white/10"
              )}
            >
              دروس مشترک
            </button>
            {stage.tracks.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTrack(t.id)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-sm font-bold transition",
                  activeTrack === t.id
                    ? "bg-gradient-to-l from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/30"
                    : "glass text-blue-100 hover:bg-white/10",
                  t.emphasis && activeTrack !== t.id && "ring-1 ring-cyan-400/50"
                )}
              >
                {t.fa}
                {t.emphasis && (
                  <span className="absolute -left-1.5 -top-1.5 flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60" />
                    <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400 text-[9px] text-navy-950">★</span>
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Track description */}
        {!isFiltering && currentTrack && (
          <div
            className={cn(
              "reveal mb-6 rounded-2xl p-5",
              currentTrack.emphasis ? "bg-gradient-to-l from-cyan-500/15 via-blue-600/10 to-transparent ring-1 ring-cyan-400/30" : "glass"
            )}
          >
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-lg font-black text-white">گرایش {currentTrack.fa}</h3>
              <span className="ltr text-xs text-cyan-200/70">{currentTrack.en}</span>
              {currentTrack.emphasis && <span className="rounded-full bg-cyan-400/20 px-2 py-0.5 text-[10px] font-bold text-cyan-200">گرایش محوری این نقشه راه</span>}
            </div>
            <p className="mt-2 text-sm leading-7 text-blue-100/80">{currentTrack.description}</p>
          </div>
        )}

        {/* Course grids */}
        {!isFiltering ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {(activeTrack === "core" ? visibleCore : visibleTrack).map((c) => (
              <div key={c.id} className="reveal">
                <CourseCard course={c} reviewed={reviewed.has(c.id)} onToggle={onToggle} onOpen={onOpen} />
              </div>
            ))}
          </div>
        ) : groups.length ? (
          <div className="space-y-8">
            {groups.map((g) => (
              <div key={g.label}>
                <div className="mb-3 flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-white">{g.label}</h3>
                  <span className="ltr text-xs text-blue-300/60">{g.en}</span>
                  {g.emphasis && <span className="text-cyan-300">★</span>}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {g.courses.map((c) => (
                    <CourseCard key={c.id} course={c} reviewed={reviewed.has(c.id)} onToggle={onToggle} onOpen={onOpen} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl p-8 text-center text-sm text-blue-200/70">در این مقطع، درسی با این فیلتر یافت نشد.</div>
        )}
      </div>
    </section>
  );
}
