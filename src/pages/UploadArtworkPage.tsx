import { Link } from "react-router-dom";
import { UploadCloud, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";

export default function UploadArtworkPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Upload Artwork | Idea Print Prepress & Print Ready Files"
        description="Upload your PDF, AI, EPS, PSD, TIFF, or PNG print artwork for free prepress verification and a fast commercial printing quote."
        canonicalPath="/upload-artwork"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Upload Artwork" }]} />

        <div className="my-8 rounded-3xl bg-[#0b101d] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-2xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              PREPRESS & ARTWORK
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-3">
              Upload Your Print Artwork
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Attach your files for prepress inspection and an obligation-free quote. Every file is reviewed by our qualified prepress team to ensure bleed, resolution, and colour profiles are 100% print-ready before output.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Accepted Artwork Formats</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { ext: "PDF", desc: "Preferred (High-res PDF/X-1a)" },
                  { ext: "AI", desc: "Adobe Illustrator (Outlined)" },
                  { ext: "EPS", desc: "Encapsulated PostScript" },
                  { ext: "PSD", desc: "Adobe Photoshop (300 DPI)" },
                  { ext: "TIFF", desc: "Uncompressed raster" },
                  { ext: "PNG", desc: "Lossless raster graphics" },
                ].map((item) => (
                  <div key={item.ext} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-xs font-black text-[#0284c7] block">{item.ext}</span>
                    <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Prepress Preparation Checklist</h2>
              <ul className="space-y-3 text-xs text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Include 3mm Bleed:</strong> Artwork extending to the edge of the sheet must include a 3mm bleed margin outside the trim line.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>3mm Safe Zone:</strong> Keep critical text, contact info, and logos at least 3mm away from the cut line.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>CMYK Colour Mode:</strong> Convert all RGB photos and Pantone spot colours to CMYK to prevent unexpected colour shifts.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>300 DPI Resolution:</strong> Raster images should have a minimum effective resolution of 300 DPI at 100% print scale.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Outline All Fonts:</strong> Convert all live typography to paths or outlines so fonts render identically across systems.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-6 sticky top-28">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#0284c7] flex items-center justify-center mx-auto shadow-inner">
                <UploadCloud className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">Ready to Submit Files?</h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Attach your files along with your quantity and finishing specifications in our Quote Request form.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left text-xs text-slate-600 space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>20 MB max file size per attachment</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Up to 5 files per quote submission</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Private, encrypted secure storage</span>
                </div>
              </div>

              <Link
                to="/request-a-quote"
                className="w-full py-3.5 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xl transition-all flex items-center justify-center gap-2 glow-blue"
              >
                Proceed to Quote & Upload Form
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
