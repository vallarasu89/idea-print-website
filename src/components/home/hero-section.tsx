import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, FileUp, Truck, CreditCard } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative bg-[#0a0f1d] text-white overflow-hidden py-16 lg:py-24 border-b border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,86,237,0.25),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              UNITED STATES&apos; #1 ONLINE PRINT SHOP
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              Print That Makes <br />
              Your Brand <br />
              <span className="bg-gradient-to-r from-[#00c8ff] via-[#38bdf8] to-[#1e56ed] bg-clip-text text-transparent">
                Unforgettable
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Premium quality printing for businesses, brands, and creatives. Tell us what you need, share your artwork, and receive a fast, personalized quote from our Austin & Houston prepress teams.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/request-a-quote"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-[#0284c7] hover:bg-[#0369a1] shadow-xl hover:shadow-2xl transition-all glow-blue group"
              >
                <Sparkles className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
                Request a Quote
              </Link>

              <Link
                to="/upload-artwork"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 transition-all"
              >
                <FileUp className="w-4 h-4 text-cyan-400" />
                Upload Your Design
              </Link>
            </div>

            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-center lg:justify-start gap-8 sm:gap-12 text-slate-300">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  50<span className="text-cyan-400">K+</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Happy Customers</div>
              </div>

              <div className="w-px h-8 bg-slate-800" />

              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  200<span className="text-cyan-400">+</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Product Types</div>
              </div>

              <div className="w-px h-8 bg-slate-800" />

              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  4.9<span className="text-cyan-400">★</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Average Rating</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md h-80 sm:h-96 flex items-center justify-center">
              <div
                className="absolute w-64 h-40 sm:w-72 sm:h-44 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-2xl transition-transform"
                style={{ transform: "rotate(-12deg) translate(-20px, 15px)" }}
              />

              <div
                className="relative z-10 w-72 sm:w-80 h-44 sm:h-48 rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 flex flex-col justify-between"
                style={{ transform: "rotate(4deg)" }}
              >
                <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-cyan-400 via-pink-500 to-amber-400 mb-3" />

                <div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">Alexandra Chen</h3>
                  <p className="text-xs text-slate-500 font-medium">Creative Director · Idea Print</p>

                  <div className="mt-4 space-y-1.5">
                    <div className="h-1.5 w-36 bg-slate-100 rounded-full" />
                    <div className="h-1.5 w-24 bg-slate-100 rounded-full" />
                  </div>
                </div>

                <div className="self-end inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0284c7] text-[10px] font-bold text-white shadow">
                  16pt PREMIUM STOCK
                </div>
              </div>

              <div className="absolute -top-4 right-2 sm:right-6 z-20 bg-white/95 backdrop-blur-md text-slate-900 px-4 py-2.5 rounded-xl shadow-xl border border-slate-200/80 flex items-center gap-2.5 animate-float">
                <CreditCard className="w-5 h-5 text-amber-500" />
                <div className="text-left">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Starting From</div>
                  <div className="text-xs font-black text-slate-900">$14.99 <span className="font-normal text-[10px] text-slate-600">/ 250 cards</span></div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-2 sm:left-4 z-20 bg-emerald-50 text-emerald-950 px-4 py-2.5 rounded-xl shadow-xl border border-emerald-200/80 flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-emerald-600" />
                <div className="text-left">
                  <div className="text-xs font-bold text-emerald-900">Same Day Dispatch</div>
                  <div className="text-[10px] text-emerald-700">Approve before 12:00 PM</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
