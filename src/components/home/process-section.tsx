import { ShoppingBag, FileUp, Eye, Truck } from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      step: 1,
      icon: ShoppingBag,
      iconBg: "bg-blue-50 text-blue-600",
      title: "Choose Your Service",
      desc: "Browse our catalogue and choose the product, dimensions, stock, and finishing options for your brand.",
    },
    {
      step: 2,
      icon: FileUp,
      iconBg: "bg-amber-50 text-amber-600",
      title: "Upload Artwork & Details",
      desc: "Attach your PDF, AI, or high-res artwork. Specify quantities and any custom finishing requirements.",
    },
    {
      step: 3,
      icon: Eye,
      iconBg: "bg-pink-50 text-pink-600",
      title: "Approve Your Free Proof",
      desc: "Our prepress experts inspect bleed, trim, and CMYK gamut, sending you a free digital soft proof for sign-off.",
    },
    {
      step: 4,
      icon: Truck,
      iconBg: "bg-emerald-50 text-emerald-600",
      title: "Fast Production & Delivery",
      desc: "Printed with precision offset & digital presses, carefully packed, and dispatched Australia-wide.",
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">
            <span className="w-4 h-0.5 bg-blue-600 rounded"></span>
            SIMPLE PROCESS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            From Quote to Delivery <br />
            <span className="text-blue-600">in 4 Easy Steps</span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/4 left-16 right-16 h-0.5 bg-gradient-to-r from-blue-200 via-pink-200 to-emerald-200 -z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
                >
                  <div className="relative mb-5">
                    <div
                      className={`w-16 h-16 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-inner`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 text-white text-[11px] font-black flex items-center justify-center shadow">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
