import { Link } from "react-router-dom";
import { PhoneCall } from "lucide-react";
import { QuoteButton } from "@/components/common/QuoteButton";

export function CtaBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#090d16] via-[#0f172a] to-[#082f49] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#00b7eb]/20 blur-3xl pointer-events-none" />
          <div className="absolute right-40 -bottom-20 w-96 h-96 rounded-full bg-[#ec008c]/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center lg:text-left space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#1b97cb]/20 border border-[#1b97cb]/40 text-[#7dd3fc] text-[10px] font-black uppercase tracking-wider">
                FIRST TIME QUOTE?
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Get 20% Off Your <br />
                <span className="text-[#38bdf8]">First Print Quote</span> Today
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                Mention code <strong className="text-[#ffe600] underline">IDEA20</strong> in your quote request. Applies to any commercial product, paper stock, or finishing.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto shrink-0">
              <QuoteButton
                to="/request-a-quote"
                label="Request a Quote"
                className="px-8 py-3.5 rounded-full text-sm shadow-xl"
                iconClassName="w-4 h-4 text-[#ffe600]"
              />
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all"
              >
                <PhoneCall className="w-4 h-4 text-[#38bdf8]" />
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
