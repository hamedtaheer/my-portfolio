import React, { useMemo, useState, useEffect, useCallback } from "react";

// ✅ ملاحظات سريعة:
// - هذا ملف React واحد لمعرض أعمال (Portfolio) جاهز بالعربي ويدعم RTL.
// - غيّر بيانات الصور داخل مصفوفة IMAGES بالأسفل بوصلات صورك أو ارفعها في /public واستبدل المسارات.
// - الألوان تعتمد على الأخضر والرمادي (هوية عمل احترافية). تقدر تغير قيم Tailwind بسهولة.
// - يوجد: تصفية حسب الفئة، بحث بالكلمات، عارض صور (Lightbox)، قسم خدمات، نبذة، واتساب/إيميل CTA.
// - لا يحتاج مكتبات خارجية؛ Tailwind فقط. جاهز للنشر على Vercel/Netlify.

const BRAND = {
  nameAr: "ورشة عبدالعزيز الطويلعي للحدادة",
  nameEn: "Hamed Taher United Company",
  tagline: "تنفيذ أعمال الزجاج والمعادن باحترافية",
  phoneE164: "966500000000", // ← استبدل برقمك بصيغة دولية بدون +
  whatsappText:
    "مرحبًا، أحتاج عرض سعر لتركيب درابزين/شاور زجاجي. وصلتكم من الموقع.",
  email: "info@example.com", // ← استبدل بإيميلك
  city: "المدينة المنورة", // اختياري
};

// 🖼️ ضع صورك هنا — كل عنصر يمثل مشروعًا واحدًا
// category: اختر من ("درابزين زجاج", "درابزين ستانلس", "درابزين حديد", "شاور زجاج", "أعمال خاصة")
// tip: إن كانت صورك محليًا، ضعها في /public/images واستعمل src: "/images/xxx.jpg"
const IMAGES = [
  {
    id: "g1",
    src:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=1600&q=80&auto=format&fit=crop",
    w: 1600,
    h: 1000,
    title: "درابزين زجاج — فندق",
    category: "درابزين زجاج",
    location: "المدينة المنورة",
  },
  {
    id: "g2",
    src:
      "https://images.unsplash.com/photo-1591696331112-2f9f9f2f5482?w=1600&q=80&auto=format&fit=crop",
    w: 1600,
    h: 1000,
    title: "شاور زجاج مفصّل",
    category: "شاور زجاج",
    location: "جدة",
  },
  {
    id: "g3",
    src:
      "https://images.unsplash.com/photo-1542307281-6d8312a7f95b?w=1600&q=80&auto=format&fit=crop",
    w: 1600,
    h: 1000,
    title: "درابزين ستانلس — درج داخلي",
    category: "درابزين ستانلس",
    location: "الرياض",
  },
  {
    id: "g4",
    src:
      "https://images.unsplash.com/photo-1505692794403-34d4982f88aa?w=1600&q=80&auto=format&fit=crop",
    w: 1600,
    h: 1000,
    title: "درابزين حديد كلاسيكي",
    category: "درابزين حديد",
    location: "ينبع",
  },
  {
    id: "g5",
    src:
      "https://images.unsplash.com/photo-1560448075-bb4caa6c0f11?w=1600&q=80&auto=format&fit=crop",
    w: 1600,
    h: 1000,
    title: "واجهات زجاج سكريت",
    category: "أعمال خاصة",
    location: "الدمام",
  },
];

const CATEGORIES = [
  "الكل",
  "درابزين زجاج",
  "درابزين ستانلس",
  "درابزين حديد",
  "شاور زجاج",
  "أعمال خاصة",
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useKey(key, handler) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === key) handler(e);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [key, handler]);
}

export default function PortfolioSite() {
  const [activeCat, setActiveCat] = useState("الكل");
  const [query, setQuery] = useState("");
  const [viewerIndex, setViewerIndex] = useState(-1); // -1 = مغلق

  const filtered = useMemo(() => {
    let items = IMAGES;
    if (activeCat !== "الكل") {
      items = items.filter((x) => x.category === activeCat);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      items = items.filter(
        (x) =>
          x.title.toLowerCase().includes(q) ||
          x.category.toLowerCase().includes(q) ||
          (x.location || "").toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCat, query]);

  const openViewer = (idx) => setViewerIndex(idx);
  const closeViewer = () => setViewerIndex(-1);
  const next = useCallback(() => {
    setViewerIndex((i) => (i + 1) % filtered.length);
  }, [filtered.length]);
  const prev = useCallback(() => {
    setViewerIndex((i) => (i - 1 + filtered.length) % filtered.length);
  }, [filtered.length]);

  useKey("Escape", () => viewerIndex !== -1 && closeViewer());
  useKey("ArrowRight", () => viewerIndex !== -1 && next());
  useKey("ArrowLeft", () => viewerIndex !== -1 && prev());

  const whatsappHref = useMemo(() => {
    const base = `https://wa.me/${BRAND.phoneE164}`;
    const text = encodeURIComponent(BRAND.whatsappText);
    return `${base}?text=${text}`;
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="flex-1 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white grid place-items-center font-bold">
              HT
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">
                {BRAND.nameAr}
              </h1>
              <p className="text-xs text-gray-500 -mt-0.5">
                {BRAND.nameEn}
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={classNames(
                  "px-3 py-1.5 rounded-full text-sm border",
                  activeCat === cat
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث: درابزين، شاور، مدينة…"
              className="w-44 md:w-64 px-3 py-2 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <a
              href={whatsappHref}
              target="_blank"
              className="px-3 py-2 rounded-xl bg-emerald-700 text-white text-sm hover:bg-emerald-800"
            >
              واتساب
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-100 to-transparent">
        <div className="max-w-6xl mx-auto px-4 py-10 md:py-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold leading-snug text-gray-900">
              {BRAND.tagline}
            </h2>
            <p className="mt-3 text-gray-600">
              خبرة فعلية في تركيب الدرابزينات الزجاجية والستانلس والحديد وتنفيذ الشاورات
              الزجاجية بجودة تشطيب عالية.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                className="px-5 py-3 rounded-2xl bg-emerald-700 text-white font-medium hover:bg-emerald-800"
              >
                اطلب عرض سعر الآن
              </a>
              <a
                href="#gallery"
                className="px-5 py-3 rounded-2xl border border-gray-300 text-gray-800 bg-white hover:bg-gray-100"
              >
                تصفح الأعمال
              </a>
            </div>
            <div className="mt-6 text-sm text-gray-500">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 ml-2">
                ضمان جودة
              </span>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 ml-2">
                قياسات دقيقة في الموقع
              </span>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                مواعيد تسليم واضحة
              </span>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
            <img
              src={IMAGES[0]?.src}
              alt={IMAGES[0]?.title}
              className="w-full h-72 md:h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "سنوات الخبرة", value: "8+" },
            { label: "مشاريع منفذة", value: "120+" },
            { label: "مدن مُغطاة", value: "5" },
            { label: "نسبة رضا العملاء", value: "98%" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white border border-gray-200 p-5 text-center"
            >
              <div className="text-2xl font-extrabold text-emerald-700">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-6 md:py-10">
        <div className="max-w-6xl mx-auto px-4">
          {/* Mobile categories */}
          <div className="md:hidden mb-4 flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={classNames(
                  "whitespace-nowrap px-3 py-1.5 rounded-full text-sm border",
                  activeCat === cat
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white text-gray-700 hover:bg-gray-100 border-gray-300"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h3 className="text-xl font-bold">أعمال مختارة</h3>
            <div className="text-sm text-gray-500">
              {filtered.length} مشروع{filtered.length === 1 ? "" : "ات"}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500">
              لا توجد نتائج مطابقة لبحثك.
            </div>
          ) : (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => openViewer(idx)}
                  className="group relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-right">
                    <div className="text-white font-medium text-sm">{item.title}</div>
                    <div className="text-gray-200 text-xs mt-0.5">{item.category}{item.location ? ` — ${item.location}` : ""}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Services */}
      <section className="py-10 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-xl font-bold mb-4">الخدمات</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "درابزين زجاج سكريت",
                desc: "زجاج مقسى، إكسسوارات ستانلس 304/316، تصميم حديث وآمن.",
              },
              {
                title: "درابزين ستانلس",
                desc: "تصاميم أنبوبية ومسطحات، لحام احترافي، تشطيب ساتان/لميع.",
              },
              {
                title: "شاور زجاج",
                desc: "أبواب مفصلية/سحاب، عزل ممتاز للماء، قياسات دقيقة.",
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-gray-200 p-5 bg-gradient-to-b from-gray-50 to-white"
              >
                <div className="text-emerald-700 font-semibold">{s.title}</div>
                <p className="text-gray-600 text-sm mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Contact */}
      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-xl font-bold mb-2">نبذة</h3>
            <p className="text-gray-600">
              نُنفّذ الأعمال بمعايير مهنية عالية، ابتداءً من المعاينة والقياس، مرورًا
              بالتصنيع الدقيق، وانتهاءً بالتركيب وتسليم المشاريع ضمن الوقت المتفق عليه.
              نستقبل مشاريع السكن الخاص والفلل والعمائر والمنشآت التجارية.
            </p>
            <ul className="mt-3 text-gray-600 list-disc pr-5 text-sm space-y-1">
              <li>استشارات تصميم مجانية مبدئية</li>
              <li>توريد وتركيب بضمان</li>
              <li>مواد معتمدة ومقاومة للصدأ</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <h3 className="text-xl font-bold mb-2">تواصل</h3>
            <div className="text-gray-700 text-sm space-y-2">
              <div>
                <span className="text-gray-500">المدينة:</span> {BRAND.city}
              </div>
              <div>
                <span className="text-gray-500">واتساب:</span>{" "}
                <a className="text-emerald-700 hover:underline" href={whatsappHref} target="_blank">
                  اضغط لبدء محادثة
                </a>
              </div>
              <div>
                <span className="text-gray-500">الإيميل:</span>{" "}
                <a className="text-emerald-700 hover:underline" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800"
              >
                تواصل واتساب
              </a>
              <a
                href="mailto:info@example.com"
                className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-gray-800 hover:bg-gray-100"
              >
                أرسل إيميل
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {BRAND.nameAr}. جميع الحقوق محفوظة.
        </div>
      </footer>

      {/* Lightbox Viewer */}
      {viewerIndex !== -1 && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeViewer}
        >
          <div className="absolute top-4 right-4">
            <button
              onClick={closeViewer}
              className="px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white/20"
            >
              إغلاق ✕
            </button>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white text-3xl"
            aria-label="السابق"
          >
            ‹
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white text-3xl"
            aria-label="التالي"
          >
            ›
          </button>
          <div
            className="max-w-5xl max-h-[85vh] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[viewerIndex]?.src}
              alt={filtered[viewerIndex]?.title}
              className="w-full h-full object-contain bg-black"
            />
            <div className="bg-black/60 text-white p-3 text-sm">
              <div className="font-medium">{filtered[viewerIndex]?.title}</div>
              <div className="text-gray-200">{filtered[viewerIndex]?.category}{
                filtered[viewerIndex]?.location ? ` — ${filtered[viewerIndex]?.location}` : ""
              }</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
