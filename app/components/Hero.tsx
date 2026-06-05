"use client";

import Image from "next/image";
import { CheckCircle2, Star, Calendar } from "lucide-react";

interface HeroProps {
  onOpenAssessment: () => void;
}

export default function Hero({ onOpenAssessment }: HeroProps) {
  return (
    <section className="relative overflow-hidden min-h-[100dvh] flex items-center bg-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          
          <span className="inline-block max-w-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-secondary px-3.5 py-1.5 rounded-full bg-blue-50 leading-relaxed text-center">
            Your Trusted Partner for Global Migration
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-primary tracking-tight leading-[1.1]">
            Turning Your <br />
            <span className="text-brand-secondary">Overseas Dreams</span> <br />
            Into Reality
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Navigating international visa pathways can be complex. Our certified Dubai consultants provide point assessments, strategic counsel, and documentation support to turn your residency and work dreams into a structured reality.
          </p>

          <div className="flex justify-center lg:justify-start pt-2">
            <button
              onClick={onOpenAssessment}
              className="px-8 py-3.5 rounded-full text-xs font-bold text-white bg-brand-primary hover:bg-brand-secondary transition-all shadow-md cursor-pointer"
            >
              Get Free Assessment
            </button>
          </div>

        </div>

        {/* Right Column (Mockup Image Frame & Custom Badges) */}
        <div className="lg:col-span-6 flex justify-center relative">
          
          {/* Main Photo Frame Wrapper */}
          <div className="relative w-[300px] h-[340px] sm:w-[350px] sm:h-[400px] hero-image-frame">
            <Image
              src="/candidate_portrait.png"
              alt="Smiling student/professional candidate"
              fill
              className="object-cover rounded-3xl"
              priority
              sizes="(max-w-768px) 300px, 350px"
            />

            {/* Overlay 1: Top Right "Visa Approved" widget */}
            <div className="absolute -right-2 sm:-right-6 top-10 bg-white border border-slate-100 shadow-lg p-3 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none">Visa Status</span>
                <span className="text-xs font-bold text-slate-800">Approved 🇨🇦</span>
              </div>
            </div>

            {/* Overlay 2: Center Left "Intake Info" widget */}
            <div className="absolute -left-2 sm:-left-10 bottom-28 bg-white border border-slate-100 shadow-lg p-3 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-left-4 duration-300">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-brand-secondary">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none">Consulting</span>
                <span className="text-xs font-bold text-slate-850">Direct Vetting</span>
              </div>
            </div>

            {/* Overlay 3: Bottom Right "Success Rate" widget */}
            <div className="absolute -right-2 sm:-right-6 bottom-10 bg-white border border-slate-100 shadow-lg p-3 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-brand-accent">
                <Star className="w-4 h-4 fill-brand-accent" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none">Success</span>
                <span className="text-xs font-bold text-slate-800">99% Approved</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
