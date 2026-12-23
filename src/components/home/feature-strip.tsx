import { Trophy, Truck, Palette, RefreshCw, Leaf } from "lucide-react";

export function FeatureStrip() {
  const features = [
    {
      icon: Trophy,
      iconColor: "text-amber-500 bg-amber-50",
      title: "Premium Quality Stock",
      desc: "16pt FSC-certified card, vivid CMYK offset print",
    },
    {
      icon: Truck,
      iconColor: "text-blue-500 bg-blue-50",
      title: "Fast Delivery Australia-Wide",
      desc: "Same-day dispatch on orders approved before 12 PM",
    },
    {
      icon: Palette,
      iconColor: "text-pink-500 bg-pink-50",
      title: "Free Digital Soft Proof",
      desc: "Approved by you before a single card is printed",
    },
    {
      icon: RefreshCw,
      iconColor: "text-indigo-500 bg-indigo-50",
      title: "100% Satisfaction Guarantee",
      desc: "Free reprint or correction — no questions asked",
    },
    {
      icon: Leaf,
      iconColor: "text-emerald-500 bg-emerald-50",
      title: "Eco-Friendly Printing",
      desc: "FSC-certified paper, vegetable-based inks",
    },
  ];

  return (
    <div className="bg-white border-b border-slate-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`flex items-start gap-3.5 ${
                  idx > 0 ? "pt-4 lg:pt-0 lg:pl-6" : ""
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconColor}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
