import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCircleInfo,
  FaPenNib,
  FaFolderOpen,
  FaUsers,
  FaNewspaper,
  FaStar,
  FaRegClock,
  FaChevronLeft,
  FaGear,
  FaUser,
  FaMountainSun,
  FaSliders,
  FaCamera,
  FaEnvelope,
} from "react-icons/fa6";
import ArticleCard from "../ArticleCard/ArticleCard";
import data from "../../data/posts.json";



const posts = data.posts;

// ===== بيانات مؤقتة للتصميم بس (هتستبدلها بالداتا الحقيقية بعدين) =====


const categories = [
  { name: "إضاءة", count: 3, icon: FaGear },
  { name: "بورتريه", count: 3, icon: FaUser },
  { name: "مناظر طبيعية", count: 2, icon: FaMountainSun },
  { name: "تقنيات", count: 5, icon: FaSliders },
  { name: "معدات", count: 3, icon: FaCamera },
];

const stats = [
  { value: "+50", label: "مقالة", icon: FaNewspaper },
  { value: "+10ألف", label: "قارئ", icon: FaUsers },
  { value: "4", label: "تصنيفات", icon: FaFolderOpen },
  { value: "6", label: "كاتب", icon: FaPenNib },
];
// =====================================================================

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden grid-bg">
        {/* توهج برتقالي في الخلفية */}
        <div className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-orange-600/15 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-amber-500/10 blur-[140px]" />

        <div className="relative max-w-screen-xl mx-auto px-4 pt-20 pb-24 md:pt-28 md:pb-32 text-center">
          <span className="section-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            مرحباً بك في عدسة
          </span>

          <h1 className="mt-8 text-4xl sm:text-5xl md:text-7xl font-black leading-[1.3]">
            اكتشف <span className="text-gradient">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="mt-6 max-w-xl mx-auto text-lg md:text-xl text-neutral-400 leading-relaxed">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/blog" className="btn-primary px-8 py-3.5">
              استكشف المقالات
              <FaArrowLeft className="w-4 h-4" />
            </Link>
            <Link to="/about" className="btn-outline px-7 py-3.5">
              <FaCircleInfo className="w-4 h-4" />
              اعرف المزيد
            </Link>
          </div>

          {/* الإحصائيات */}
          {/* دا جاي من داتا انا عامله */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div
                key={s.label}
                className="card py-5 flex flex-col items-center gap-1 hover:border-orange-500/30 transition-colors duration-300"
              >
                <s.icon className="w-6 h-6 text-orange-500 mb-1" />
                <span className="text-2xl font-black text-gradient">{s.value}</span>
                <span className="text-sm text-neutral-500">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= مقالات مختارة ================= */}
      <section className="py-20 md:py-28 border-t border-[#1a1a1a]">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500/60" />
                مميز
              </span>
              <h2 className="mt-5 text-4xl md:text-5xl font-black">مقالات مختارة</h2>
              <p className="mt-4 text-neutral-400">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="btn-primary self-start md:self-auto rounded-xl px-5 py-2.5 text-sm">
              عرض الكل
              <FaChevronLeft className="w-3 h-3" />
            </Link>
          </div>

          <div className="flex flex-col gap-8">
            {posts.slice(0,3).map((post) => (
              <Link
                key={post.title}
                to="/blog/article"
                className="group card overflow-hidden grid md:grid-cols-2 hover:border-orange-500/40 transition-all duration-500"
              >
                {/* الصورة (يمين) */}
                <div className="relative h-64 md:h-auto md:min-h-[330px] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linear-to-l from-amber-400 to-orange-500 text-xs font-bold">
                    <FaStar className="w-3 h-3" />
                    مميز
                  </span>
                </div>

                {/* المحتوى (شمال) */}
                <div className="flex flex-col p-6 md:p-9">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 font-bold">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-neutral-500">
                      <FaRegClock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl md:text-3xl font-black leading-snug group-hover:text-orange-500 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-neutral-400 leading-relaxed">{post.excerpt}</p>

                  <div className="mt-auto pt-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={post.author.avatar} alt={post.author.name} className="w-11 h-11 rounded-full object-cover" />
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-orange-500 ring-2 ring-[#141414]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{post.author.name}</p>
                        <p className="text-xs text-neutral-500">{post.date}</p>
                      </div>
                    </div>
                    <span className="flex items-center gap-2 text-sm font-bold text-orange-500 group-hover:gap-3 transition-all duration-300">
                      اقرأ المقال
                      <FaArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= استكشف حسب الموضوع ================= */}
      <section className="py-20 md:py-28 border-t border-[#1a1a1a]">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="section-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500/60" />
              التصنيفات
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-black">استكشف حسب الموضوع</h2>
            <p className="mt-4 text-neutral-400">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c) => (
              <Link
                key={c.name}
                to="/blog"
                className="group relative card p-5 h-36 flex flex-col overflow-hidden hover:border-transparent hover:-translate-y-1 transition-all duration-500"
              >
                {/* خلفية الهوفر المتدرجة */}
                <span className="absolute inset-0 bg-linear-to-bl from-orange-600 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <span className="relative w-10 h-10 rounded-xl flex items-center justify-center bg-orange-500/10 border border-orange-500/20 text-orange-500 group-hover:bg-white/25 group-hover:border-transparent group-hover:text-white transition-all duration-500">
                  <c.icon className="w-4 h-4" />
                </span>

                <div className="relative mt-auto">
                  <h3 className="font-bold text-lg">{c.name}</h3>
                  <p className="text-xs text-neutral-500 group-hover:text-white/80">{c.count} مقالة</p>
                </div>

                {/* سهم يظهر في الهوفر */}
                <span className="absolute top-1/2 left-8 -translate-y-1/2 w-7 h-7 rounded-full bg-white/25 flex items-center justify-center opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  <FaChevronLeft className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= أحدث المقالات ================= */}
      <section className="relative py-20 md:py-28 border-t border-[#1a1a1a] overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-orange-600/10 blur-[150px]" />

        <div className="relative max-w-screen-xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                جديد
              </span>
              <h2 className="mt-5 text-4xl md:text-5xl font-black">أحدث المقالات</h2>
              <p className="mt-4 text-neutral-400">محتوى جديد طازج من المطبعة</p>
            </div>
            <Link
              to="/blog"
              className="flex items-center gap-2 text-sm font-bold text-orange-500 hover:gap-3 transition-all duration-300"
            >
              عرض جميع المقالات
              <FaArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ArticleCard />
            <ArticleCard
              image={posts[5].image}
              category={posts[5].category}
              title={posts[5].title}
              excerpt={posts[5].excerpt}
              readTime={posts[5].readTime}
              date={posts[5].date}
              authorName={posts[5].author.name}
              authorRole={posts[5].author.role}
              authorImage={posts[5].author.avatar}
            />
            <ArticleCard
              image={posts[6].image}
              category={posts[6].category}
              title={posts[6].title}
              excerpt={posts[6].excerpt}
              readTime={posts[6].readTime}
              date={posts[6].date}
              authorName={posts[6].author.name}
              authorRole={posts[6].author.role}
              authorImage={posts[6].author.avatar}
            />
          </div>
        </div>
      </section>

      {/* ================= النشرة الإخبارية ================= */}
      <section className="py-20 md:py-28 border-t border-[#1a1a1a]">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="relative max-w-3xl mx-auto card p-8 md:p-14 text-center overflow-hidden">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-48 rounded-full bg-orange-500/10 blur-3xl" />

            <span className="relative mx-auto w-14 h-14 rounded-2xl flex items-center justify-center bg-linear-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30">
              <FaEnvelope className="w-6 h-6" />
            </span>

            <h2 className="relative mt-6 text-3xl md:text-4xl font-black">
              اشترك في <span className="text-gradient">نشرتنا الإخبارية</span>
            </h2>
            <p className="relative mt-4 text-neutral-400">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
            </p>

            <form className="relative mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 px-5 py-3.5 rounded-xl bg-[#0a0a0a] border border-[#262626] text-sm placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button type="submit" className="btn-primary rounded-xl px-7">
                اشترك الآن
              </button>
            </form>

            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-neutral-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2 rtl:space-x-reverse">
                  <img src="https://i.pravatar.cc/50?img=13" alt="" className="w-7 h-7 rounded-full ring-2 ring-[#141414]" />
                  <img src="https://i.pravatar.cc/50?img=11" alt="" className="w-7 h-7 rounded-full ring-2 ring-[#141414]" />
                  <img src="https://i.pravatar.cc/50?img=60" alt="" className="w-7 h-7 rounded-full ring-2 ring-[#141414]" />
                </div>
                <span>
                  انضم لـ <b className="text-white">+10,000</b> مصور
                </span>
              </div>
              <span>بدون إزعاج</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
