import { useCallback, useMemo, useState } from "react";
import ThreeBackground from "./components/ThreeBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StageSection from "./components/StageSection";
import BISection from "./components/BISection";
import TheoriesSection from "./components/TheoriesSection";
import PhdJourney from "./components/PhdJourney";
import LibrarySection from "./components/LibrarySection";
import Footer from "./components/Footer";
import CourseModal from "./components/CourseModal";
import { bachelor } from "./data/bachelor";
import { master } from "./data/master";
import { phd } from "./data/phd";
import type { Course } from "./data/types";
import { useProgress } from "./hooks/useProgress";
import { useReveal } from "./hooks/useReveal";
import { cn } from "./utils/cn";

const stages = [bachelor, master, phd];

export default function App() {
  const [selected, setSelected] = useState<Course | null>(null);
  const [search, setSearch] = useState("");
  const [biOnly, setBiOnly] = useState(false);
  const { reviewed, toggle, reset } = useProgress();

  const allCourses = useMemo(
    () => stages.flatMap((s) => [...s.coreCourses, ...(s.tracks?.flatMap((t) => t.courses) ?? [])]),
    []
  );
  const totals = useMemo(
    () => ({
      courses: allCourses.length,
      resources: allCourses.reduce((a, c) => a + c.resources.length, 0),
      terms: allCourses.reduce((a, c) => a + c.terms.length, 0),
    }),
    [allCourses]
  );
  const progress = Math.round((reviewed.size / allCourses.length) * 100);

  useReveal([search, biOnly]);

  const close = useCallback(() => setSelected(null), []);

  return (
    <div className="relative min-h-screen">
      <ThreeBackground />
      <Navbar progress={progress} />

      <main>
        <Hero totalCourses={totals.courses} totalResources={totals.resources} totalTerms={totals.terms} />

        {/* Toolbar: search & filter */}
        <div className="sticky top-[68px] z-40 mx-auto max-w-7xl px-4">
          <div className="glass-strong flex flex-col gap-3 rounded-2xl p-3 shadow-xl shadow-blue-950/40 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-300/60" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجو در دروس، واژگان و منابع… (مثلاً: انبار داده، Kimball، SEM)"
                className="w-full rounded-xl bg-white/5 py-2.5 pr-10 pl-4 text-sm text-white placeholder:text-blue-300/40 ring-1 ring-white/10 transition focus:bg-white/10 focus:outline-none focus:ring-cyan-400/50"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-blue-300/60 hover:text-white" aria-label="پاک کردن">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBiOnly((b) => !b)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition",
                  biOnly ? "bg-gradient-to-l from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-blue-100 ring-1 ring-white/10 hover:bg-white/10"
                )}
              >
                <span className="flex gap-0.5">
                  {[1, 2, 3].map((i) => (
                    <span key={i} className={cn("h-1.5 w-1.5 rounded-full", biOnly ? "bg-white" : "bg-cyan-300")} />
                  ))}
                </span>
                فقط دروس هسته BI
              </button>
              {reviewed.size > 0 && (
                <button onClick={reset} className="rounded-xl bg-white/5 px-3 py-2.5 text-xs text-blue-200/80 ring-1 ring-white/10 transition hover:bg-white/10" title="پاک کردن پیشرفت">
                  بازنشانی ({reviewed.size.toLocaleString("fa-IR")})
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Path connector intro */}
        <div className="mx-auto mt-14 max-w-7xl px-4">
          <div className="reveal flex items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-400/40" />
            <p className="text-center text-sm font-bold text-blue-200/80">مرور مسیر، مقطع به مقطع</p>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-400/40" />
          </div>
        </div>

        {stages.map((s, i) => (
          <StageSection
            key={s.id}
            stage={s}
            index={i}
            reviewed={reviewed}
            onToggle={toggle}
            onOpen={setSelected}
            search={search}
            biOnly={biOnly}
          />
        ))}

        <PhdJourney />
        <BISection />
        <TheoriesSection />
        <LibrarySection />
      </main>

      <Footer />

      <CourseModal course={selected} onClose={close} reviewed={selected ? reviewed.has(selected.id) : false} onToggle={toggle} />
    </div>
  );
}
