import { Star, Quote } from "lucide-react";
import { useGetPublicContentQuery } from "@/store/api/public-api";

export function TestimonialsSection() {
  const { data } = useGetPublicContentQuery();
  const testimonials = data?.testimonials || [];

  const defaultTestimonials = [
    {
      id: "1",
      customer_name: "Sarah Mitchell",
      company_name: "Founder, Studio Mitchell Design",
      testimonial_text:
        "The quality absolutely blew us away. The matte finish on our business cards is so premium — every client we hand them to comments on how professional they feel. Reordered 4 times and counting.",
      rating: 5,
      avatarColor: "bg-[#0284c7]",
      initials: "SM",
    },
    {
      id: "2",
      customer_name: "James Kowalski",
      company_name: "Freelance Graphic Designer",
      testimonial_text:
        "Ordered 500 business cards on a Tuesday morning and had them on my desk by Thursday. Colours were an exact match to my Illustrator file. The free proof check saved me from a bleed error too. Incredible service.",
      rating: 5,
      avatarColor: "bg-pink-600",
      initials: "JK",
    },
    {
      id: "3",
      customer_name: "Rachel Pham",
      company_name: "Owner, Pham Restaurant Group",
      testimonial_text:
        "We print all our restaurant menus, loyalty cards, and event flyers with Idea Print. The consistency across jobs is remarkable. Our brand colours are always spot on and the turnaround is faster than anyone else we've tried.",
      rating: 5,
      avatarColor: "bg-amber-600",
      initials: "RP",
    },
  ];

  const items = testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <section className="py-20 bg-[#090d1a] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">
            <span className="w-4 h-0.5 bg-cyan-400 rounded"></span>
            CUSTOMER STORIES
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Trusted by <span className="text-cyan-400">50,000+</span> Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item: any, idx: number) => {
            const colors = ["bg-[#0284c7]", "bg-pink-600", "bg-amber-600"];
            const color = colors[idx % colors.length];
            const initials =
              item.initials ||
              item.customer_name
                .split(" ")
                .map((n: string) => n[0])
                .join("")
                .slice(0, 2);

            return (
              <div
                key={item.id || idx}
                className="bg-slate-900/60 rounded-2xl p-7 border border-slate-800/80 hover:border-slate-700 shadow-xl flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-cyan-400/80" />
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed italic mb-6">
                    &ldquo;{item.testimonial_text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80">
                  <div
                    className={`w-10 h-10 rounded-full ${color} text-white font-bold text-xs flex items-center justify-center shrink-0 shadow`}
                  >
                    {initials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      {item.customer_name}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {item.company_name}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
