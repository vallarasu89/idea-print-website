import { Link } from "react-router-dom";
import { Sparkles, PhoneCall } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute right-40 -bottom-20 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center lg:text-left space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-[10px] font-black uppercase tracking-wider">
                FIRST TIME QUOTE?
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Get 20% Off Your <br />
                <span className="text-amber-300">First Print Quote</span> Today
              </h2>
              <p className="text-sm sm:text-base text-blue-100 max-w-xl">
                Mention code <strong className="text-white underline">IDEA20</strong> in your quote request. Applies to any commercial product, paper stock, or finishing.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto shrink-0">
              <Link
                to="/request-a-quote"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-blue-700 bg-white hover:bg-slate-100 shadow-xl transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                Request a Quote
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-sm transition-all"
              >
                <PhoneCall className="w-4 h-4 text-cyan-300" />
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
