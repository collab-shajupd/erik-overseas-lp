"use client";

import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";

interface DestinationsProps {
  onOpenAssessment: () => void;
}

export default function Destinations({ onOpenAssessment }: DestinationsProps) {
  const countries = [
    {
      name: "Canada",
      program: "Express Entry / PR",
      color: "from-red-50 to-red-100/50 text-red-700 border-red-200/60",
      flagUrl: "https://flagcdn.com/w160/ca.png",
    },
    {
      name: "Australia",
      program: "GSM Subclass 189/190",
      color: "from-cyan-50 to-cyan-100/50 text-cyan-700 border-cyan-200/60",
      flagUrl: "https://flagcdn.com/w160/au.png",
    },
    {
      name: "Ireland",
      program: "Critical Skills Work",
      color: "from-emerald-50 to-emerald-100/50 text-emerald-700 border-emerald-200/60",
      flagUrl: "https://flagcdn.com/w160/ie.png",
    },
    {
      name: "United Kingdom",
      program: "Skilled Worker Visa",
      color: "from-blue-50 to-blue-100/50 text-blue-700 border-blue-200/60",
      flagUrl: "https://flagcdn.com/w160/gb.png",
    },
    {
      name: "New Zealand",
      program: "Green List Work",
      color: "from-sky-50 to-sky-100/50 text-sky-700 border-sky-200/60",
      flagUrl: "https://flagcdn.com/w160/nz.png",
    },
    {
      name: "Germany",
      program: "Opportunity Card",
      color: "from-amber-50 to-amber-100/50 text-amber-700 border-amber-200/60",
      flagUrl: "https://flagcdn.com/w160/de.png",
    },
    {
      name: "Croatia",
      program: "Digital Nomad & Work",
      color: "from-rose-50 to-rose-100/50 text-rose-700 border-rose-200/60",
      flagUrl: "https://flagcdn.com/w160/hr.png",
    },
    {
      name: "Poland",
      program: "National D-type Work",
      color: "from-pink-50 to-pink-100/50 text-pink-700 border-pink-200/60",
      flagUrl: "https://flagcdn.com/w160/pl.png",
    },
    {
      name: "Other European Countries",
      program: "Schengen & EU Work",
      color: "from-indigo-50 to-indigo-100/50 text-indigo-700 border-indigo-200/60",
      flagUrl: "https://flagcdn.com/w160/eu.png",
    },
  ];

  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-slate-50/70 py-24 text-center w-full"
    >
      {/* Background radial glowing orbs (subtle in light mode) */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-100/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-emerald-100/30 blur-3xl pointer-events-none" />

      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* Heading section */}
      <div className="relative z-10 max-w-2xl mx-auto space-y-4 mb-20 px-6">
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-brand-secondary px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 shadow-sm">
          <Globe className="w-3.5 h-3.5 text-brand-secondary animate-pulse-soft" />
          <span>Tailored Immigration Solutions</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-wide">
          Every applicant's requirement is different, which is why we support multiple pathways
        </p>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-primary leading-tight">
          Countries Served
        </h2>
      </div>

      {/* Centered Glass Board */}
      <div className="relative z-10 bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-[0_15px_50px_rgba(15,23,42,0.06)] max-w-5xl mx-auto border border-slate-100 mx-4 sm:mx-auto">
        
        {/* Overlapping Badge */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-secondary to-blue-600 text-white text-[10px] font-bold px-6 py-2.5 rounded-full shadow-[0_4px_15px_rgba(59,130,246,0.15)] border border-blue-400/20 z-20 uppercase tracking-widest whitespace-nowrap">
          Most Demanded Destinations
        </div>

        {/* Countries Grid (3 columns on desktop for 9 items) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((c, idx) => (
            <div
              key={idx}
              onClick={onOpenAssessment}
              className="group relative bg-slate-50/50 border border-slate-100/80 rounded-3xl p-6 transition-all duration-300 hover:bg-white hover:border-blue-500/20 hover:-translate-y-1.5 hover:shadow-[0_15px_30px_rgba(59,130,246,0.06)] cursor-pointer flex flex-col items-center justify-between text-center min-h-[220px]"
            >
              {/* Top-Right Arrow Action */}
              <div className="absolute top-4 right-4 text-slate-400 group-hover:text-brand-secondary transition-colors">
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>

              {/* Circular Flag Container */}
              <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-200 group-hover:border-blue-500/40 transition-all duration-300 shadow-sm relative flex items-center justify-center bg-white">
                <Image
                  src={c.flagUrl}
                  alt={`${c.name} flag`}
                  fill
                  className="object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
                  sizes="64px"
                />
                {/* Glossy overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none" />
              </div>

              {/* Country Name */}
              <div className="mt-4 space-y-1.5">
                <h3 className="text-base font-extrabold text-slate-800 group-hover:text-brand-primary transition-colors">
                  {c.name}
                </h3>
                
                {/* Program Pill Badge */}
                <span className={`inline-block text-[11px] font-extrabold px-3 py-1 rounded-full bg-gradient-to-r ${c.color} border shadow-sm uppercase tracking-wider`}>
                  {c.program}
                </span>
              </div>

              {/* Subtle Call-to-action text */}
              <span className="text-xs text-brand-secondary font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-3">
                Explore Pathways
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Dots (Static/Decorative but styled beautifully) */}
        <div className="flex justify-center gap-1.5 mt-10">
          <span className="w-6 h-1.5 rounded-full bg-blue-500" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
        </div>

      </div>
    </section>
  );
}


