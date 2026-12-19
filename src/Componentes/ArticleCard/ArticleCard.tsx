import { Link } from "react-router-dom";
import { FaRegClock, FaChevronLeft } from "react-icons/fa6";



// كارت المقال (بيستخدم في الرئيسية "أحدث المقالات" وفي صفحة المدونة)
export default function ArticleCard({
  image = "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
  category = "تقنيات",
  title = "أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي",
  excerpt = "افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم الكامل في صورك.",
  readTime = "7 دقائق للقراءة",
  date = "٨ يناير ٢٠٢٦",
  authorName = "داود خالد",
  authorRole = "مدرب تصوير",
  authorImage = "https://i.pravatar.cc/100?img=12",
}) {
  return (
    <Link
      to="/blog/article"
      className="group card overflow-hidden flex flex-col hover:border-orange-500/30 hover:-translate-y-1 transition-all duration-500"
    >
      {/* الصورة */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#141414]/60 to-transparent" />
        <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur text-white text-xs font-bold">
          {category}
        </span>
      </div>

      {/* المحتوى */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-neutral-500 mb-3">
          <FaRegClock className="w-3.5 h-3.5" />
          <span>{readTime}</span>
          <span className="w-1 h-1 rounded-full bg-neutral-600" />
          <span>{date}</span>
        </div>

        <h3 className="text-lg font-bold leading-snug mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-neutral-400 leading-relaxed line-clamp-2 mb-5">
          {excerpt}
        </p>

        {/* الكاتب */}
        <div className="mt-auto pt-4 border-t border-[#232323] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={authorImage}
              alt={authorName}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
            />
            <div>
              <p className="text-sm font-bold">{authorName}</p>
              <p className="text-xs text-neutral-500">{authorRole}</p>
            </div>
          </div>

          <span className="w-8 h-8 rounded-full flex items-center justify-center border border-orange-500/30 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
            <FaChevronLeft className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}
