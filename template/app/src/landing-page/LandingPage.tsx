import { useState } from "react";

type Language = "en" | "ar";

const copy = {
  en: {
    nav: ["About", "Divisions", "Principles", "Vision"],
    eyebrow: "A unified corporate identity",
    heroTitle: "Building a connected future.",
    heroText:
      "VIVANTIA NOVA brings its corporate vision together across logistics, medical, construction, and contracts.",
    explore: "Explore our divisions",
    discover: "Discover our vision",
    aboutLabel: "Who we are",
    aboutTitle: "One identity. Distinct areas of focus.",
    aboutText:
      "VIVANTIA NOVA is presented through a shared corporate identity and a portfolio of four divisions. This website introduces that structure and provides a clear starting point for learning about each area.",
    divisionsLabel: "Our divisions",
    divisionsTitle: "Four divisions. One connected identity.",
    divisionsText:
      "Explore the four areas represented within the VIVANTIA NOVA portfolio.",
    divisionNames: ["Logistics", "Medical", "Construction", "Contracts"],
    divisionDescriptions: [
      "A dedicated area for logistics-related services and operations.",
      "A dedicated area for medical-sector activities and services.",
      "A dedicated area for construction-related activities and projects.",
      "A dedicated area for contracts, agreements, and related services.",
    ],
    principlesLabel: "Our principles",
    principlesTitle: "A thoughtful approach to how we work.",
    principles: [
      ["Clarity", "Clear communication and an understandable corporate structure."],
      ["Responsibility", "A considered approach to commitments and decisions."],
      ["Collaboration", "Connected thinking across distinct areas of focus."],
    ],
    visionLabel: "Our vision",
    visionTitle: "Progress through connection.",
    visionText:
      "Our corporate direction is expressed through a connected portfolio, with each division contributing its own area of focus under the VIVANTIA NOVA identity.",
    contactLabel: "Get in touch",
    contactTitle: "Start a conversation with VIVANTIA NOVA.",
    contactText:
      "Official contact details and inquiry channels will be published here once confirmed.",
    footer: "All rights reserved.",
    language: "العربية",
  },
  ar: {
    nav: ["من نحن", "قطاعاتنا", "مبادئنا", "رؤيتنا"],
    eyebrow: "هوية مؤسسية موحّدة",
    heroTitle: "نبني مستقبلاً مترابطاً.",
    heroText:
      "تجمع VIVANTIA NOVA رؤيتها المؤسسية عبر قطاعات الخدمات اللوجستية والطبية والإنشاءات والعقود.",
    explore: "استكشف قطاعاتنا",
    discover: "اكتشف رؤيتنا",
    aboutLabel: "من نحن",
    aboutTitle: "هوية واحدة. مجالات تركيز متعددة.",
    aboutText:
      "تُقدّم VIVANTIA NOVA من خلال هوية مؤسسية مشتركة ومحفظة تضم أربعة قطاعات. يعرّف هذا الموقع بهذا الهيكل ويوفر نقطة بداية واضحة للتعرّف على كل مجال.",
    divisionsLabel: "قطاعاتنا",
    divisionsTitle: "أربعة قطاعات بهوية واحدة مترابطة.",
    divisionsText: "استكشف المجالات الأربعة ضمن محفظة VIVANTIA NOVA.",
    divisionNames: ["الخدمات اللوجستية", "القطاع الطبي", "الإنشاءات", "العقود"],
    divisionDescriptions: [
      "مجال مخصص للخدمات والعمليات المرتبطة بالخدمات اللوجستية.",
      "مجال مخصص للأنشطة والخدمات المرتبطة بالقطاع الطبي.",
      "مجال مخصص للأنشطة والمشاريع المرتبطة بالإنشاءات.",
      "مجال مخصص للعقود والاتفاقيات والخدمات ذات الصلة.",
    ],
    principlesLabel: "مبادئنا",
    principlesTitle: "نهج مدروس في طريقة عملنا.",
    principles: [
      ["الوضوح", "تواصل واضح وهيكل مؤسسي مفهوم."],
      ["المسؤولية", "نهج متأنٍ في الالتزامات والقرارات."],
      ["التعاون", "تفكير مترابط عبر مجالات تركيز متنوعة."],
    ],
    visionLabel: "رؤيتنا",
    visionTitle: "التقدم من خلال الترابط.",
    visionText:
      "يتجسد توجهنا المؤسسي في محفظة مترابطة، ويسهم كل قطاع بمجال تركيزه ضمن هوية VIVANTIA NOVA.",
    contactLabel: "تواصل معنا",
    contactTitle: "ابدأ حواراً مع VIVANTIA NOVA.",
    contactText:
      "ستُنشر بيانات التواصل الرسمية وقنوات الاستفسار هنا بعد اعتمادها.",
    footer: "جميع الحقوق محفوظة.",
    language: "English",
  },
} as const;

const divisionMarks = ["01", "02", "03", "04"];

export function LandingPage() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];
  const isArabic = language === "ar";

  return (
    <div
      lang={language}
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#f5f2eb] text-[#142d27]"
    >
      <header className="relative z-20 border-b border-[#142d27]/10 bg-[#f5f2eb]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="VIVANTIA NOVA home">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#173a31] text-sm font-semibold tracking-tight text-[#e8d8b8]">
              VN
            </span>
            <span className="text-sm font-semibold tracking-[0.19em] sm:text-base">
              VIVANTIA NOVA
            </span>
          </a>
          <nav aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"} className="hidden items-center gap-7 lg:flex">
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={["#about", "#divisions", "#principles", "#vision"][index]}
                className="text-sm text-[#42564e] transition hover:text-[#b18b55]"
              >
                {item}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setLanguage(isArabic ? "en" : "ar")}
            className="rounded-full border border-[#173a31]/20 px-4 py-2 text-xs font-semibold tracking-wide transition hover:bg-[#173a31] hover:text-white"
          >
            {t.language}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate bg-[#173a31] text-[#f5f2eb]">
          <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-32 -top-40 size-[34rem] rounded-full border border-[#d4bd95]/20" />
            <div className="absolute -right-12 -top-20 size-[25rem] rounded-full border border-[#d4bd95]/20" />
            <div className="absolute -bottom-64 -left-24 size-[34rem] rounded-full bg-[#d4bd95]/[0.07] blur-3xl" />
          </div>
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:py-40">
            <div className="max-w-3xl">
              <p className="mb-7 text-xs font-semibold uppercase tracking-[0.28em] text-[#d4bd95]">
                {t.eyebrow}
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                {t.heroTitle}
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-8 text-[#e5e2d8]/75 sm:text-lg">
                {t.heroText}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#divisions"
                  className="inline-flex items-center rounded-full bg-[#d4bd95] px-6 py-3.5 text-sm font-semibold text-[#173a31] transition hover:bg-[#e6d6b7]"
                >
                  {t.explore}
                  <span aria-hidden="true" className={isArabic ? "mr-3" : "ml-3"}>↗</span>
                </a>
                <a
                  href="#vision"
                  className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#d4bd95] hover:text-[#d4bd95]"
                >
                  {t.discover}
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div className="aspect-[4/5] rounded-t-[12rem] rounded-b-[2rem] border border-[#d4bd95]/40 p-3">
                <div className="flex h-full flex-col justify-between rounded-t-[11rem] rounded-b-[1.4rem] bg-gradient-to-b from-[#244b40] to-[#102a24] p-8">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#d4bd95]/80">
                    <span>VN / 2027</span>
                    <span>VIVANTIA NOVA</span>
                  </div>
                  <div className="relative flex items-center justify-center py-10">
                    <div className="absolute size-56 rounded-full border border-[#d4bd95]/30" />
                    <div className="absolute size-40 rounded-full border border-[#d4bd95]/30" />
                    <div className="flex size-28 items-center justify-center rounded-full bg-[#d4bd95] text-3xl font-light tracking-tight text-[#173a31]">
                      VN
                    </div>
                  </div>
                  <div className="flex items-end justify-between border-t border-white/15 pt-5">
                    <span className="max-w-[10rem] text-xs leading-5 text-white/65">{t.eyebrow}</span>
                    <span className="text-2xl font-light text-[#d4bd95]">01—04</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-[10px] uppercase tracking-[0.24em] text-white/45 sm:px-8">
              <span>VIVANTIA NOVA</span>
              <span>{isArabic ? "هوية مؤسسية موحّدة" : "A connected corporate identity"}</span>
              <span>01 / 04</span>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a27c49]">{t.aboutLabel}</p>
          <div>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{t.aboutTitle}</h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#52645c]">{t.aboutText}</p>
          </div>
        </section>

        <section id="divisions" className="bg-[#e9e5dc] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a27c49]">{t.divisionsLabel}</p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{t.divisionsTitle}</h2>
              <p className="mt-5 leading-7 text-[#52645c]">{t.divisionsText}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.divisionNames.map((name, index) => (
                <article key={name} className="group flex min-h-64 flex-col justify-between rounded-2xl border border-[#173a31]/10 bg-[#f5f2eb] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="text-xs tracking-[0.2em] text-[#a27c49]">{divisionMarks[index]}</span>
                    <span aria-hidden="true" className="text-2xl text-[#a27c49] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-[#52645c]">{t.divisionDescriptions[index]}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="principles" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a27c49]">{t.principlesLabel}</p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{t.principlesTitle}</h2>
            </div>
            <div className="divide-y divide-[#173a31]/15 border-y border-[#173a31]/15">
              {t.principles.map(([title, description], index) => (
                <div key={title} className="grid gap-3 py-7 sm:grid-cols-[5rem_1fr] sm:gap-6">
                  <span className="text-xs tracking-[0.2em] text-[#a27c49]">0{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#52645c]">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vision" className="bg-[#173a31] py-24 text-[#f5f2eb] sm:py-32">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4bd95]">{t.visionLabel}</p>
            <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">{t.visionTitle}</h2>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/65">{t.visionText}</p>
          </div>
        </section>

        <section id="contact" className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a27c49]">{t.contactLabel}</p>
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{t.contactTitle}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#52645c]">{t.contactText}</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#173a31]/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-[#52645c] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-semibold tracking-[0.18em] text-[#173a31]">VIVANTIA NOVA</span>
          <span>© {new Date().getFullYear()} VIVANTIA NOVA. {t.footer}</span>
        </div>
      </footer>
    </div>
  );
}
