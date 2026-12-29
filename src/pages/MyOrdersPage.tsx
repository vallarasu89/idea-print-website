import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Package,
  Printer,
  CreditCard,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { useLazyLookupMyOrdersQuery } from "@/store/api/public-api";
import { formatDate } from "@/utils";

export default function MyOrdersPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("query") || "";

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [hasSearched, setHasSearched] = useState(false);

  const [triggerLookup, { data: orders = [], isFetching }] = useLazyLookupMyOrdersQuery();

  useEffect(() => {
    if (initialQuery) {
      triggerLookup(initialQuery);
      setHasSearched(true);
    }
  }, [initialQuery, triggerLookup]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryInput.trim()) return;
    triggerLookup(queryInput.trim());
    setHasSearched(true);
  };

  const handleTryDemo = () => {
    const demoEmail = "sarah@studiomitchell.com";
    setQueryInput(demoEmail);
    triggerLookup(demoEmail);
    setHasSearched(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="My Orders & Quotes | Idea Print USA"
        description="Look up your commercial print orders and quote requests passwordlessly using your email address, mobile number, or reference ID."
        canonicalPath="/my-orders"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "My Orders & Quotes" }]} />

        <div className="my-10 text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-[#0284c7]/10 text-[#0284c7] text-xs font-bold uppercase tracking-wider">
            VERIFIED CUSTOMER ACCESS
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            Track Your Orders &amp; <span className="text-[#0284c7]">Print Quotes</span>
          </h1>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            No password needed. Enter your booking email address, mobile number, or reference ID (e.g. <code className="text-[#0284c7] font-bold">IP-2026-6FHZB</code>) to view live prepress status and payment details.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-lg mb-10">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter email address (e.g. name@domain.com) or mobile number"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400"
              />
            </div>
            <button
              type="submit"
              disabled={isFetching}
              className="px-7 py-3.5 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-sm shadow-md transition-all shrink-0 cursor-pointer"
            >
              {isFetching ? "Searching..." : "Find Orders"}
            </button>
          </form>

          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Passwordless Lookup
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0284c7]" /> Live Real-Time Status
              </span>
            </div>
            <button
              type="button"
              onClick={handleTryDemo}
              className="text-[#0284c7] hover:underline font-bold cursor-pointer"
            >
              Try Demo: sarah@studiomitchell.com
            </button>
          </div>
        </div>

        {hasSearched && (
          <div className="space-y-4 mb-16">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Found {orders.length} Matching Record{orders.length === 1 ? "" : "s"}
              </h2>
              <Link
                to="/checkout"
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                New Direct Order <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-3">
                <Package className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-900">No orders or quotes found</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  We couldn&apos;t find any records matching &ldquo;{queryInput}&rdquo;. Double-check your email or mobile number, or start a new print order.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <Link
                    to="/checkout"
                    className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
                  >
                    Order & Pay Now
                  </Link>
                  <Link
                    to="/request-a-quote"
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            ) : (
              orders.map((item: any) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-black text-blue-600 text-base">
                          {item.reference_number}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                          {item.status?.replace("_", " ")}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                          {item.order_type === "order" ? "Direct Order" : "Quote Request"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Submitted on {formatDate(item.created_at)} · {item.customer_name} ({item.customer_email})
                      </p>
                    </div>

                    {item.payment_amount && (
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          Amount Paid
                        </span>
                        <span className="text-lg font-black text-slate-900">
                          ${Number(item.payment_amount).toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                        <Printer className="w-3 h-3" /> Print Service
                      </span>
                      <p className="font-bold text-slate-900 mt-1">{item.service_name_snapshot}</p>
                      <p className="text-slate-500 mt-0.5">
                        Qty: {item.quantity || "Custom"} · {item.material_option || "Standard Stock"}
                      </p>
                    </div>

                    {item.payment_reference ? (
                      <div className="p-3 bg-slate-50 rounded-xl">
                        <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                          <CreditCard className="w-3 h-3" /> Payment Verification
                        </span>
                        <p className="font-bold text-slate-900 mt-1 capitalize">
                          {item.payment_method?.replace("_", " ")}
                        </p>
                        <p className="text-slate-500 font-mono mt-0.5">
                          Ref: {item.payment_reference}
                        </p>
                      </div>
                    ) : (
                      <div className="p-3 bg-amber-50 rounded-xl border border-amber-100">
                        <span className="text-[10px] font-bold text-amber-700 uppercase flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Quote Status
                        </span>
                        <p className="font-semibold text-amber-900 mt-1">
                          Awaiting Estimator Soft Proof
                        </p>
                      </div>
                    )}

                    <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-2 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {item.email_verified ? "Email Verified ✓" : "Prepress Queue Active"}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
