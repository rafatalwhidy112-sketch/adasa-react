import { Link } from "react-router-dom";
import { FaXTwitter, FaGithub, FaLinkedin, FaYoutube, FaHeart } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#1a1a1a] overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-orange-600/5 blur-[120px]" />

      <div className="relative max-w-screen-xl mx-auto px-4 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* البراند */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-linear-to-br from-orange-500 to-orange-600 text-lg font-black shadow-lg shadow-orange-500/30">
                ع
              </span>
              <span className="text-xl font-black">عدسة</span>
            </Link>
            <p className="mt-5 text-sm text-neutral-400 leading-7">
              مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[FaXTwitter, FaGithub, FaLinkedin, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#161616] border border-[#262626] text-neutral-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* استكشف */}
          <div>
            <h4 className="flex items-center gap-3 font-bold">
              استكشف
              <span className="w-6 h-0.5 rounded-full bg-orange-500" />
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-neutral-400">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">الرئيسية</Link></li>
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors">المدونة</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition-colors">من نحن</Link></li>
            </ul>
          </div>

          {/* التصنيفات */}
          <div>
            <h4 className="flex items-center gap-3 font-bold">
              التصنيفات
              <span className="w-6 h-0.5 rounded-full bg-orange-500" />
            </h4>
            <ul className="mt-6 space-y-3 text-sm text-neutral-400">
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors">إضاءة</Link></li>
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors">بورتريه</Link></li>
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors">مناظر طبيعية</Link></li>
              <li><Link to="/blog" className="hover:text-orange-500 transition-colors">تقنيات</Link></li>
            </ul>
          </div>

          {/* ابق على اطلاع */}
          <div>
            <h4 className="flex items-center gap-3 font-bold">
              ابق على اطلاع
              <span className="w-6 h-0.5 rounded-full bg-orange-500" />
            </h4>
            <p className="mt-6 text-sm text-neutral-400 leading-6">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form className="mt-4 flex flex-col gap-3">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full px-4 py-3 rounded-xl bg-[#111] border border-[#262626] text-sm placeholder:text-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button type="submit" className="btn-primary w-full">
                اشترك
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="relative border-t border-[#1a1a1a]">
        <div className="max-w-screen-xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p className="flex items-center gap-1.5">
            © 2026 عدسة. صنع بكل
            <FaHeart className="w-3.5 h-3.5 text-orange-500" />
            جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الخدمة</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
