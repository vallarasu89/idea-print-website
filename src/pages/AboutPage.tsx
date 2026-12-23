import { Link } from "react-router-dom";
import { Trophy, Leaf, HeartHandshake } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="About Us | Idea Print Commercial Printing Australia"
        description="Learn about Idea Print's Heidelberg offset presses, HP Indigo digital presses, FSC-certified sustainable stocks, and prepress hubs in Sydney & Melbourne."
        canonicalPath="/about"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        <div className="my-8 rounded-3xl bg-[#0b101d] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-3xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              OUR STORY
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mt-3">
              Crafting Print That Makes Brands Unforgettable
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed">
              Founded by passionate printcraft artisans and graphic designers, Idea Print bridges the gap between digital creativity and tangible, tactile paper craft across Australia.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0284c7] flex items-center justify-center">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Uncompromising Quality</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We employ state-of-the-art Heidelberg offset presses and HP Indigo digital presses calibrated to ISO 12647 colour fidelity standards for deep, vivid tones.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Eco-Friendly & Sustainable</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              100% of our core card stocks are FSC-certified. We utilize vegetable-based eco inks and recyclable chemical-free printing plates across all facilities.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Prepress Care on Every Job</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              No files are sent straight to press unattended. Real print technicians verify your bleed, resolution, and trim lines before issuing your free soft proof.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <h3 className="text-2xl font-black text-slate-900">Dual Production Hubs in Sydney & Melbourne</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              With production hubs strategically located on the east coast, we offer prompt courier dispatch and local click-and-collect across metropolitan and regional Australia.
            </p>
          </div>

          <Link
            to="/request-a-quote"
            className="px-8 py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-xl transition-all glow-blue shrink-0"
          >
            Request a Quote Today
          </Link>
        </div>
      </div>
    </div>
  );
}
