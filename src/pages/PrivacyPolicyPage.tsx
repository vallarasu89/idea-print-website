import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Privacy Policy | Idea Print Australia"
        description="Privacy policy for Idea Print Australia covering customer contact data, private artwork file storage, and data retention."
        canonicalPath="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

        <div className="my-8 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-xs text-slate-600 leading-relaxed">
          <div className="border-b border-slate-100 pb-4">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-slate-400 text-[11px] mt-1">
              Last updated: October 2026 · Idea Print Australia (ABN 12 345 678 901)
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you submit a quote request, contact enquiry, or upload artwork files to Idea Print, we collect necessary contact information (name, email address, phone number, company name) and print specifications required to prepare and communicate your personalized printing quotation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">2. Artwork and File Security</h2>
            <p>
              Uploaded artwork and graphic files are stored on isolated, private storage servers outside public web roots. Files are used strictly for prepress inspection, proofing, and production of your quotation request. We do not distribute, sell, or publicly index your intellectual property.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">3. Data Retention and Deletion</h2>
            <p>
              Quote records and temporary artwork attachments are retained for a standard commercial period of 90 days to facilitate reorders and historical reference, after which unconfirmed request attachments may be purged according to server storage policies. You may request permanent deletion of your data at any time by contacting quotes@ideaprint.com.au.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-bold text-slate-900">4. Contacting Customer Care</h2>
            <p>
              For privacy enquiries or to exercise data access rights, please contact our Privacy Officer at quotes@ideaprint.com.au or write to Idea Print Australia, Level 4, 120 Design District, Sydney NSW 2000.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
