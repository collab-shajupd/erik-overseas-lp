"use client";

import Image from "next/image";
import { Briefcase, GraduationCap, Award, Compass, ArrowRight } from "lucide-react";

interface ServicesProps {
  onOpenAssessment: () => void;
}

export default function Services({ onOpenAssessment }: ServicesProps) {
  const cards = [
    {
      title: "Work Visa Assistance",
      subtitle: "Employer Relocation & Permits",
      icon: <Briefcase className="w-6 h-6 text-white" />,
      colorClass: "bg-brand-primary text-white",
      iconBg: "bg-slate-800/40",
      arrowColor: "bg-slate-800/50 hover:bg-slate-800 text-sky-400",
    },
    {
      title: "Student Visa Guidance",
      subtitle: "Academic Streams & Permits",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      colorClass: "bg-brand-secondary text-white",
      iconBg: "bg-white/20",
      arrowColor: "bg-white/20 hover:bg-white/30 text-white",
    },
    {
      title: "Permanent Residency (PR)",
      subtitle: "Express Entry & PNPs",
      icon: <Award className="w-6 h-6 text-white" />,
      colorClass: "bg-blue-600 text-white",
      iconBg: "bg-white/20",
      arrowColor: "bg-white/20 hover:bg-white/30 text-white",
    },
    {
      title: "Immigration & Visit Visas",
      subtitle: "Relocation & Visitor Entries",
      icon: <Compass className="w-6 h-6 text-white" />,
      colorClass: "bg-brand-primary text-white",
      iconBg: "bg-slate-800/40",
      arrowColor: "bg-slate-800/50 hover:bg-slate-800 text-sky-400",
    },
  ];

  const documentationTags = [
    "Document Vetting",
    "ECA Evaluations",
    "Forms Auditing",
    "Application Support",
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl font-extrabold text-brand-primary tracking-tight">
            We've thought about everything <br />
            <span className="text-brand-secondary font-bold">you need to migrate!</span>
          </h2>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 flex flex-col justify-between h-[220px] shadow-sm relative overflow-hidden ${card.colorClass}`}
            >
              {/* Top Row: Icon on top right */}
              <div className="flex justify-end">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${card.iconBg}`}>
                  {card.icon}
                </div>
              </div>

              {/* Bottom Row: Text on bottom left, Arrow on bottom right */}
              <div className="flex items-end justify-between w-full">
                <div className="space-y-1 text-left">
                  <h3 className="text-xl font-bold leading-tight tracking-tight">
                    {card.title}
                  </h3>
                  <span className="text-xs opacity-75 font-medium block">
                    {card.subtitle}
                  </span>
                </div>

                <button
                  onClick={onOpenAssessment}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${card.arrowColor}`}
                  aria-label={`Explore ${card.title}`}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Card (Full Width) */}
        <div className="rounded-3xl bg-brand-dark-blue text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md relative overflow-hidden min-h-[260px]">
          
          {/* Left Side Info */}
          <div className="space-y-6 max-w-md text-left z-10 flex flex-col justify-between h-full">
            <p className="text-lg sm:text-xl font-bold leading-relaxed">
              Our <span className="font-extrabold text-brand-secondary">certified legal consultants</span> are available to manage all your documentation needs
            </p>

            {/* Tags Group */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {documentationTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full border border-slate-700/60 bg-brand-primary/45 text-[10px] font-bold text-slate-350"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Side 3D Graphic & Arrow Action */}
          <div className="flex flex-col items-end justify-between h-full min-h-[140px] z-10">
            {/* 3D Suitcase plane render */}
            <div className="relative w-40 h-40 flex items-center justify-center flex-shrink-0">
              <Image
                src="/travel_luggage.png"
                alt="3D travel suitcase, airplane, and passport"
                fill
                className="object-contain"
                sizes="160px"
              />
            </div>

            {/* Bottom Right Arrow Button */}
            <button
              onClick={onOpenAssessment}
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-750 text-brand-secondary flex items-center justify-center shadow-lg transition-colors cursor-pointer self-end"
              aria-label="Request document evaluation"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
