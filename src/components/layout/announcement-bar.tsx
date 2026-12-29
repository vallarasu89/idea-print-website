export function AnnouncementBar({ scrolled = false }: { scrolled?: boolean }) {
  return (
    <div
      className={`text-xs border-b py-2 px-4 transition-colors duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md text-slate-600 border-slate-200/80"
          : "bg-[#0b101d] text-white border-slate-800/80"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center font-normal">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00c8ff] animate-pulse"></span>
          <span>
            Free delivery on standard orders over{" "}
            <strong className={`font-semibold ${scrolled ? "text-slate-900" : "text-white"}`}>$50</strong>
          </span>
        </div>

        <span className={`hidden sm:inline ${scrolled ? "text-slate-300" : "text-slate-700"}`}>|</span>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899]"></span>
          <span>
            Mention code{" "}
            <strong
              className={`font-semibold px-1.5 py-0.5 rounded ${
                scrolled ? "text-[#0284c7] bg-sky-50" : "text-[#facc15] bg-white/10"
              }`}
            >
              IDEA20
            </strong>{" "}
            for 20% off your first quote
          </span>
        </div>

        <span className={`hidden md:inline ${scrolled ? "text-slate-300" : "text-slate-700"}`}>|</span>

        <div className="hidden md:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]"></span>
          <span>
            Same-day proofing for artwork submitted before{" "}
            <strong className={`font-semibold ${scrolled ? "text-slate-900" : "text-white"}`}>12:00 PM</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
