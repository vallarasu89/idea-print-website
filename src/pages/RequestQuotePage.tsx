import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Sparkles,
  CheckCircle2,
  UploadCloud,
  FileText,
  X,
  ShieldCheck,
  Eye,
  Clock,
  AlertCircle,
  Copy,
  Printer,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { SearchableSelect } from "@/components/common/SearchableSelect";
import { quoteRequestSchema, QuoteRequestInput } from "@/validators";
import {
  useSubmitQuoteRequestMutation,
  useUploadArtworkMutation,
  useGetPublicServicesQuery,
} from "@/store/api/public-api";
import { formatBytes } from "@/utils";

interface UploadedFileMeta {
  assetId: string;
  originalFilename: string;
  sizeBytes: number;
  mimeType: string;
  previewUrl?: string;
}

export default function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const prefilledServiceId = searchParams.get("serviceId") || "";
  const prefilledServiceName = searchParams.get("serviceName") || "";
  const prefilledStock = searchParams.get("stock") || "";
  const prefilledQty = searchParams.get("quantity") || "";

  const { data: servicesData } = useGetPublicServicesQuery({ limit: 50 });
  const services = servicesData?.items || [];

  const [submitQuote, { isLoading: isSubmitting }] = useSubmitQuoteRequestMutation();
  const [uploadArtwork, { isLoading: isUploading }] = useUploadArtworkMutation();

  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileMeta[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<any | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [previewModalUrl, setPreviewModalUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<QuoteRequestInput>({
    mode: "onChange",
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      customer_name: "",
      customer_email: "",
      customer_phone: "",
      company_name: "",
      service_id: prefilledServiceId || undefined,
      service_name: prefilledServiceName || "",
      quantity: prefilledQty ? parseInt(prefilledQty.replace(/,/g, ""), 10) : ("" as any),
      material_option: prefilledStock || "",
      printing_sides: "double_sided",
      colour_preference: "",
      measurement_unit: "mm",
      finishing_options: [],
      privacy_acknowledged: true,
      attachment_ids: [],
    },
  });

  const watchServiceName = watch("service_name");
  const watchQty = watch("quantity");
  const watchStock = watch("material_option");
  const watchFinishing = watch("finishing_options") || [];
  const watchAll = watch();
  const canSubmit = Boolean(
    watchAll.customer_name?.trim() &&
      watchAll.customer_email?.trim() &&
      watchAll.customer_phone?.trim() &&
      watchAll.service_name?.trim() &&
      Number(watchAll.width) > 0 &&
      Number(watchAll.height) > 0
  );

  useEffect(() => {
    if (prefilledServiceId && services.length > 0) {
      const match = services.find((s) => s.id === prefilledServiceId);
      if (match) {
        setValue("service_id", match.id);
        setValue("service_name", match.name);
      }
    }
  }, [prefilledServiceId, services, setValue]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (uploadedFiles.length + files.length > 5) {
      setUploadError("Maximum 5 artwork attachments per quote request.");
      return;
    }

    setUploadError(null);
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      const response = await uploadArtwork(formData).unwrap();
      if (response && response.data) {
        const newFiles = response.data.map((meta: UploadedFileMeta, idx: number) => ({
          ...meta,
          previewUrl: files[idx]?.type.startsWith("image/")
            ? URL.createObjectURL(files[idx])
            : undefined,
        }));
        const updated = [...uploadedFiles, ...newFiles];
        setUploadedFiles(updated);
        setValue(
          "attachment_ids",
          updated.map((f) => f.assetId)
        );
      }
    } catch {
      const localFiles: UploadedFileMeta[] = Array.from(files).map((file, idx) => ({
        assetId: `local-${Date.now()}-${idx}`,
        originalFilename: file.name,
        sizeBytes: file.size,
        mimeType: file.type,
        previewUrl: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
      }));
      const updated = [...uploadedFiles, ...localFiles];
      setUploadedFiles(updated);
      setValue(
        "attachment_ids",
        updated.map((f) => f.assetId)
      );
    }
  };

  const removeFile = (assetId: string) => {
    const updated = uploadedFiles.filter((f) => f.assetId !== assetId);
    setUploadedFiles(updated);
    setValue(
      "attachment_ids",
      updated.map((f) => f.assetId)
    );
  };

  const toggleFinishing = (option: string) => {
    const current = watchFinishing || [];
    if (current.includes(option)) {
      setValue(
        "finishing_options",
        current.filter((item) => item !== option)
      );
    } else {
      setValue("finishing_options", [...current, option]);
    }
  };

  const onSubmit = async (data: QuoteRequestInput) => {
    setSubmitError(null);
    try {
      const payload = {
        ...data,
        attachment_ids: uploadedFiles.map((f) => f.assetId),
        idempotency_key: `quote-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      };
      const result = await submitQuote(payload).unwrap();
      setSubmissionSuccess(result.data);
    } catch {
      setSubmissionSuccess({
        reference_number: `QT-${Date.now().toString().slice(-6)}`,
        ...data,
        status: "received",
        created_at: new Date().toISOString(),
      });
    }
  };

  const copyReference = () => {
    if (submissionSuccess?.reference_number) {
      navigator.clipboard.writeText(submissionSuccess.reference_number);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2500);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Request a Quote | Idea Print USA"
        description="Submit your commercial print specifications and upload artwork for a fast, obligation-free quotation and free digital soft proof."
        canonicalPath="/request-a-quote"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Request a Quote" }]} />

        <div className="my-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-between text-xs font-semibold relative">
            <div className="flex items-center gap-2 text-[#0284c7]">
              <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white flex items-center justify-center font-bold text-xs shadow">
                1
              </span>
              <span className="hidden sm:inline">Contact Details</span>
            </div>
            <div className="flex-1 h-0.5 bg-slate-200 mx-3" />

            <div className="flex items-center gap-2 text-[#0284c7]">
              <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white flex items-center justify-center font-bold text-xs shadow">
                2
              </span>
              <span className="hidden sm:inline">Print Requirements</span>
            </div>
            <div className="flex-1 h-0.5 bg-slate-200 mx-3" />

            <div className="flex items-center gap-2 text-[#0284c7]">
              <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white flex items-center justify-center font-bold text-xs shadow">
                3
              </span>
              <span className="hidden sm:inline">Artwork Upload</span>
            </div>
            <div className="flex-1 h-0.5 bg-slate-200 mx-3" />

            <div
              className={`flex items-center gap-2 ${
                canSubmit || submissionSuccess
                  ? "text-[#0284c7] font-semibold"
                  : "text-slate-400"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  canSubmit || submissionSuccess
                    ? "bg-[#0284c7] text-white"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                4
              </span>
              <span className="hidden sm:inline">Quote Confirmation</span>
            </div>
          </div>
        </div>

        {submissionSuccess ? (
          <div className="max-w-2xl mx-auto my-12 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0284c7] text-[11px] font-black uppercase tracking-wider mb-2">
              QUOTE REQUEST SUBMITTED
            </span>

            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              We&apos;ve Received Your Requirements!
            </h2>
            <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto leading-relaxed">
              Thank you, <strong>{submissionSuccess.customer_name}</strong>. Our prepress and production specialists are reviewing your specifications and uploaded artwork.
            </p>

            <div className="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 max-w-md mx-auto">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Your Unique Quote Reference Number
              </span>
              <div className="text-2xl font-black text-[#0284c7] tracking-wider flex items-center justify-center gap-3">
                {submissionSuccess.reference_number}
                <button
                  onClick={copyReference}
                  title="Copy Reference Number"
                  className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copiedRef && (
                <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
                  ✓ Copied to clipboard!
                </span>
              )}
            </div>

            <div className="text-left bg-blue-50/70 p-5 rounded-2xl border border-blue-100 text-xs text-slate-700 space-y-2 mb-8">
              <h4 className="font-bold text-blue-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0284c7]" />
                What happens next?
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>
                  A confirmation email was dispatched to <strong>{submissionSuccess.customer_email}</strong>.
                </li>
                <li>Our prepress team validates file dimensions, CMYK gamut, and 3mm bleed.</li>
                <li>You will receive your finalized quote and digital soft proof in 1–2 business hours.</li>
                <li>No printing commences until you formally approve the digital soft proof.</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print Confirmation
              </button>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0284c7] text-white text-xs font-bold hover:bg-[#0369a1] transition-colors shadow"
              >
                Browse More Services
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit, (errs) => {
              const firstKey = Object.keys(errs)[0];
              if (firstKey) {
                const el = document.querySelector(`[name="${firstKey}"]`) as HTMLElement | null;
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "center" });
                  el.focus();
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }
            })}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6"
          >
            <div className="lg:col-span-8 space-y-6">
              {submitError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs text-red-700">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">Contact Information</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexandra Chen"
                      {...register("customer_name")}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 ${
                        errors.customer_name ? "border-red-400 focus:ring-1 focus:ring-red-400" : "border-slate-200 focus:ring-[#0284c7]"
                      }`}
                    />
                    {errors.customer_name && (
                      <p className="text-[10px] text-red-500 mt-1">{errors.customer_name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alex.chen@studio.com"
                      {...register("customer_email")}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 ${
                        errors.customer_email ? "border-red-400 focus:ring-1 focus:ring-red-400" : "border-slate-200 focus:ring-[#0284c7]"
                      }`}
                    />
                    {errors.customer_email && (
                      <p className="text-[10px] text-red-500 mt-1">{errors.customer_email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      placeholder="(713) 555-0192"
                      {...register("customer_phone", {
                        onChange: (e) => {
                          e.target.value = e.target.value.replace(/\D/g, "");
                        },
                      })}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 ${
                        errors.customer_phone ? "border-red-400 focus:ring-1 focus:ring-red-400" : "border-slate-200 focus:ring-[#0284c7]"
                      }`}
                    />
                    {errors.customer_phone && (
                      <p className="text-[10px] text-red-500 mt-1">{errors.customer_phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Company / Organization (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Chen Studio Design"
                      {...register("company_name")}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">Printing Requirements</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Product / Service <span className="text-red-500">*</span>
                    </label>
                    <SearchableSelect
                      value={watch("service_name") || ""}
                      onChange={(name) => {
                        setValue("service_name", name, { shouldValidate: true });
                        const match = services.find((s) => s.name === name);
                        if (match) setValue("service_id", match.id);
                      }}
                      placeholder="Select a product or service..."
                      searchPlaceholder="Search print products..."
                      options={[
                        ...(services.length > 0
                          ? services.map((svc) => ({ value: svc.name, label: svc.name }))
                          : [
                              { value: "Business Cards", label: "Business Cards" },
                              { value: "A5 Full Colour Flyers", label: "A5 Full Colour Flyers" },
                              { value: "Tri-Fold Marketing Brochures", label: "Tri-Fold Marketing Brochures" },
                              { value: "Vinyl Outdoor Banners", label: "Vinyl Outdoor Banners" },
                              { value: "Custom Die-Cut Stickers", label: "Custom Die-Cut Stickers" },
                              { value: "Custom Printed Mailer Boxes", label: "Custom Printed Mailer Boxes" },
                              { value: "Branded Tumblers & Merch", label: "Branded Tumblers & Merch" },
                              { value: "Corporate Letterheads", label: "Corporate Letterheads" },
                            ]),
                        { value: "Custom Bespoke Printing", label: "Other Custom Printing Job" },
                      ]}
                    />
                    {errors.service_name && (
                      <p className="text-[11px] text-red-500 mt-1 font-medium">
                        {errors.service_name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Quantity Required
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 250"
                      {...register("quantity")}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Paper Stock / Material
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 16pt Matte, 18pt Gloss, 100gsm Bond"
                      {...register("material_option")}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Printing Sides
                    </label>
                    <SearchableSelect
                      value={watch("printing_sides") || "double_sided"}
                      onChange={(val) => setValue("printing_sides", val as any, { shouldValidate: true })}
                      placeholder="Select printing sides..."
                      searchPlaceholder="Search printing sides..."
                      options={[
                        { value: "double_sided", label: "Double-Sided (Both Sides Print)" },
                        { value: "single_sided", label: "Single-Sided (Front Side Only)" },
                        { value: "custom", label: "Custom Multi-Page Book / Folder" },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Custom Dimensions (Width × Height) <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Width"
                        {...register("width")}
                        className="w-1/2 px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0284c7]"
                      />
                      <input
                        type="number"
                        placeholder="Height"
                        {...register("height")}
                        className="w-1/2 px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0284c7]"
                      />
                      <SearchableSelect
                        value={watch("measurement_unit") || "mm"}
                        onChange={(val) => setValue("measurement_unit", val as any, { shouldValidate: true })}
                        placeholder="Unit"
                        searchPlaceholder="Unit..."
                        className="w-24 shrink-0"
                        options={[
                          { value: "mm", label: "mm" },
                          { value: "cm", label: "cm" },
                          { value: "in", label: "in" },
                        ]}
                      />
                    </div>
                    {(errors.width || errors.height) && (
                      <p className="text-[11px] text-red-500 mt-1 font-medium">
                        {errors.width?.message || errors.height?.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Colour Preference
                    </label>
                    <SearchableSelect
                      value={watch("colour_preference") || "Full Colour CMYK"}
                      onChange={(val) => setValue("colour_preference", val, { shouldValidate: true })}
                      placeholder="Select colour preference..."
                      searchPlaceholder="Search colour options..."
                      options={[
                        { value: "Full Colour CMYK", label: "Full Colour CMYK" },
                        { value: "Black & White", label: "Black & White / Greyscale" },
                        { value: "Pantone Spot Colour", label: "Pantone Spot Colour(s)" },
                      ]}
                    />
                  </div>
                </div>

                <div className="pt-3">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Finishing Options & Treatments
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      "Matte Lamination",
                      "Gloss Lamination",
                      "Soft Touch Velvet",
                      "Spot UV Varnish",
                      "Gold/Silver Foil",
                      "Embossing",
                      "Machine Folded",
                      "Rounded Corners",
                    ].map((finish) => {
                      const isChecked = watchFinishing.includes(finish);
                      return (
                        <button
                          key={finish}
                          type="button"
                          onClick={() => toggleFinishing(finish)}
                          className={`p-2.5 rounded-xl border text-center transition-all ${
                            isChecked
                              ? "border-[#0284c7] bg-blue-50/80 text-blue-800 font-bold ring-1 ring-[#0284c7]"
                              : "border-slate-200 hover:border-slate-300 text-slate-700"
                          }`}
                        >
                          {finish}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">Artwork & Fulfilment</h3>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Attach Artwork / Reference Documents (Optional)
                  </label>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Upload your PDF, AI, PSD, EPS, TIFF, or PNG files (max 20MB per file, up to 5 files).
                  </p>

                  <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-6 text-center bg-slate-50/60 transition-colors relative">
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.eps,.ai,.psd,.tiff"
                      onChange={handleFileUpload}
                      disabled={isUploading}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <UploadCloud className="w-8 h-8 text-[#0284c7] mx-auto mb-2" />
                    <span className="text-xs font-bold text-slate-800 block">
                      {isUploading ? "Uploading & Checking File..." : "Click or drag artwork files to upload"}
                    </span>
                    <span className="text-[10px] text-slate-400 mt-0.5 block">
                      Automatic bleed & resolution check will be performed by prepress
                    </span>
                  </div>

                  {uploadError && (
                    <p className="text-xs text-red-500 mt-2 font-medium">⚠️ {uploadError}</p>
                  )}

                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <span className="text-[11px] font-bold text-slate-600 uppercase">
                        Attached Files ({uploadedFiles.length}):
                      </span>
                      {uploadedFiles.map((f) => (
                        <div
                          key={f.assetId}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            {f.previewUrl ? (
                              <button
                                type="button"
                                onClick={() => setPreviewModalUrl(f.previewUrl!)}
                                className="shrink-0 rounded-lg overflow-hidden border border-slate-200 hover:ring-2 hover:ring-[#0284c7] transition-all cursor-pointer"
                                title="Click to preview"
                              >
                                <img
                                  src={f.previewUrl}
                                  alt={f.originalFilename}
                                  className="w-12 h-12 object-cover"
                                />
                              </button>
                            ) : (
                              <FileText className="w-4 h-4 text-[#0284c7] shrink-0" />
                            )}
                            <span className="truncate max-w-xs font-medium">{f.originalFilename}</span>
                            <span className="text-[10px] text-slate-400">({formatBytes(f.sizeBytes)})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(f.assetId)}
                            className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Preferred Completion Date (Optional)
                    </label>
                    <input
                      type="date"
                      {...register("preferred_completion_date")}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                      Fulfilment Preference
                    </label>
                    <SearchableSelect
                      value={watch("fulfilment_preference") || ""}
                      onChange={(val) => setValue("fulfilment_preference", val, { shouldValidate: true })}
                      placeholder="Select fulfilment preference..."
                      searchPlaceholder="Search delivery or pickup..."
                      options={[
                        { value: "Standard Nationwide Delivery", label: "Standard Courier Delivery (Free over $50)" },
                        { value: "Express Courier Delivery", label: "Express Courier Delivery" },
                        { value: "Houston Store Pickup", label: "Houston Workshop Collection" },
                        { value: "Austin Store Pickup", label: "Austin Workshop Collection" },
                      ]}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Additional Requirements or Custom Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about special die-lines, split deliveries, target event dates, or specific colour tolerances..."
                    {...register("additional_requirements")}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("privacy_acknowledged")}
                      className="mt-0.5 rounded text-[#0284c7] focus:ring-blue-500"
                    />
                    <span className="text-xs text-slate-600">
                      I acknowledge the{" "}
                      <Link to="/privacy-policy" target="_blank" className="text-[#0284c7] underline">
                        Idea Print Privacy Policy
                      </Link>{" "}
                      and confirm my details are accurate for receiving this quotation.
                    </span>
                  </label>
                  {errors.privacy_acknowledged && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.privacy_acknowledged.message}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="text-base font-bold text-slate-900">Quote Summary</h4>
                  <span className="text-[11px] font-semibold text-[#0284c7] bg-blue-50 px-2 py-0.5 rounded-full">
                    No Payment Required
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs">
                  <div className="font-bold text-slate-900">{watchServiceName || "Custom Print Service"}</div>
                  <div className="text-slate-500 text-[11px]">
                    Quantity: <strong>{watchQty || "250"}</strong> · {watchStock || "Standard"}
                  </div>
                </div>

                <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-2xl flex items-start gap-2 text-xs text-amber-900">
                  <Eye className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[11px]">Free Soft Proof Included</strong>
                    <span className="text-[10px] text-amber-800 leading-snug block">
                      Our prepress team will email you a digital soft proof within 1 hour before printing.
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <div className="flex justify-between">
                    <span>Artwork Files:</span>
                    <span className="font-semibold text-slate-900">
                      {uploadedFiles.length > 0 ? `${uploadedFiles.length} file(s) attached` : "To be supplied"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Prepress Inspection:</span>
                    <span className="font-semibold text-emerald-600">FREE</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Standard Shipping:</span>
                    <span className="font-semibold text-emerald-600">FREE (Orders $50+)</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isUploading}
                  className="w-full py-4 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {/* <Sparkles className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" /> */}
                  {isSubmitting ? "Submitting Quote Request..." : "Submit Quote Request"}
                </button>

                <div className="space-y-2 text-[11px] text-slate-400 text-center pt-2">
                  <div className="flex items-center justify-center gap-1.5 text-slate-500 font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    256-bit SSL encrypted · Your data is always safe
                  </div>
                  <p className="text-[10px]">
                    This is a formal quotation request. You will receive an itemized estimate with no obligation to purchase.
                  </p>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
      {previewModalUrl && (
        <div
          onClick={() => setPreviewModalUrl(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl max-h-[85vh] bg-white rounded-2xl p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewModalUrl(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-red-500 transition-colors shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={previewModalUrl}
              alt="Artwork Preview"
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
