export function AnnouncementBar() {
  return (
    <div className="bg-[#0b101d] text-white text-xs border-b border-slate-800 py-2 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center font-normal">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00c8ff] animate-pulse"></span>
          <span>
            Free delivery on standard orders over <strong className="font-semibold text-white">$50</strong>
          </span>
        </div>

        <span className="hidden sm:inline text-slate-700">|</span>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899]"></span>
          <span>
            Mention code <strong className="font-semibold text-[#facc15] px-1 bg-white/10 rounded">IDEA20</strong> for 20% off your first quote
          </span>
        </div>

        <span className="hidden md:inline text-slate-700">|</span>

        <div className="hidden md:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]"></span>
          <span>
            Same-day proofing for artwork submitted before <strong className="font-semibold text-white">12:00 PM</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
