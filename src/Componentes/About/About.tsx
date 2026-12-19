import { Link } from "react-router-dom";
import {
  FaBookOpen,
  FaPenNib,
  FaNewspaper,
  FaUsers,
  FaBullseye,
  FaBolt,
  FaHandshake,
  FaArrowsRotate,
  FaCheck,
  FaLinkedin,
  FaGithub,
  FaXTwitter,
  FaEnvelope,
} from "react-icons/fa6";




// ===== بيانات مؤقتة للتصميم =====
const stats = [
  { value: "+2مليون", label: "قارئ شهرياً", icon: FaUsers },
  { value: "+500", label: "مقالة منشورة", icon: FaNewspaper },
  { value: "+50", label: "كاتب خبير", icon: FaPenNib },
  { value: "+15", label: "تصنيف", icon: FaBookOpen },
];

const values = [
  { title: "الجودة أولاً", desc: "محتوى مدروس ومكتوب بخبرة", icon: FaBullseye },
  { title: "تركيز عملي", desc: "أمثلة واقعية يمكنك تطبيقها اليوم", icon: FaBolt },
  { title: "المجتمع", desc: "تعلم مع آلاف المصورين", icon: FaHandshake },
  { title: "دائماً محدث", desc: "أحدث الاتجاهات وأفضل الممارسات", icon: FaArrowsRotate },
];

const team = [
  { name: "سالم أحمد", role: "مصور محترف", img: 13 },
  { name: "محمد علي", role: "مصور بورتريه", img: 11 },
  { name: "إبراهيم حسن", role: "مصور طبيعة", img: 60 },
  { name: "خالد الفيصل", role: "مصور فلكي", img: 15 },
  { name: "نادر سعيد", role: "مصور شوارع", img: 33 },
  { name: "هاني الشمري", role: "مصور طعام", img: 59 },
];
// =================================

export default function About() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden grid-bg border-b border-[#1a1a1a]">
        <div className="pointer-events-none absolute -top-20 right-1/4 w-[500px] h-[400px] rounded-full bg-orange-600/10 blur-[140px]" />
        <div className="relative max-w-screen-xl mx-auto px-4 py-20 md:py-28 text-center">
          <span className="section-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500/60" />
            من نحن
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-black">
            مهمتنا هي <span className="text-gradient">الإعلام والإلهام</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-neutral-400 leading-8">
            مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5 max-w-3xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="card py-7 flex flex-col items-center gap-1 hover:border-orange-500/30 hover:-translate-y-1 transition-all duration-300">
                <s.icon className="w-6 h-6 text-orange-500 mb-1" />
                <span className="text-2xl md:text-3xl font-black text-gradient">{s.value}</span>
                <span className="text-sm text-neutral-500">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= قيمنا ================= */}
      <section className="py-20 md:py-24 border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="inline-flex items-center gap-4 text-4xl md:text-5xl font-black">
              <span className="w-1 h-8 rounded-full bg-orange-500" />
              قيمنا
              <span className="w-1 h-8 rounded-full bg-orange-500" />
            </h2>
            <p className="mt-4 text-neutral-400">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="group card p-7 text-center hover:border-orange-500/30 hover:-translate-y-1 transition-all duration-300">
                <v.icon className="w-8 h-8 mx-auto text-orange-500 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= الفريق ================= */}
      <section className="py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="section-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              فريقنا
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-black">تعرف على كتابنا</h2>
            <p className="mt-4 text-neutral-400">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((m) => (
              <div key={m.name} className="group card p-7 text-center hover:border-orange-500/30 hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-24 h-24 mx-auto">
                  <img
                    src={`https://i.pravatar.cc/200?img=${m.img}`}
                    alt={m.name}
                    className="w-full h-full rounded-full object-cover ring-4 ring-[#232323] group-hover:ring-orange-500/40 transition-all duration-300"
                  />
                  <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center bg-orange-500 ring-4 ring-[#141414]">
                    <FaCheck className="w-2.5 h-2.5" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{m.name}</h3>
                <p className="text-sm text-orange-500">{m.role}</p>
                <div className="mt-5 flex items-center justify-center gap-2">
                  {[FaLinkedin, FaGithub, FaXTwitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#1c1c1c] border border-[#262626] text-neutral-400 hover:text-white hover:border-orange-500/50 transition-all">
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-linear-to-bl from-orange-600 via-orange-500 to-amber-500">
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-black">لديك أسئلة؟ دعنا نتحدث!</h2>
          <p className="mt-5 text-white/90 leading-8">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:hello@adasa.com" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0a0a0a] font-bold hover:bg-black hover:-translate-y-0.5 transition-all">
              <FaEnvelope className="w-4 h-4" />
              تواصل معنا
            </a>
            <Link to="/blog" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#0a0a0a] font-bold hover:-translate-y-0.5 transition-all">
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
