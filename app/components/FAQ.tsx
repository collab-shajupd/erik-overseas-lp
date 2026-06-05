"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqList = [
    {
      question: "How long does the visa process take?",
      answer: "Visa processing timelines vary based on the country and subclass. Federal Express Entry programs for Canada usually take 6 to 8 months, skilled worker paths in the UK take 3 to 8 weeks, and Australia skilled independent visas average 8 to 14 months. Our consultants will map out your exact timeline during profile evaluation.",
    },
    {
      question: "What documents are required?",
      answer: "Standard packages include educational credentials, academic evaluations (ECA), proof of work experience (reference letters and contracts), certified translation files (if not in English), police clearance certificates (PCC), language testing reports, and financial proofs. We double-vet each file before submission to avoid rejections.",
    },
    {
      question: "Is IELTS mandatory?",
      answer: "English proficiency tests (such as IELTS General or PTE Academic) are required for points-based pathways in Canada, Australia, UK, and New Zealand. Some European student routes and work permits may bypass IELTS if you have a medium of instruction certificate or alternative qualification. We check this during profiling.",
    },
    {
      question: "What are the eligibility criteria?",
      answer: "Immigration systems score criteria based on your age, highest education degree, total years of continuous skilled experience, and language test results (CLB level). Having a job offer, provincial nomination, or local relative increases points. Submit our free assessment form to calculate your exact score.",
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-secondary px-3.5 py-1.5 rounded-full bg-blue-50">
            FAQ Center
          </span>
          <h2 className="text-3xl font-extrabold text-brand-primary tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqList.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-sm md:text-base text-slate-850 focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className={`w-4.5 h-4.5 transition-colors ${isOpen ? "text-brand-secondary" : "text-slate-400"}`} />
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-250 ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <div className="p-5 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/20">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
