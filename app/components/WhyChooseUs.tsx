"use client";

import { Award, Eye, Navigation, MessageSquare, ShieldCheck } from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: <Award className="w-5 h-5 text-blue-600" />,
      title: "Experienced Immigration Consultants",
      description: "Our certified advisors have navigated complex global visa paths for over a decade, ensuring legal compliance.",
    },
    {
      icon: <Eye className="w-5 h-5 text-emerald-600" />,
      title: "Transparent Process",
      description: "No hidden charges or false expectations. We conduct honest profile scoring before handling any visa files.",
    },
    {
      icon: <Navigation className="w-5 h-5 text-indigo-600" />,
      title: "Personalized Guidance",
      description: "We review your exact background credentials to design customized points optimization strategies.",
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-amber-600" />,
      title: "Fast Response & Support",
      description: "Our direct consulting lines are active daily, providing weekly file tracking and swift case callbacks.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-rose-600" />,
      title: "High Client Satisfaction",
      description: "A solid success track record driven by our double-vetting quality checks on application documents.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-secondary px-3.5 py-1.5 rounded-full bg-blue-50">
            Why Partner With Us
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight">
            Setting the Standard in Global Migration
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md mx-auto">
            We focus on legal integrity, transparency, and tailored strategies to secure your visa pathways.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:border-brand-secondary transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
                  {benefit.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-slate-800 leading-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
