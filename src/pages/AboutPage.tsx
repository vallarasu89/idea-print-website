import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Printer, Award } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { QuoteButton } from "@/components/common/QuoteButton";

function AnimatedNumber({ target, suffix = "", decimals = 0 }: { target: number; suffix?: string; decimals?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(target * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();
  return (
    <div ref={ref} className="text-2xl sm:text-3xl font-black text-[#0284c7]">
      {formatted}
      {suffix}
    </div>
  );
}

export default function AboutPage() {
  const pillars = [
    {
      icon: Printer,
      title: "Heidelberg Offset & Digital",
      desc: "Industrial-grade offset and digital presses calibrated daily for razor-sharp typography and spot-on CMYK colour.",
    },
    {
      icon: ShieldCheck,
      title: "Free Prepress Inspection",
      desc: "Every artwork file is manually checked by our Austin & Houston prepress team for bleed, trim, and 300 DPI resolution.",
    },
    {
      icon: Leaf,
      title: "FSC-Certified & Eco Inks",
      desc: "We print on responsibly sourced paper stocks using vegetable-based inks with zero compromise on vibrancy.",
    },
  ];

  const stats = [
    { target: 50000, suffix: "+", decimals: 0, label: "Orders Delivered" },
    { target: 48, suffix: "h", decimals: 0, label: "Fast Turnaround" },
    { target: 99.8, suffix: "%", decimals: 1, label: "Client Satisfaction" },
    { target: 50, suffix: " States", decimals: 0, label: "Nationwide Shipping" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="About Idea Print USA | Commercial & Creative Printing"
        description="Founded in Houston, Idea Print USA delivers premium commercial offset & digital printing nationwide with free prepress inspection."
        canonicalPath="/about"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        {/* Centered Editorial Header */}
        <div className="my-10 text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-[#0284c7]/10 text-[#0284c7] text-xs font-bold uppercase tracking-wider">
            ABOUT IDEA PRINT USA
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mt-3 leading-tight">
            Crafting Print That Makes <span className="text-[#0284c7]">Brands Unforgettable</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
            Founded in Houston, TX, Idea Print USA combines precision offset &amp; digital printing with dedicated prepress support for businesses, agencies, and creators nationwide.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white hover:bg-sky-50/60 rounded-2xl p-6 border border-slate-200 hover:border-[#0284c7] text-center shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300"
            >
              <AnimatedNumber target={s.target} suffix={s.suffix} decimals={s.decimals} />
              <div className="text-xs font-semibold text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* 2-Column Story & Studio Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12">
          <div className="lg:col-span-6 overflow-hidden rounded-2xl h-72 sm:h-80 bg-slate-900">
            <img
              src="/images/hero-bg.jpg"
              alt="Idea Print USA Commercial Press"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] uppercase tracking-wider">
              <Award className="w-4 h-4" /> Our Craft &amp; Standards
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Built for Speed, Precision &amp; Consistency
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              From luxury 18pt velvet business cards to large-format outdoor banners and custom mailer boxes, we treat every print run like a flagship project.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold transition-colors"
              >
                Browse Catalogue
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-white hover:bg-sky-50/60 rounded-2xl p-6 border border-slate-200 hover:border-[#0284c7] hover:shadow-xl transition-all shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0284c7]/10 text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-colors flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
