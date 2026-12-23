import { useState } from "react";
import { ShoppingBag, FileUp, Eye, Truck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: "01",
      icon: ShoppingBag,
      title: "Choose Your Service",
      desc: "Browse our catalogue and choose the product, dimensions, stock, and finishing options for your brand.",
    },
    {
      step: "02",
      icon: FileUp,
      title: "Upload Artwork & Details",
      desc: "Attach your PDF, AI, or high-res artwork. Specify quantities and any custom finishing requirements.",
    },
    {
      step: "03",
      icon: Eye,
      title: "Approve Your Free Proof",
      desc: "Our prepress experts inspect bleed, trim, and CMYK gamut, sending you a free digital soft proof for sign-off.",
    },
    {
      step: "04",
      icon: Truck,
      title: "Fast Production & Delivery",
      desc: "Printed with precision offset & digital presses, carefully packed, and dispatched Australia-wide.",
    },
  ];

  const current = steps[activeStep];
  const CurrentIcon = current.icon;

  return (
    <section className="py-20 bg-[#0f172a] text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Title + Active Step Spotlight */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">
                <span className="w-4 h-0.5 bg-[#0284c7] rounded"></span>
                SIMPLE PROCESS
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                From Quote to Delivery <br />
                <span className="text-[#0284c7]">in 4 Easy Steps</span>
              </h2>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-[#0c1e35] border border-slate-800 p-7 shadow-2xl relative overflow-hidden">
              <span className="absolute -right-4 -bottom-6 text-[110px] font-black text-white/5 select-none leading-none">
                {current.step}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-[#0284c7] text-white flex items-center justify-center mb-5 shadow-lg shadow-sky-950/60">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                Step {current.step}
              </div>
              <h3 className="text-xl font-extrabold text-white mt-1">
                {current.title}
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {current.desc}
              </p>
              <Link
                to="/request-a-quote"
                className="inline-flex items-center gap-2 mt-6 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors"
              >
                Start Your Order <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Vertical Timeline */}
          <div className="lg:col-span-7 relative space-y-4">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 flex items-start gap-4 ${
                    isActive
                      ? "bg-slate-900 border-[#0284c7] shadow-lg shadow-sky-950/30"
                      : "bg-slate-900/40 border-slate-800/80 hover:border-slate-700"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#0284c7] text-white"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4
                        className={`text-sm font-bold ${
                          isActive ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {item.title}
                      </h4>
                      <span
                        className={`text-xs font-black ${
                          isActive ? "text-sky-400" : "text-slate-600"
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
