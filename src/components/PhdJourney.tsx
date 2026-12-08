const steps = [
  {
    fa: "دروس آموزشی",
    en: "Coursework",
    time: "سال ۱",
    desc: "فلسفه علم، نظریه‌های IS، تحلیل چندمتغیره، روش‌های کیفی و علم طراحی، دروس گرایش. هدف: ساخت جعبه‌ابزار نظری و روشی.",
    tip: "از همین ترم اول، دفترچه «ایده‌های رساله» داشته باشید.",
  },
  {
    fa: "آزمون جامع",
    en: "Comprehensive Exam",
    time: "پایان سال ۱ یا ۲",
    desc: "سنجش تسلط بر بدنه دانش رشته: نظریه‌ها، روش‌شناسی و حوزه تخصصی. کتبی و شفاهی.",
    tip: "مقالات مروری MISQ و ISR و کتاب Sharda/Delen را محور مرور قرار دهید.",
  },
  {
    fa: "پروپوزال",
    en: "Dissertation Proposal",
    time: "سال ۲",
    desc: "بیان مسئله، شکاف پژوهشی، چارچوب نظری، پرسش‌ها، طرح روش‌شناختی و سهم مورد انتظار. دفاع در برابر کمیته.",
    tip: "شکاف باید هم نظری معنادار باشد و هم برای سازمان‌ها مهم؛ «هم rigor هم relevance».",
  },
  {
    fa: "پژوهش و انتشار",
    en: "Research & Publication",
    time: "سال ۲ تا ۴",
    desc: "گردآوری داده، مدل‌سازی، اعتبارسنجی، نگارش و انتشار حداقل یک مقاله در نشریه معتبر (ISI/Scopus) به‌عنوان شرط دفاع.",
    tip: "مقاله را از فصل‌های رساله «تراش» دهید، نه برعکس. به داوران با احترام و مستند پاسخ دهید.",
  },
  {
    fa: "دفاع نهایی",
    en: "Dissertation Defense",
    time: "سال ۴ تا ۵",
    desc: "پیش‌دفاع، داوری داخلی و خارجی، دفاع نهایی. ارائه ۳۰ تا ۴۰ دقیقه‌ای و پاسخ به پرسش‌های هیئت داوران.",
    tip: "سه چیز را روشن بگویید: مسئله، سهم اصیل، محدودیت‌ها. صداقت علمی مهم‌ترین امتیاز است.",
  },
  {
    fa: "پس از دکتری",
    en: "Beyond the PhD",
    time: "آینده",
    desc: "هیئت علمی، پسادکتری، رهبری واحد داده و تحلیل (CDO/CAO)، مشاوره تحول دیجیتال، یا کارآفرینی داده‌محور.",
    tip: "رساله پایان نیست؛ آغاز یک برنامه پژوهشی ده‌ساله است.",
  },
];

export default function PhdJourney() {
  return (
    <section id="journey" className="relative scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="reveal mb-10 text-center">
          <span className="glass inline-block rounded-full px-4 py-1.5 text-xs font-bold text-cyan-200">مسیر رساله</span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">نقاط عطف دوره دکتری</h2>
          <p className="ltr mt-1 text-xs text-blue-300/70">PhD Milestones — From Coursework to Defense</p>
        </div>

        <div className="relative">
          <div className="glow-line absolute right-1/2 top-0 hidden h-full w-0.5 translate-x-1/2 md:block" />
          <div className="space-y-6 md:space-y-0">
            {steps.map((s, i) => {
              const right = i % 2 === 0;
              return (
                <div key={s.en} className={`reveal relative md:grid md:grid-cols-2 md:gap-12 ${i > 0 ? "md:-mt-6" : ""}`}>
                  <div className={right ? "md:col-start-1" : "md:col-start-2"}>
                    <div className="glass card-hover relative rounded-2xl p-5">
                      <span className="absolute right-5 -top-3 rounded-full bg-gradient-to-l from-blue-600 to-cyan-500 px-3 py-0.5 text-[10px] font-bold text-white shadow-lg shadow-blue-600/40">
                        {s.time}
                      </span>
                      <div className="mt-1 flex items-baseline gap-2">
                        <h3 className="text-lg font-black text-white">{s.fa}</h3>
                        <span className="ltr text-[11px] text-blue-300/70">{s.en}</span>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-blue-100/80">{s.desc}</p>
                      <p className="mt-3 rounded-xl bg-cyan-500/10 px-3 py-2 text-xs leading-6 text-cyan-100/90 ring-1 ring-cyan-400/20">💡 {s.tip}</p>
                    </div>
                  </div>
                  <span className="absolute right-1/2 top-8 hidden h-5 w-5 translate-x-1/2 items-center justify-center rounded-full bg-navy-900 ring-2 ring-cyan-400 md:flex">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
