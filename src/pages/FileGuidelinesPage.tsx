import { Link } from "react-router-dom";
import { Layers, Maximize2, Palette, Type, UploadCloud, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { QuoteButton } from "@/components/common/QuoteButton";

export default function FileGuidelinesPage() {
  const specs = [
    {
      num: "01",
      icon: Maximize2,
      title: 'Bleed & Trim (0.125" / 3mm)',
      desc: 'Extend background colours and images at least 0.125" (3mm) past the final trim edge on all four sides to prevent white borders.',
    },
    {
      num: "02",
      icon: Layers,
      title: "300 DPI Resolution",
      desc: "All raster images, photos, and embedded artwork must be at least 300 DPI at 100% print size for crisp, sharp output.",
    },
    {
      num: "03",
      icon: Palette,
      title: "CMYK Colour Profile",
      desc: "Convert all RGB or Pantone colours to CMYK before exporting. Rich black: C60 M40 Y40 K100 for large solid areas.",
    },
    {
      num: "04",
      icon: Type,
      title: "Outlined Fonts & PDF/X-1a",
      desc: "Convert all text to outlines/curves and export as a high-resolution PDF/X-1a (or AI, EPS, PSD, TIFF, PNG).",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Artwork Preparation Guidelines | Idea Print USA"
        description="Follow our commercial prepress specifications to guarantee that your finished cards, brochures, and packaging look razor-sharp with spot-on colour fidelity."
        canonicalPath="/file-guidelines"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "File Guidelines" }]} />

        <div className="my-10 text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-[#0284c7]/10 text-[#0284c7] text-xs font-bold uppercase tracking-wider">
            PREPRESS STANDARDS
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            Artwork Preparation <span className="text-[#0284c7]">Guidelines</span>
          </h1>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            Follow our commercial prepress specifications to guarantee that your finished cards, brochures, and packaging look razor-sharp with spot-on colour fidelity.
          </p>
        </div>

        {/* 4 Spec Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {specs.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="group bg-white hover:bg-sky-50/50 rounded-2xl p-6 border border-slate-200 hover:border-[#0284c7] hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl transition-all duration-300 ease-out"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#0284c7]/10 text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white transition-colors flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-black text-slate-200 group-hover:text-[#0284c7]/40 transition-colors">
                    {item.num}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Visual Bleed / Trim / Safe-Zone Diagram */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl border-2 border-dashed border-red-400 bg-red-50/40 p-5 relative">
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider block mb-2">
                Bleed Area (+0.125&quot; / 3mm)
              </span>
              <div className="rounded-xl border-2 border-slate-900 bg-white p-5">
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Trim Line (Final Cut Size)
                </span>
                <div className="rounded-lg border-2 border-dashed border-emerald-500 bg-emerald-50/40 p-6 text-center">
                  <span className="text-xs font-extrabold text-emerald-700 block">
                    Safe Zone (-0.125&quot; / 3mm)
                  </span>
                  <span className="text-[11px] text-emerald-600 mt-1 block">
                    Keep all logos, text &amp; important graphics inside this box.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Free Prepress Check on Every Order
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Not sure if your file is print-ready? Upload your artwork anyway—our Austin &amp; Houston prepress specialists inspect every file manually and send you a free digital soft proof before printing.
            </p>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
                Bleed, trim, and safe-zone verification
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
                Image resolution &amp; CMYK gamut check
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0284c7] shrink-0" />
                Font embedding &amp; die-line alignment
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
