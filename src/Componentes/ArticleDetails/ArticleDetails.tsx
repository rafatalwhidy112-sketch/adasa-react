import { Link } from "react-router-dom";
import {
  FaHouse,
  FaChevronLeft,
  FaRegCalendar,
  FaRegClock,
  FaCamera,
  FaListUl,
  FaXTwitter,
  FaFacebookF,
  FaLinkedin,
  FaLink,
} from "react-icons/fa6";
import ArticleCard from "../ArticleCard/ArticleCard";

const toc = [
  "التواصل مع الموضوع",
  "اختيار العدسة المناسبة",
  "الإضاءة الطبيعية",
  "التركيز على العيون",
  "الخلفية والتكوين",
  "الخلاصة",
];

export default function ArticleDetails() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-[460px] flex items-end overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1600"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />

        <div className="relative w-full max-w-screen-xl mx-auto px-4 pt-10 pb-14">
          {/* Breadcrumb */}
          <nav className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/10 text-xs">
            <Link to="/" className="text-neutral-300 hover:text-white"><FaHouse className="w-3.5 h-3.5" /></Link>
            <FaChevronLeft className="w-2.5 h-2.5 text-neutral-400" />
            <Link to="/blog" className="text-neutral-300 hover:text-white">المدونة</Link>
            <FaChevronLeft className="w-2.5 h-2.5 text-neutral-400" />
            <span className="text-orange-400">بورتريه</span>
          </nav>

          <div className="mt-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-300">
              <span className="px-4 py-1.5 rounded-full bg-orange-500 text-white text-xs font-bold">بورتريه</span>
              <span className="flex items-center gap-1.5">
                <FaRegCalendar className="w-3.5 h-3.5" /> ١٢ يناير ٢٠٢٦
              </span>
              <span className="flex items-center gap-1.5">
                <FaRegClock className="w-3.5 h-3.5" /> 6 دقائق للقراءة
              </span>
            </div>

            <h1 className="mt-6 text-3xl md:text-5xl lg:text-6xl font-black leading-[1.35]">
              أسرار تصوير البورتريه: كيف تلتقط روح الشخصية
            </h1>

            <div className="mt-8 inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-black/40 backdrop-blur border border-white/10">
              <img src="https://i.pravatar.cc/100?img=11" alt="" className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-500" />
              <div>
                <p className="font-bold">محمد علي</p>
                <p className="text-xs text-neutral-400">مصور بورتريه</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= المحتوى + السايدبار ================= */}
      <section className="py-12">
        <div className="max-w-screen-xl mx-auto px-4 grid lg:grid-cols-[1fr_300px] gap-10">
          {/* المقال */}
          <article>
            <blockquote className="p-6 rounded-2xl bg-orange-500/5 border border-orange-500/20 text-lg italic text-neutral-300 leading-relaxed">
              "اكتشف تقنيات احترافية لتصوير بورتريهات تعبيرية تكشف عن شخصية الموضوع الحقيقية."
            </blockquote>

            <div className="mt-10 space-y-10">
              {toc.map((title, i) => (
                <div key={title} id={`section-${i + 1}`} className="scroll-mt-40">
                  <h2 className="flex items-center gap-3 text-2xl md:text-3xl font-black">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-orange-500/10 border border-orange-500/20 text-orange-500">
                      <FaCamera className="w-4 h-4" />
                    </span>
                    {title}
                  </h2>
                  <p className="mt-4 text-neutral-300 leading-8">
                    النافذة الكبيرة هي أفضل صديق لمصور البورتريه. ضع الموضوع بزاوية 45 درجة من النافذة للحصول على إضاءة ثلاثية الأبعاد رائعة.
                  </p>
                </div>
              ))}
            </div>

            {/* مشاركة */}
            <div className="mt-14 pt-8 border-t border-[#1a1a1a] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {["بورتريه", "إضاءة", "عدسات"].map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-lg bg-[#141414] border border-[#262626] text-xs text-neutral-400">
                    #{t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-400 ml-2">شارك المقال:</span>
                {[FaXTwitter, FaFacebookF, FaLinkedin, FaLink].map((Icon, i) => (
                  <button key={i} className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#141414] border border-[#262626] text-neutral-400 hover:text-white hover:bg-orange-500 hover:border-orange-500 transition-all">
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </article>

          {/* السايدبار */}
          <aside className="space-y-5 lg:sticky lg:top-28 self-start">
            <div className="card p-5">
              <h3 className="flex items-center gap-3 font-bold">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center bg-orange-500/10 border border-orange-500/20 text-orange-500">
                  <FaListUl className="w-4 h-4" />
                </span>
                محتويات المقال
              </h3>
              <ul className="mt-5 space-y-1">
                {toc.map((t, i) => (
                  <li key={t}>
                    <a
                      href={`#section-${i + 1}`}
                      className="flex items-center gap-3 px-2 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-orange-500 hover:bg-orange-500/5 transition-colors"
                    >
                      <span className="w-6 h-6 rounded-md flex items-center justify-center bg-[#1c1c1c] text-xs">{i + 1}</span>
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-[#0f0f0f] p-4">
                <FaRegClock className="w-5 h-5 mx-auto text-orange-500" />
                <p className="mt-2 font-bold">6 دقائق للقراءة</p>
                <p className="text-xs text-neutral-500">وقت القراءة</p>
              </div>
              <div className="rounded-xl bg-[#0f0f0f] p-4">
                <FaRegCalendar className="w-5 h-5 mx-auto text-orange-500" />
                <p className="mt-2 font-bold">١٢ يناير</p>
                <p className="text-xs text-neutral-500">تاريخ النشر</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ================= مقالات ذات صلة ================= */}
      <section className="py-16 border-t border-[#1a1a1a]">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl font-black mb-8">مقالات ذات صلة</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ArticleCard
              image="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800"
              category="بورتريه"
              title="تصوير الرياضة والحركة: تجميد اللحظة الحاسمة"
            />
            <ArticleCard
              image="https://images.unsplash.com/photo-1519741497674-611481863552?w=800"
              category="بورتريه"
              title="تصوير حفلات الزفاف: دليل المصور المحترف"
            />
            <ArticleCard
              image="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800"
              category="بورتريه"
              title="تصوير الشارع: فن التقاط الحياة اليومية"
            />
          </div>
        </div>
      </section>
    </>
  );
}
