import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { contactEnquirySchema, ContactEnquiryInput } from "@/validators";
import { useSubmitContactEnquiryMutation } from "@/store/api/public-api";

export default function ContactPage() {
  const [submitContact, { isLoading }] = useSubmitContactEnquiryMutation();
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactEnquiryInput) => {
    setErrorMsg(null);
    try {
      await submitContact(data).unwrap();
      setIsSuccess(true);
      reset();
    } catch (err: any) {
      setErrorMsg(err?.data?.message || "Failed to submit enquiry. Please try again.");
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Contact Us | Idea Print Australia"
        description="Contact Idea Print's Sydney & Melbourne print consultants for custom paper stocks, rush timelines, or special finishing enquiries."
        canonicalPath="/contact"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />

        <div className="my-8 rounded-3xl bg-[#0b101d] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-2xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              GET IN TOUCH
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-3">
              We&apos;re Here to Help Your Brand Shine
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Have a question regarding custom paper stocks, rush timelines, or special finishing? Reach out to our Melbourne and Sydney print consultants today.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Send Us a Message</h2>
            <p className="text-xs text-slate-500 mb-6">
              Fill out this form and our customer care team will respond within 2 business hours.
            </p>

            {isSuccess && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-xs text-emerald-800 mb-6">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Thank you! Your message was received. Our team will contact you shortly.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs text-red-700 mb-6">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Alexandra Chen"
                    {...register("name")}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                  />
                  {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="alex@studio.com"
                    {...register("email")}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                  />
                  {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    placeholder="+61 400 000 000"
                    {...register("phone")}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Enquiry about custom foil finishes"
                    {...register("subject")}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                  />
                  {errors.subject && <p className="text-[10px] text-red-500 mt-1">{errors.subject.message}</p>}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirements, timeline, or questions..."
                  {...register("message")}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
                />
                {errors.message && <p className="text-[10px] text-red-500 mt-1">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] disabled:opacity-60 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {isLoading ? "Sending Enquiry..." : "Send Message"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Direct Contact Details</h3>

              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0284c7] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 text-xs">Telephone</strong>
                    <span>1300 000 892 (Toll Free Australia-Wide)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 text-xs">Email Enquiries</strong>
                    <span>quotes@ideaprint.com.au</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 text-xs">Trading Hours</strong>
                    <span>Monday – Friday: 8:30 AM – 5:30 PM AEST</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-slate-900 text-xs">Sydney Production Facility</strong>
                    <span>Level 4, 120 Design District, Sydney NSW 2000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
