import {
  FaMagnifyingGlass,
  FaTableCellsLarge,
  FaList,
  FaChevronLeft,
  FaChevronRight,
  FaNewspaper,
} from "react-icons/fa6";
import ArticleCard from "../ArticleCard/ArticleCard";
import data from "../../data/posts.json";
import { useState } from "react";

const posts = data.posts;
const filters = ["جميع المقالات", ...data.categories.map((c) => c.name)]; // الفلاتر من الملف نفسه
const PER_PAGE = 6; // عدد المقالات في الصفحة

export default function Blog() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("جميع المقالات");
  const [page, setPage] = useState(1);

  // الفلترة بالتصنيف + البحث في العنوان والوصف
  
  const filtered = posts.filter((p) => {
    const matchCategory =
      activeFilter === "جميع المقالات" || p.category === activeFilter;
    const matchSearch = p.title.includes(search) || p.excerpt.includes(search);
    return matchCategory && matchSearch;
  });

  // الصفحات
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden grid-bg border-b border-[#1a1a1a]">
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-orange-600/15 blur-[120px]" />
        <div className="relative max-w-screen-xl mx-auto px-4 py-20 text-center">
          <span className="section-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <FaNewspaper className="w-3 h-3" />
            مدونتنا
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-black">
            استكشف <span className="text-gradient">مقالاتنا</span>
          </h1>
          <p className="mt-5 text-lg text-neutral-400">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      {/* ================= البحث والفلاتر (Sticky) ================= */}
      <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#1a1a1a]">
        <div className="max-w-screen-xl mx-auto px-4 py-4 flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-4">
          {/* البحث */}
          <div className="relative w-full lg:w-80">
            <input
              value={search}
              onChange={(e) => { 
                setSearch(e.target.value);
                setPage(1);
               }}
              type="text"
              placeholder="ابحث في المقالات..."
              className="w-full pr-5 pl-12 py-3 rounded-xl bg-[#141414] border border-[#262626] text-sm placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
            />
            <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          </div>

          {/* الفلاتر */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => {
                  setActiveFilter(f);
                  setPage(1);
                }}
                className={
                  f === activeFilter
                    ? "px-4 py-2 rounded-xl text-sm font-bold bg-linear-to-l from-orange-500 to-orange-600 shadow-lg shadow-orange-500/25"
                    : "px-4 py-2 rounded-xl text-sm text-neutral-400 bg-[#141414] border border-[#262626] hover:text-white hover:border-orange-500/40 transition-all"
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= المقالات ================= */}
      <section className="py-12">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <p className="text-neutral-400">
              عرض <b className="text-white">28</b> مقالات
            </p>

            {/* تبديل العرض */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-[#141414] border border-[#262626]">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-orange-500">
                <FaTableCellsLarge className="w-3.5 h-3.5" />
              </button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:text-white">
                <FaList className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((post) => (
            <ArticleCard
              image={post?.image}
              category={post?.category}
              title={post?.title}
              excerpt={post?.excerpt}
              readTime={post?.readTime}
              date={post?.date}
              authorName={post?.author.name}
              authorRole={post?.author.role}
              authorImage={post?.author.avatar}
            />
            ))}
          </div>

          {/* ================= Pagination ================= */}
          <div className="mt-14 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#141414] border border-[#262626] text-neutral-600 cursor-not-allowed">
                <FaChevronRight className="w-3 h-3" />
              </button>
              <button className="w-10 h-10 rounded-xl text-sm font-bold bg-linear-to-l from-orange-500 to-orange-600 shadow-lg shadow-orange-500/25">
                1
              </button>
              {[2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className="w-10 h-10 rounded-xl text-sm text-neutral-400 bg-[#141414] border border-[#262626] hover:text-white hover:border-orange-500/40 transition-all"
                >
                  {n}
                </button>
              ))}
              <button className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#141414] border border-[#262626] text-white hover:border-orange-500/40 transition-all">
                <FaChevronLeft className="w-3 h-3" />
              </button>
            </div>
            <p className="text-xs text-neutral-500">صفحة 1 من 5</p>
          </div>
        </div>
      </section>
    </>
  );
}
