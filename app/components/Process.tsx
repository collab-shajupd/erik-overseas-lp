"use client";

import { ClipboardList, Award, FolderOpen, Send, Loader2, Plane } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: <ClipboardList className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />,
      title: "Free Assessment",
      description: "Initial profile assessment mapping age, qualifications, and work background to global visa guidelines.",
      bgClass: "bg-blue-50/60",
      borderClass: "border-blue-200/80 hover:border-blue-500/80",
      textClass: "text-blue-600",
      shadowClass: "hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]",
    },
    {
      icon: <Award className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />,
      title: "Eligibility Check",
      description: "Detailed legal eligibility audit calculating CRS points and determining matching immigration categories.",
      bgClass: "bg-emerald-50/60",
      borderClass: "border-emerald-200/80 hover:border-emerald-500/80",
      textClass: "text-emerald-600",
      shadowClass: "hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
    },
    {
      icon: <FolderOpen className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />,
      title: "Documentation Collection",
      description: "Gathering and compiling Academic Assessments, translation coordination, and reference letter checking.",
      bgClass: "bg-indigo-50/60",
      borderClass: "border-indigo-200/80 hover:border-indigo-500/80",
      textClass: "text-indigo-600",
      shadowClass: "hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
    },
    {
      icon: <Send className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />,
      title: "Application Submission",
      description: "Secure submission of compiled visa forms and backing credentials to relevant immigration directories.",
      bgClass: "bg-purple-50/60",
      borderClass: "border-purple-200/80 hover:border-purple-500/80",
      textClass: "text-purple-600",
      shadowClass: "hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    },
    {
      icon: <Loader2 className="w-6 h-6 animate-spin" />,
      title: "Visa Processing",
      description: "Tracking immigration portal updates and representing queries before visa departments.",
      bgClass: "bg-amber-50/60",
      borderClass: "border-amber-200/80 hover:border-amber-500/80",
      textClass: "text-amber-600",
      shadowClass: "hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]",
    },
    {
      icon: <Plane className="w-6 h-6 transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />,
      title: "Approval & Travel Assistance",
      description: "On-visa approval coordination, pre-departure briefings, and landing support guidance.",
      bgClass: "bg-sky-50/60",
      borderClass: "border-sky-200/80 hover:border-sky-500/80",
      textClass: "text-sky-600",
      shadowClass: "hover:shadow-[0_0_20px_rgba(14,165,233,0.15)]",
    },
  ];

  return (
    <section id="process" className="py-24 bg-slate-50/40 relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-secondary px-3.5 py-1.5 rounded-full bg-blue-50/80 border border-blue-100 shadow-sm animate-pulse-soft">
            Roadmap
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight">
            Our Service Process Flow
          </h2>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-lg mx-auto">
            We follow a structured 6-step sequence to handle your migration files with absolute precision and transparent checkups.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          
          {/* ========================================================================= */}
          {/* DESKTOP TIMELINE (Visible on md and up) */}
          {/* ========================================================================= */}
          <div className="hidden md:block relative">
            {/* Horizontal Flow Line */}
            <svg className="absolute top-8 left-[8.33%] right-[8.33%] w-[83.33%] h-0.5 z-0 overflow-visible" fill="none">
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                className="stroke-slate-200"
                strokeWidth="2"
                strokeDasharray="8,6"
              />
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                className="stroke-brand-secondary/80 animate-timeline-flow"
                strokeWidth="2"
                strokeDasharray="8,6"
              />
            </svg>
            
            <div className="grid grid-cols-6 gap-6 relative z-10">
              {steps.map((step, idx) => (
                <div key={idx} className="group flex flex-col items-center h-full">
                  
                  {/* Step Circle Bubble */}
                  <div className={`w-16 h-16 rounded-full bg-white border-2 flex items-center justify-center shadow-md relative transition-all duration-300 ${step.borderClass} ${step.shadowClass} ${step.textClass} z-10 mb-6 group-hover:scale-105`}>
                    <div className={`w-[84%] h-[84%] rounded-full ${step.bgClass} flex items-center justify-center`}>
                      {step.icon}
                    </div>
                    {/* Step number badge */}
                    <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="bg-white/70 backdrop-blur-sm border border-slate-100 rounded-2xl p-5 text-center space-y-2 transition-all duration-300 group-hover:bg-white group-hover:shadow-md group-hover:-translate-y-1 w-full flex-1 min-h-[210px] flex flex-col justify-start">
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      Step 0{idx + 1}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-800 leading-snug group-hover:text-brand-primary transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {step.description}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* MOBILE TIMELINE (Visible on screens below md) */}
          {/* ========================================================================= */}
          <div className="md:hidden flex flex-col space-y-2 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="group flex gap-5 relative">
                
                {/* Left Column: Circle & Connecting Line */}
                <div className="flex flex-col items-center flex-shrink-0 relative">
                  <div className={`w-14 h-14 rounded-full bg-white border-2 flex items-center justify-center shadow-md relative transition-all duration-300 ${step.borderClass} ${step.shadowClass} ${step.textClass} z-10`}>
                    <div className={`w-[84%] h-[84%] rounded-full ${step.bgClass} flex items-center justify-center`}>
                      {step.icon}
                    </div>
                    {/* Step number badge */}
                    <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
                  </div>
                  
                  {/* Vertical Line Segment */}
                  {idx < steps.length - 1 && (
                    <div className="w-0.5 flex-1 relative my-2 min-h-[60px]">
                      <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                        <line
                          x1="1"
                          y1="0"
                          x2="1"
                          y2="100%"
                          className="stroke-slate-200"
                          strokeWidth="2"
                          strokeDasharray="6,4"
                        />
                        <line
                          x1="1"
                          y1="0"
                          x2="1"
                          y2="100%"
                          className="stroke-brand-secondary/80 animate-timeline-flow"
                          strokeWidth="2"
                          strokeDasharray="6,4"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Right Column: Card Content */}
                <div className="flex-1 bg-white/70 backdrop-blur-sm border border-slate-100 rounded-2xl p-5 mb-4 text-left space-y-1.5 transition-all duration-300 group-hover:bg-white group-hover:shadow-md">
                  <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Step 0{idx + 1}
                  </span>
                  <h4 className="text-base font-extrabold text-slate-800 leading-tight group-hover:text-brand-primary transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

