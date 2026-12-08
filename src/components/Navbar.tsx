import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const links = [
  { href: "#overview", label: "نمای کلی" },
  { href: "#bsc", label: "کارشناسی" },
  { href: "#msc", label: "ارشد" },
  { href: "#phd", label: "دکتری" },
  { href: "#bi", label: "هوشمندی کسب‌وکار" },
  { href: "#theories", label: "نظریه‌ها" },
  { href: "#library", label: "کتابخانه" },
];

export default function Navbar({ progress }: { progress: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#overview");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = links.map((l) => l.href.slice(1));
      let current = "#overview";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = `#${id}`;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500",
            scrolled ? "glass-strong shadow-lg shadow-blue-950/40" : "bg-transparent"
          )}
        >
          <a href="#overview" className="flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/40">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3 2 8l10 5 10-5-10-5Z" />
                <path d="M6 10.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-5.5" />
                <path d="M22 8v6" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold text-white">نقشه راه دکتری</span>
              <span className="block text-[11px] text-blue-200/80">مدیریت فناوری اطلاعات</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    active === l.href ? "bg-blue-500/20 text-white" : "text-blue-100/75 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex" title="پیشرفت مرور دروس">
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-blue-500 transition-all duration-700" style={{ width: `${progress}%` }} />
              </div>
              <span className="num-ltr text-xs font-bold text-cyan-200">{progress}٪</span>
            </div>
            <button
              onClick={() => setOpen((o) => !o)}
              className="rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden"
              aria-label="منو"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-3 lg:hidden">
            <ul className="grid grid-cols-2 gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm",
                      active === l.href ? "bg-blue-500/20 text-white" : "text-blue-100/80 hover:bg-white/5"
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
