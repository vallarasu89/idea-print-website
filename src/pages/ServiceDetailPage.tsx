import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Star,
  Sparkles,
  Trophy,
  Leaf,
  Palette,
  CheckCircle2,
  Clock,
  FileCheck,
  ShieldCheck,
  RotateCcw,
  UploadCloud,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { PageMeta } from "@/components/seo/PageMeta";
import { useGetServiceBySlugQuery, useGetPublicServicesQuery } from "@/store/api/public-api";
import NotFoundPage from "./NotFoundPage";

export default function ServiceDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: apiService, isLoading } = useGetServiceBySlugQuery(slug, { skip: !slug });
  const { data: relatedData } = useGetPublicServicesQuery({ limit: 4 });

  const formatSlugTitle = (s: string) =>
    s
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const getFallbackImage = (s: string) => {
    if (s.includes("card")) return "/images/business-cards.jpg";
    if (s.includes("flyer") || s.includes("brochure")) return "/images/flyers-brochures.jpg";
    if (s.includes("banner") || s.includes("poster")) return "/images/banners-posters.jpg";
    if (s.includes("sticker") || s.includes("label")) return "/images/stickers-labels.jpg";
    if (s.includes("packaging") || s.includes("box")) return "/images/categories/packaging.svg";
    if (s.includes("tumbler") || s.includes("merch") || s.includes("promo")) return "/images/promotional.jpg";
    if (s.includes("letterhead")) return "/images/categories/letterheads.svg";
    return "/images/business-cards.jpg";
  };

  const service =
    apiService ||
    (slug
      ? {
          id: slug,
          name: formatSlugTitle(slug),
          slug,
          short_description:
            "Premium commercial offset & digital CMYK printing with custom sizes, stocks, and finishing.",
          description:
            "High-precision commercial printing tailored for brands, agencies, and businesses. Choose your preferred size, paper stock, quantity, and turnaround.",
          cover_image_url: getFallbackImage(slug),
          indicative_price_text: "From $18.99",
          category: { name: "Print Products", slug: "business-cards" },
          is_bestseller: true,
        }
      : null);

  const [selectedSize, setSelectedSize] = useState('3.5" × 2" Standard');
  const [selectedStock, setSelectedStock] = useState("16pt Matte");
  const [selectedQty, setSelectedQty] = useState("250");
  const [selectedTurnaround, setSelectedTurnaround] = useState("Standard");
  const [activeTab, setActiveTab] = useState<"specs" | "files" | "reviews" | "faq">("specs");

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse space-y-8">
        <div className="h-6 w-64 bg-slate-200 rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 h-96 bg-slate-200 rounded-2xl" />
          <div className="lg:col-span-5 h-96 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!service) {
    return <NotFoundPage />;
  }

  const handleOrderNow = () => {
    const query = new URLSearchParams({
      serviceId: service.id,
      serviceName: service.name,
      size: selectedSize,
      stock: selectedStock,
      quantity: selectedQty,
      turnaround: selectedTurnaround,
    }).toString();

    navigate(`/checkout?${query}`);
  };

  const handleStartQuote = () => {
    const query = new URLSearchParams({
      serviceId: service.id,
      serviceName: service.name,
      size: selectedSize,
      stock: selectedStock,
      quantity: selectedQty,
      turnaround: selectedTurnaround,
    }).toString();

    navigate(`/request-a-quote?${query}`);
  };

  const specs = service.specifications || {};

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title={service.meta_title || `${service.name} | Idea Print Australia`}
        description={
          service.meta_description ||
          service.short_description ||
          `Request a custom commercial printing quote for ${service.name} at Idea Print Australia.`
        }
        canonicalPath={`/services/${service.slug}`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: service.category?.name || "Services", href: `/categories/${service.category?.slug}` },
            { label: service.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6">
          <div className="lg:col-span-7 space-y-8">
            <div className="relative bg-white rounded-3xl p-8 border border-slate-200 shadow-sm overflow-hidden flex flex-col items-center justify-center min-h-[380px]">
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                Matte Finish & Offset CMYK
              </div>

              <div className="relative w-full max-w-md h-64 sm:h-72 my-6 flex items-center justify-center overflow-hidden rounded-2xl">
                <OptimizedImage
                  src={service.cover_image_url || "/images/products/matte-cards.svg"}
                  alt={service.name}
                  width={380}
                  height={260}
                  className="w-full h-full rounded-2xl object-contain drop-shadow-2xl"
                  priority
                />
              </div>

              <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 bg-slate-100/90 px-3 py-1.5 rounded-full">
                🔍 300 DPI Vector CMYK Specimen
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2.5 p-2">
                <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900 leading-tight">16pt Stock</div>
                  <div className="text-[10px] text-slate-500">350gsm thick card</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 border-l border-slate-100">
                <Leaf className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900 leading-tight">FSC Certified</div>
                  <div className="text-[10px] text-slate-500">Eco-friendly paper</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 border-l border-slate-100">
                <Palette className="w-5 h-5 text-blue-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900 leading-tight">Full Bleed</div>
                  <div className="text-[10px] text-slate-500">Vivid offset printing</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 border-l border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-slate-900 leading-tight">Free Soft Proof</div>
                  <div className="text-[10px] text-slate-500">Approved before print</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("specs")}
                  className={`px-5 py-3.5 transition-colors ${
                    activeTab === "specs"
                      ? "bg-white text-[#0284c7] border-b-2 border-[#0284c7] font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setActiveTab("files")}
                  className={`px-5 py-3.5 transition-colors ${
                    activeTab === "files"
                      ? "bg-white text-[#0284c7] border-b-2 border-[#0284c7] font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  File Guidelines
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`px-5 py-3.5 transition-colors ${
                    activeTab === "reviews"
                      ? "bg-white text-[#0284c7] border-b-2 border-[#0284c7] font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Reviews (1.2k)
                </button>
                <button
                  onClick={() => setActiveTab("faq")}
                  className={`px-5 py-3.5 transition-colors ${
                    activeTab === "faq"
                      ? "bg-white text-[#0284c7] border-b-2 border-[#0284c7] font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  FAQ
                </button>
              </div>

              <div className="p-6">
                {activeTab === "specs" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-xs">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Dimensions
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.dimensions || '3.5" × 2.0" (89 × 51mm)'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Card Weight / Stock
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.card_weight || specs.paper_weight || "16pt / 350gsm premium stock"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Coating / Finish
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.coating || "Matte aqueous coating both sides"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Print Method
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.print_method || "Full-colour offset CMYK"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Bleed Area
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.bleed_area || "3mm on all edges"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Safe Zone
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.safe_zone || "3mm inside trim line"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Minimum Resolution
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.resolution || "300 DPI at 100% scale"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Colour Mode
                      </span>
                      <span className="font-semibold text-slate-800">
                        {specs.colour_mode || "CMYK (Convert all RGB & Pantone)"}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "files" && (
                  <div className="space-y-4 text-xs text-slate-600">
                    <p className="font-medium text-slate-800">
                      We accept print-ready files in the following vector and raster formats:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["PDF (Recommended)", "AI (Adobe Illustrator)", "EPS", "PSD", "TIFF", "High-res PNG"].map(
                        (ext) => (
                          <span
                            key={ext}
                            className="px-3 py-1 rounded-lg bg-slate-100 font-bold text-slate-700 text-[11px]"
                          >
                            {ext}
                          </span>
                        )
                      )}
                    </div>
                    <ul className="list-disc pl-5 space-y-1.5 pt-2 text-slate-500">
                      <li>Include a 3mm bleed on all external edges.</li>
                      <li>Keep all important text and logos at least 3mm away from the trim edge.</li>
                      <li>Convert all fonts to outlines / paths.</li>
                      <li>Save with CMYK colour profile for accurate colour rendering.</li>
                    </ul>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-1 text-amber-400 mb-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-700 italic">
                        &ldquo;Absolutely stunning quality. The matte finish is so premium — our clients always comment on how professional they feel.&rdquo;
                      </p>
                      <span className="text-[10px] text-slate-500 font-bold block mt-2">
                        Sarah M. — Studio Owner ✓ Verified Customer
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center gap-1 text-amber-400 mb-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-700 italic">
                        &ldquo;Colours matched my Illustrator CMYK file perfectly. The bleed check caught an alignment mistake before printing.&rdquo;
                      </p>
                      <span className="text-[10px] text-slate-500 font-bold block mt-2">
                        James K. — Graphic Designer ✓ Verified Customer
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "faq" && (
                  <div className="space-y-3 text-xs text-slate-600">
                    <div>
                      <h5 className="font-bold text-slate-900">How long does quote approval take?</h5>
                      <p className="text-slate-500 mt-0.5">
                        Our prepress team usually responds with a confirmed estimate and digital soft proof within 1 to 2 business hours.
                      </p>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">Can I request a physical sample?</h5>
                      <p className="text-slate-500 mt-0.5">
                        Yes! Request a free paper sample pack through our quote form or contact page.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-[#0284c7] uppercase tracking-widest">
                  <span>• {service.category?.name || "CATALOGUE"}</span>
                  <span>• PREMIUM RANGE</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  {service.name}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-700">4.9</span>
                  <span className="text-xs text-slate-400">· 1,247 reviews</span>
                  <span className="px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 text-[10px] font-bold">
                    🔥 Bestseller
                  </span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Submit requirements today → Ships in <strong>3–5 business days</strong> with free proof check.
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
                  <span>SIZE</span>
                  <Link to="/file-guidelines" className="text-[#0284c7] hover:underline font-normal text-[11px]">
                    View size guide →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {['3.5" × 2" Standard', '2.5" × 2.5" Square', '2" × 2" Mini', '4" × 3.5" Folded'].map(
                    (size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all ${
                          selectedSize === size
                            ? "border-[#0284c7] bg-blue-50/70 text-blue-700 font-bold shadow-sm"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        {size}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-800 mb-2">PAPER STOCK</div>
                <div className="grid grid-cols-2 gap-2">
                  {["16pt Matte", "18pt Gloss", "16pt Kraft", "Black Soft Touch"].map((stock) => (
                    <button
                      key={stock}
                      type="button"
                      onClick={() => setSelectedStock(stock)}
                      className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all ${
                        selectedStock === stock
                          ? "border-[#0284c7] bg-blue-50/70 text-blue-700 font-bold shadow-sm"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                      }`}
                    >
                      {stock}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
                  <span>QUANTITY</span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    ↑ Bigger quantity = higher volume savings
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { qty: "100", label: "Cards", tag: "" },
                    { qty: "250", label: "Cards", tag: "" },
                    { qty: "500", label: "Cards", tag: "BEST VALUE" },
                    { qty: "1,000", label: "Cards", tag: "POPULAR" },
                  ].map((q) => (
                    <button
                      key={q.qty}
                      type="button"
                      onClick={() => setSelectedQty(q.qty)}
                      className={`py-2.5 px-2 text-center rounded-xl border transition-all relative ${
                        selectedQty === q.qty
                          ? "border-[#0284c7] bg-blue-50/80 text-blue-800 font-black shadow-sm ring-1 ring-[#0284c7]"
                          : "border-slate-200 hover:border-slate-300 text-slate-700"
                      }`}
                    >
                      {q.tag && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#0284c7] text-white text-[8px] font-black rounded-full uppercase whitespace-nowrap">
                          {q.tag}
                        </span>
                      )}
                      <div className="text-xs font-bold">{q.qty}</div>
                      <div className="text-[10px] text-slate-400">{q.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-800 mb-2">TURNAROUND</div>
                <div className="space-y-2">
                  {[
                    {
                      id: "Standard",
                      name: "Standard Turnaround",
                      desc: "Dispatches in 3–5 business days",
                      badge: "INCLUDED",
                    },
                    {
                      id: "Rush",
                      name: "⚡ Rush Production",
                      desc: "Next business day dispatch",
                      badge: "PRIORITY",
                    },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTurnaround(t.id)}
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                        selectedTurnaround === t.id
                          ? "border-[#0284c7] bg-blue-50/50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-900">{t.name}</div>
                        <div className="text-[10px] text-slate-500">{t.desc}</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {t.badge}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center">
                <UploadCloud className="w-5 h-5 text-[#0284c7] mx-auto mb-1" />
                <div className="text-xs font-bold text-slate-800">Have Artwork Ready?</div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  You can attach PDF, AI, PSD, or PNG files directly in the quote form.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>Selected Size:</span>
                  <span className="font-semibold text-slate-900">{selectedSize}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Stock:</span>
                  <span className="font-semibold text-slate-900">{selectedStock}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Quantity:</span>
                  <span className="font-semibold text-slate-900">{selectedQty} cards</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Turnaround:</span>
                  <span className="font-semibold text-slate-900">{selectedTurnaround}</span>
                </div>
                <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between items-center text-slate-900 font-bold">
                  <span>Quote Estimate:</span>
                  <span className="text-[#0284c7] font-black">Provided upon submission</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleOrderNow}
                  className="w-full py-4 px-6 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-sm shadow-xl hover:shadow-2xl transition-all glow-blue flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
                  Order & Pay Now
                </button>

                <button
                  type="button"
                  onClick={handleStartQuote}
                  className="w-full py-3 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Request a Quote with These Specs
                </button>
              </div>

              <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  SSL Secure
                </span>
                <span className="flex items-center gap-1">
                  <FileCheck className="w-3.5 h-3.5 text-[#0284c7]" />
                  Free Prepress Proof
                </span>
                <span className="flex items-center gap-1">
                  <RotateCcw className="w-3.5 h-3.5 text-pink-600" />
                  Satisfaction Guarantee
                </span>
              </div>
            </div>
          </div>
        </div>

        {relatedData && relatedData.items && (
          <div className="mt-20 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                You Might <span className="text-[#0284c7]">Also Need</span>
              </h3>
              <Link to="/services" className="text-xs font-bold text-[#0284c7] hover:underline">
                View all products →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedData.items.slice(0, 4).map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div className="relative h-36 bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center mb-4">
                    <OptimizedImage
                      src={getFallbackImage(rel.slug)}
                      alt={rel.name}
                      width={240}
                      height={160}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors">
                      {rel.name}
                    </h4>
                    <div className="flex items-center gap-1 text-amber-400 mt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-2.5 h-2.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
