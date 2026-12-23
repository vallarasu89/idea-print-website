import { Link } from "react-router-dom";
import { FileQuestion, Home, Search } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { PageMeta } from "@/components/seo/PageMeta";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <PageMeta title="404 Page Not Found | Idea Print Australia" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0284c7]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="fixed top-0 left-0 right-0 h-1 flex z-50">
        <div className="h-full flex-1 bg-cyan-400" />
        <div className="h-full flex-1 bg-pink-500" />
        <div className="h-full flex-1 bg-yellow-400" />
        <div className="h-full flex-1 bg-slate-900" />
      </div>

      <div className="relative z-10 max-w-lg w-full text-center">
        <div className="inline-flex justify-center mb-6">
          <Logo variant="light" size="lg" />
        </div>

        <div className="w-20 h-20 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-400 shadow-xl">
          <FileQuestion className="w-10 h-10" />
        </div>

        <span className="text-xs uppercase tracking-widest font-mono text-cyan-400 font-semibold">
          Error 404 • Plate Not Found
        </span>

        <h1 className="text-4xl sm:text-5xl font-black mt-2 tracking-tight">
          Page Off The Trim Line
        </h1>

        <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
          The catalogue item or page you are looking for may have been archived, renamed, or falls outside our printable area.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0284c7] hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30"
          >
            <Home className="w-4 h-4" /> Return to Homepage
          </Link>
          <Link
            to="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm transition-all"
          >
            <Search className="w-4 h-4" /> Browse Catalogue
          </Link>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 flex items-center justify-center gap-6 text-xs text-slate-500">
          <Link to="/request-a-quote" className="hover:text-cyan-400 transition-colors">
            Request a Quote
          </Link>
          <span>•</span>
          <Link to="/file-guidelines" className="hover:text-cyan-400 transition-colors">
            Artwork Guidelines
          </Link>
          <span>•</span>
          <Link to="/contact" className="hover:text-cyan-400 transition-colors">
            Contact Team
          </Link>
        </div>
      </div>
    </div>
  );
}
