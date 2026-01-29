import Link from "next/link";

const HELP_TOPICS = [
  {
    title: "Créer un compte",
    desc: "كيفاش تسجّل حساب جديد وتكمّل المعلومات ديالك.",
    steps: [
      "مشي لصفحة Register",
      "عمّر الإسم + الإيميل + الباسوورد",
      "ضغط على Create account",
      "دخّل للحساب من Login",
    ],
    cta: { label: "Go to Register", href: "/register" },
  },
  {
    title: "Se connecter",
    desc: "إلا عندك حساب، كيفاش تدخل بسرعة وبلا مشاكل.",
    steps: [
      "مشي لصفحة Login",
      "دخل الإيميل والباسوورد",
      "إلا نسيتي الباسوورد، تواصل معنا",
    ],
    cta: { label: "Go to Login", href: "/login" },
  },
  {
    title: "Dashboard",
    desc: "شنو تقدر تدير فـ Dashboard وكيفاش تستعملو.",
    steps: [
      "دخل لDashboard",
      "اختار الخدمة اللي باغي (مثلا: تنظيم المسار/المواعيد)",
      "تبّع التعليمات خطوة بخطوة",
    ],
    cta: { label: "Open Dashboard", href: "/dashboard" },
  },
  {
    title: "Problèmes fréquents",
    desc: "أشهر المشاكل والحلول ديالها.",
    steps: [
      "كدير 404؟ تأكد من الروابط والمسارات فـ app/",
      "الموقع ماكيتحدّثش؟ خاص git push",
      "build كيسقط؟ شوف error ف terminal و Vercel logs",
    ],
    cta: { label: "About the project", href: "/about" },
  },
];

const FAQ = [
  {
    q: "واش أي تعديل فالكود كيبان فالموقع مباشرة؟",
    a: "لا. خاصك تدير git add ثم git commit ثم git push باش Vercel يدير Deploy جديد.",
  },
  {
    q: "علاش كيطلع 404 فـ Vercel؟",
    a: "إما الرابط ديال deployment ماشي هو الصحيح، أو المشروع ماشي current، أو كاين مشكل ف route/page.tsx. شوف Deployments وخلي آخر واحد هو Current.",
  },
  {
    q: "نقدر نبدّل اسم المشروع والرابط؟",
    a: "نعم: Settings > Project Name. إلا كانت السمية متاحة غادي يتبدّل الرابط.",
  },
];

export default function AidePage() {
  return (
    <main className="min-h-screen px-6 py-10 md:px-10">
      {/* Header */}
      <div className="mx-auto max-w-5xl">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Aide</h1>
            <p className="mt-2 text-sm text-neutral-600">
              مرحبا 👋 هنا غادي تلقى مساعدة باش تستعمل المنصة ديال{" "}
              <span className="font-medium">FST E-Campus</span> بلا تعقيد.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-neutral-50"
          >
            ← Home
          </Link>
        </div>

        {/* Search */}
        <div className="mt-6 rounded-2xl border bg-white p-4 shadow-sm">
          <label className="text-sm font-medium">Recherche rapide</label>
          <p className="mt-1 text-xs text-neutral-600">
            قلّب فالمواضيع: “login”, “dashboard”, “compte”...
          </p>
          <input
            placeholder="Ex: login, register, 404..."
            className="mt-3 w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-neutral-200"
          />
          <p className="mt-2 text-xs text-neutral-500">
            (هاد الSearch دابا غير UI، إلا بغيتي نخدموه بالفلترة نقادوه بسهولة)
          </p>
        </div>

        {/* Topics */}
        <h2 className="mt-10 text-xl font-semibold">Guides rapides</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {HELP_TOPICS.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm text-neutral-600">{t.desc}</p>

              <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm text-neutral-700">
                {t.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>

              <div className="mt-5 flex items-center justify-between">
                <Link
                  href={t.cta.href}
                  className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                >
                  {t.cta.label}
                </Link>

                <span className="text-xs text-neutral-500">
                  Besoin d’aide? ↓
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <h2 className="mt-10 text-xl font-semibold">FAQ</h2>
        <div className="mt-4 space-y-3">
          {FAQ.map((f) => (
            <details
              key={f.q}
              className="rounded-2xl border bg-white p-4 shadow-sm"
            >
              <summary className="cursor-pointer text-sm font-medium">
                {f.q}
              </summary>
              <p className="mt-2 text-sm text-neutral-700">{f.a}</p>
            </details>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-10 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2 text-sm text-neutral-600">
            إلى بقات شي مشكلة، صيفط لينا التفاصيل: شنو درتي + شنو خرج ليك فـ
            error + Screenshot.
          </p>

          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-sm">
              <div className="font-medium">Support</div>
              <div className="text-neutral-600">support@fst-ecampus.ma</div>
            </div>

            <div className="flex gap-3">
              <Link
                href="/about"
                className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-neutral-50"
              >
                About
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} FST E-Campus — Aide
        </p>
      </div>
    </main>
  );
}