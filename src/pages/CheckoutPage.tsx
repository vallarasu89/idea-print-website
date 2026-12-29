import React, { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Copy,
  ShieldCheck,
  UploadCloud,
  FileText,
  X,
  Building2,
  QrCode,
  MapPin,
  Mail,
  AlertCircle,
  Sparkles,
  Printer,
  Lock,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { SearchableSelect } from "@/components/common/SearchableSelect";
import {
  useGetPublicServicesQuery,
  useSubmitQuoteRequestMutation,
  useUploadArtworkMutation,
} from "@/store/api/public-api";
import { formatBytes } from "@/utils";

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get("serviceId") || "";
  const initialServiceName = searchParams.get("serviceName") || "16pt Matte Business Cards";
  const initialSize = searchParams.get("size") || '3.5" × 2" Standard';
  const initialStock = searchParams.get("stock") || "16pt Matte";
  const initialQty = searchParams.get("quantity") || "250";
  const initialTurnaround = searchParams.get("turnaround") || "Standard";
  const artworkName = searchParams.get("artworkName") || "";
  const artworkUrl = searchParams.get("artworkUrl") || "";

  const { data: servicesData } = useGetPublicServicesQuery({ limit: 50 });
  const services = servicesData?.items || [];

  const [submitOrder, { isLoading: isSubmitting }] = useSubmitQuoteRequestMutation();
  const [uploadReceipt, { isLoading: isUploading }] = useUploadArtworkMutation();

  // Step 1: Service
  const [serviceName, setServiceName] = useState(initialServiceName);
  const [serviceId, setServiceId] = useState(initialServiceId);
  const [size, setSize] = useState(initialSize);
  const [stock, setStock] = useState(initialStock);
  const [quantity, setQuantity] = useState<number>(
    parseInt(initialQty.replace(/,/g, ""), 10) || 250
  );
  const [turnaround, setTurnaround] = useState(initialTurnaround);

  // Step 2: Delivery Address
  const [street, setStreet] = useState("");
  const [venueOrApt, setVenueOrApt] = useState("");
  const [city, setCity] = useState("");
  const [stateCode, setStateCode] = useState("TX");
  const [postcode, setPostcode] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");

  // Step 3: Contact + Email Verification
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [otpInput, setOtpInput] = useState("123456");

  // Step 4: Payment
  const [paymentMethod, setPaymentMethod] = useState<"bank_transfer" | "upi_qr">("bank_transfer");
  const [paymentRef, setPaymentRef] = useState("");
  const [receiptFile, setReceiptFile] = useState<{
    assetId: string;
    originalFilename: string;
    sizeBytes: number;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<any | null>(null);

  const totalAmount = useMemo(() => {
    const base = quantity >= 1000 ? 89.99 : quantity >= 500 ? 49.99 : quantity >= 250 ? 29.99 : 18.99;
    const rushFee = turnaround === "Rush" ? 25 : 0;
    return Number((base + rushFee).toFixed(2));
  }, [quantity, turnaround]);

  const handleCopy = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleStartEmailVerify = () => {
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address before verifying.");
      return;
    }
    setErrorMsg(null);
    setShowOtpBox(true);
  };

  const handleConfirmOtp = () => {
    if (otpInput.trim().length >= 4) {
      setEmailVerified(true);
      setShowOtpBox(false);
      setErrorMsg(null);
    }
  };

  const handleReceiptUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    const formData = new FormData();
    formData.append("files", file);
    try {
      const res = await uploadReceipt(formData).unwrap();
      if (res?.data?.[0]) {
        setReceiptFile(res.data[0]);
      }
    } catch (err: any) {
      setErrorMsg(err?.data?.message || "Failed to upload payment receipt.");
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!street.trim() || !city.trim() || !postcode.trim()) {
      setErrorMsg("Please complete your delivery street address, city, and postcode.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg("Please fill in your full name, phone number, and email address.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!emailVerified) {
      setErrorMsg("Please verify your email address before placing your order.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!paymentRef.trim()) {
      setErrorMsg("Please enter your Bank / UPI Transaction Reference ID.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    try {
      const res = await submitOrder({
        order_type: "order",
        customer_name: fullName,
        customer_email: email,
        customer_phone: phone,
        service_id: serviceId || undefined,
        service_name: serviceName,
        quantity,
        material_option: stock,
        printing_sides: "double_sided",
        colour_preference: "Full Colour CMYK",
        finishing_options: [size, turnaround],
        fulfilment_preference: "Standard Nationwide Delivery",
        additional_requirements: deliveryNotes || undefined,
        delivery_address: {
          street,
          venue_or_apt: venueOrApt,
          city,
          state: stateCode,
          postcode,
          notes: deliveryNotes,
        },
        payment_method: paymentMethod,
        payment_reference: paymentRef,
        payment_receipt_filename: receiptFile?.originalFilename || "receipt-attached",
        payment_amount: totalAmount,
        email_verified: true,
        attachment_ids: receiptFile ? [receiptFile.assetId] : [],
        privacy_acknowledged: true,
      }).unwrap();

      setOrderSuccess(res.data);
    } catch (err: any) {
      setErrorMsg(err?.data?.message || "Failed to place order. Please try again.");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Checkout & Payment | Idea Print USA"
        description="Complete your commercial print order with delivery details, email verification, and secure bank transfer or PayID / UPI payment."
        canonicalPath="/checkout"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Checkout & Payment" }]} />

        {orderSuccess ? (
          <div className="max-w-2xl mx-auto my-12 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-black uppercase tracking-wider mb-2">
              ORDER & PAYMENT PROOF RECEIVED
            </span>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Thank You, {orderSuccess.customer_name}!
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Your print order and payment reference (<strong>{orderSuccess.payment_reference}</strong>) have been logged for verification.
            </p>

            <div className="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 max-w-md mx-auto">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Order Reference Number
              </span>
              <div className="text-2xl font-black text-[#0284c7] tracking-wider flex items-center justify-center gap-3">
                {orderSuccess.reference_number}
                <button
                  type="button"
                  onClick={() => handleCopy("ref", orderSuccess.reference_number)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copiedKey === "ref" && (
                <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
                  Copied to clipboard!
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to={`/my-orders?query=${encodeURIComponent(orderSuccess.customer_email)}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold shadow"
              >
                Track in My Orders →
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Browse More Products
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
            <div className="lg:col-span-8 space-y-6">
              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs text-red-700">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* STEP 1: Confirmed Service & Specs */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">Confirmed Print Service &amp; Specs</h2>
                </div>

                {/* Selected Specs Badges + Artwork Image */}
                <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  {artworkUrl && (
                    <img
                      src={artworkUrl}
                      alt={artworkName || "Uploaded Artwork"}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0 mr-1"
                    />
                  )}
                  <span className="px-3 py-1 rounded-full bg-[#0284c7]/10 text-[#0284c7] text-[11px] font-bold">
                    {serviceName}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-[11px] font-bold">
                    {quantity} units
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-[11px] font-bold">
                    {size}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-800 text-[11px] font-bold">
                    {stock}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    {turnaround}
                  </span>
                  {artworkName && (
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                      ✓ {artworkName}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Print Product
                    </label>
                    <SearchableSelect
                      value={serviceName}
                      onChange={(val) => {
                        setServiceName(val);
                        const found = services.find((s) => s.name === val);
                        if (found) setServiceId(found.id);
                      }}
                      placeholder="Select print product..."
                      searchPlaceholder="Search print products..."
                      options={
                        services.length > 0
                          ? services.map((s) => ({ value: s.name, label: s.name }))
                          : [
                              { value: serviceName, label: serviceName },
                              { value: "16pt Matte Business Cards", label: "16pt Matte Business Cards" },
                              { value: "A5 Full Colour Flyers", label: "A5 Full Colour Flyers" },
                              { value: "Vinyl Outdoor Banners", label: "Vinyl Outdoor Banners" },
                              { value: "Custom Die-Cut Stickers", label: "Custom Die-Cut Stickers" },
                            ]
                      }
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Quantity
                    </label>
                    <SearchableSelect
                      value={String(quantity)}
                      onChange={(val) => setQuantity(Number(val))}
                      placeholder="Select quantity..."
                      searchPlaceholder="Search quantity..."
                      options={[
                        { value: "100", label: "100 units" },
                        { value: "250", label: "250 units" },
                        { value: "500", label: "500 units" },
                        { value: "1000", label: "1,000 units" },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Size & Format
                    </label>
                    <input
                      type="text"
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Paper Stock & Turnaround
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="w-3/5 px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                      />
                      <SearchableSelect
                        value={turnaround}
                        onChange={(val) => setTurnaround(val)}
                        placeholder="Turnaround..."
                        searchPlaceholder="Search..."
                        className="w-2/5"
                        options={[
                          { value: "Standard", label: "Standard" },
                          { value: "Rush", label: "Rush (+$25)" },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* STEP 2: Delivery Address */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                    2
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0284c7]" /> Delivery / Shipping Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Street Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="120 Design District Rd"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Company / Suite / Loading Dock (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Level 4, Studio B"
                      value={venueOrApt}
                      onChange={(e) => setVenueOrApt(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-[#0284c7] focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Houston"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-[#0284c7] focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                        State <span className="text-red-500">*</span>
                      </label>
                      <SearchableSelect
                        value={stateCode}
                        onChange={(val) => setStateCode(val)}
                        placeholder="Select state..."
                        searchPlaceholder="Search US state..."
                        options={[
                          "TX", "CA", "NY", "FL", "IL", "PA", "OH", "GA", "NC", "MI",
                          "NJ", "VA", "WA", "AZ", "MA", "TN", "IN", "MO", "MD", "CO",
                        ].map((st) => ({ value: st, label: st }))}
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                        Postcode <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="2000"
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Delivery / Print Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Leave at reception, or special finishing notes..."
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/50"
                    />
                  </div>
                </div>
              </div>

              {/* STEP 3: Contact Details + Inline Email Verification */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                      3
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">Contact & Email Verification</h2>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      emailVerified
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {emailVerified ? "✓ Verified" : "Unverified"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Sarah Mitchell"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-[#0284c7] focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Mobile / Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      required
                      placeholder="(713) 555-0192"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-[#0284c7] focus:ring-1 focus:ring-[#0284c7]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          placeholder="name@domain.com"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setEmailVerified(false);
                          }}
                          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleStartEmailVerify}
                        disabled={emailVerified}
                        className="px-4 py-2.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] disabled:bg-emerald-600 text-white font-bold text-xs transition-colors shrink-0"
                      >
                        {emailVerified ? "Verified ✓" : "Verify"}
                      </button>
                    </div>

                    {showOtpBox && !emailVerified && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center gap-3">
                        <span className="text-xs text-blue-900 font-medium">
                          Enter verification code (Demo code: <strong>123456</strong>):
                        </span>
                        <input
                          type="text"
                          value={otpInput}
                          onChange={(e) => setOtpInput(e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-blue-300 bg-white text-xs font-mono w-28 text-center"
                        />
                        <button
                          type="button"
                          onClick={handleConfirmOtp}
                          className="px-4 py-1.5 rounded-lg bg-[#0284c7] text-white text-xs font-bold hover:bg-[#0369a1]"
                        >
                          Confirm Code
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* STEP 4: Payment Selection & Proof */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <span className="w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center">
                    4
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">Payment Selection & Receipt</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank_transfer")}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      paymentMethod === "bank_transfer"
                        ? "border-[#0284c7] bg-blue-50/60 ring-1 ring-[#0284c7]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Corporate Bank Transfer</div>
                      <div className="text-[11px] text-slate-500">EFT / NEFT / RTGS / Instant Pay</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi_qr")}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      paymentMethod === "upi_qr"
                        ? "border-[#0284c7] bg-blue-50/60 ring-1 ring-[#0284c7]"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Direct UPI / PayID QR</div>
                      <div className="text-[11px] text-slate-500">Zero Processing Surcharge</div>
                    </div>
                  </button>
                </div>

                {paymentMethod === "bank_transfer" ? (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                    <div className="font-bold text-slate-900 mb-1">Bank Account Details</div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Bank Name:</span>
                      <span className="font-semibold text-slate-900">Chase Business Banking</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Account Holder:</span>
                      <span className="font-semibold text-slate-900">Idea Print USA LLC</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Routing (ABA):</span>
                      <button
                        type="button"
                        onClick={() => handleCopy("bsb", "021000021")}
                        className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0284c7] hover:underline"
                      >
                        021000021 <Copy className="w-3 h-3" />
                        {copiedKey === "bsb" && <span className="text-emerald-600 text-[10px]">Copied</span>}
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Account Number:</span>
                      <button
                        type="button"
                        onClick={() => handleCopy("acc", "10458821")}
                        className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0284c7] hover:underline"
                      >
                        1045 8821 <Copy className="w-3 h-3" />
                        {copiedKey === "acc" && <span className="text-emerald-600 text-[10px]">Copied</span>}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center gap-6 text-xs">
                    <div className="w-28 h-28 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                      <QrCode className="w-20 h-20 text-slate-900" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="font-bold text-slate-900">Scan QR or Pay via UPI / PayID</div>
                      <div className="text-slate-600">
                        Total Payable: <strong className="text-slate-900">${totalAmount.toFixed(2)}</strong>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500">Merchant ID:</span>
                        <button
                          type="button"
                          onClick={() => handleCopy("upi", "ideaprint@payid")}
                          className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0284c7] hover:underline"
                        >
                          ideaprint@payid <Copy className="w-3 h-3" />
                          {copiedKey === "upi" && <span className="text-emerald-600 text-[10px]">Copied</span>}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      {paymentMethod === "bank_transfer"
                        ? "Bank Transaction / UTR Reference *"
                        : "UPI / PayID Transaction Reference *"}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. UTR9081726354"
                      value={paymentRef}
                      onChange={(e) => setPaymentRef(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Payment Proof Screenshot / Receipt
                    </label>
                    <div className="relative border border-dashed border-slate-300 rounded-xl p-2.5 text-center bg-slate-50 hover:border-blue-500 transition-colors">
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.webp"
                        onChange={handleReceiptUpload}
                        disabled={isUploading}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284c7]">
                        <UploadCloud className="w-4 h-4" />
                        {isUploading ? "Uploading..." : "Upload Payment Receipt"}
                      </span>
                    </div>
                    {receiptFile && (
                      <div className="mt-2 flex items-center justify-between text-[11px] bg-slate-100 px-2.5 py-1.5 rounded-lg">
                        <span className="flex items-center gap-1 truncate">
                          <FileText className="w-3.5 h-3.5 text-[#0284c7]" />
                          {receiptFile.originalFilename} ({formatBytes(receiptFile.sizeBytes)})
                        </span>
                        <button type="button" onClick={() => setReceiptFile(null)} className="text-slate-400 hover:text-red-500">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Order Summary */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">Order Summary</h3>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    Direct Order
                  </span>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Printer className="w-3.5 h-3.5 text-[#0284c7]" /> {serviceName}
                  </div>
                  <div className="text-slate-500 text-[11px]">
                    {quantity} units · {stock} · {size}
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <div className="flex justify-between">
                    <span>Base Print Run ({quantity} units):</span>
                    <span className="font-semibold text-slate-900">
                      ${(totalAmount - (turnaround === "Rush" ? 25 : 0)).toFixed(2)}
                    </span>
                  </div>
                  {turnaround === "Rush" && (
                    <div className="flex justify-between">
                      <span>Rush Production Upgrade:</span>
                      <span className="font-semibold text-slate-900">$25.00</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Prepress Soft Proof:</span>
                    <span className="font-semibold text-emerald-600">Included ($0)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nationwide Shipping:</span>
                    <span className="font-semibold text-emerald-600">FREE</span>
                  </div>
                  <div className="border-t border-slate-200 pt-3 mt-2 flex justify-between text-base font-black text-slate-900">
                    <span>Total Payable:</span>
                    <span className="text-[#0284c7]">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || isUploading}
                  className="w-full py-4 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] disabled:opacity-60 text-white font-bold text-sm shadow-xl transition-all glow-blue flex items-center justify-center gap-2 cursor-pointer"
                >
                  {emailVerified ? (
                    <>
                      {/* <Sparkles className="w-4 h-4 text-amber-300" /> */}
                      {isSubmitting
                        ? "Confirming Order..."
                        : `Confirm & Place Order ($${totalAmount.toFixed(2)})`}
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-amber-300" />
                      Verify Email to Order (${totalAmount.toFixed(2)})
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Manual Payment Verification · Zero Card Fees
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
