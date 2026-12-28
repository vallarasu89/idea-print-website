import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Contact Us | Idea Print USA"
        description="Have a question regarding custom paper stocks, rush timelines, or special finishing? Reach out to our Austin and Houston print consultants today."
        canonicalPath="/contact"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />

        {/* Centered Editorial Header */}
        <div className="my-10 text-center max-w-2xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-[#0284c7]/10 text-[#0284c7] text-xs font-bold uppercase tracking-wider">
            CONTACT US
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
            We&apos;re Here to Help <span className="text-[#0284c7]">Your Brand Shine</span>
          </h1>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            Have a question regarding custom paper stocks, rush timelines, or special finishing? Reach out to our Austin and Houston print consultants today.
          </p>
        </div>

        {/* Unified Split-Card Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-16">
          {/* Left Dark Navy Info Panel */}
          <div className="lg:col-span-5 bg-[#0a0f1f] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#0284c7]/20 blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <div>
                <h2 className="text-xl font-black text-white">Get in Touch</h2>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Our print specialists are ready to help with quotes, paper samples, and artwork checks.
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0284c7]/20 border border-[#0284c7]/30 text-sky-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-300">Call Our Print Desk</div>
                    <div className="text-sm font-bold text-white mt-0.5">(713) 555-0192</div>
                    <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Mon–Fri, 8:30am – 5:30pm CST
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0284c7]/20 border border-[#0284c7]/30 text-sky-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-300">Email Prepress &amp; Quotes</div>
                    <div className="text-sm font-bold text-white mt-0.5">quotes@ideaprint.com</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Response under 1 business hour
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0284c7]/20 border border-[#0284c7]/30 text-sky-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-300">Houston &amp; Austin Hubs</div>
                    <div className="text-xs text-slate-200 mt-0.5">
                      Level 4, 120 Design District, Houston, TX 77001
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-10 pt-6 border-t border-slate-800 text-[11px] text-slate-400">
              Nationwide shipping across all 50 US states.
            </div>
          </div>

          {/* Right White Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-black text-slate-900">Message Received!</h2>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Thank you, {name}. Our Houston &amp; Austin print consultants will reply to {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[#0284c7] text-white text-xs font-bold hover:bg-[#0369a1] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900 mb-2">Send Us a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexandra Chen"
                      value={name}
                      onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z\s.'-]/g, ""))}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="(713) 555-0192"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your print project, paper stock, or timeline..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
