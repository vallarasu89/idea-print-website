import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { CheckCircle2 } from "lucide-react";
import { PageMeta } from "@/components/seo/PageMeta";

export default function FileGuidelinesPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="File Preparation Guidelines | Idea Print Australia"
        description="Commercial prepress artwork preparation guidelines: 3mm bleed, safe zone, CMYK colour space, 300 DPI resolution, and font outlining."
        canonicalPath="/file-guidelines"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "File Preparation Guidelines" }]} />

        <div className="my-8 rounded-3xl bg-[#0b101d] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-2xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              PREPRESS STANDARDS
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-3">
              Artwork Preparation Guidelines
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Follow our commercial prepress specifications to guarantee that your finished cards, brochures, and packaging look razor-sharp with spot-on colour fidelity.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">1. Bleed & Safe Margin</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Guillotine cutting machines cut stacks of paper under immense pressure, which causes microscopic shifts. To prevent unsightly white paper slivers at the cut edge:
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span>Exterior Bleed:</span>
                <span className="text-[#0284c7]">3mm on all 4 sides</span>
              </div>
              <div className="flex items-center justify-between font-bold text-slate-800">
                <span>Interior Safe Zone:</span>
                <span className="text-emerald-600">3mm inside trim line</span>
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                Example: A standard business card (89 × 51mm) requires artwork sized at <strong>95 × 57mm</strong>.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">2. CMYK Colour Mode</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Computer screens display in RGB (additive light), whereas commercial printing presses print in CMYK (subtractive ink: Cyan, Magenta, Yellow, Key/Black).
            </p>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2 text-xs text-amber-900">
              <strong className="block text-[11px]">Important Gamut Warning:</strong>
              <p className="text-[11px] leading-relaxed">
                Neon or ultra-bright RGB screen colours cannot be reproduced with standard printing inks. Convert files to CMYK before saving to preview true press output.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">3. Resolution (300 DPI)</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Standard web graphics are 72 DPI, which looks pixelated and blurry when printed on paper.
            </p>

            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Small formats (Cards, Flyers, Brochures): <strong>300 DPI minimum</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Large formats (Pull-up Banners, Posters): <strong>150 DPI minimum at 100%</strong></span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">4. Font Outlining & Vector Art</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              If your file contains live fonts that our prepress workstations do not possess, system font substitution will alter your layout and kerning.
            </p>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-700">
              <strong className="block mb-1">How to Outline:</strong>
              <span className="text-[11px] text-slate-500 block">
                • In Illustrator: Select All → Type → Create Outlines (Ctrl+Shift+O / Cmd+Shift+O)
              </span>
              <span className="text-[11px] text-slate-500 block mt-1">
                • In Photoshop: Convert text layers to Smart Objects or rasterize with 300 DPI
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-[#0284c7] text-white flex flex-col sm:flex-row items-center justify-between gap-6 mb-16">
          <div>
            <h3 className="text-xl font-bold">Unsure if your file is print-ready?</h3>
            <p className="text-xs text-blue-100 mt-1">
              Upload your file with a quote request and our prepress team will verify it free of charge.
            </p>
          </div>
          <Link
            to="/request-a-quote"
            className="px-6 py-3 rounded-full bg-white text-[#0284c7] font-bold text-xs hover:bg-slate-100 transition-colors shadow shrink-0"
          >
            Submit for Free Prepress Check →
          </Link>
        </div>
      </div>
    </div>
  );
}
