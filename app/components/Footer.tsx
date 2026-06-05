"use client";

import { Globe, ArrowUp } from "lucide-react";

interface FooterProps {
  onOpenAssessment: () => void;
}

export default function Footer({ onOpenAssessment }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark-blue text-slate-400 py-16 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Left column - Large White Card */}
        <div className="md:col-span-5">
          <div className="bg-white rounded-3xl p-8 text-slate-800 space-y-6 shadow-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-lg leading-tight block tracking-tight text-brand-primary">
                  Erick Overseas
                </span>
                <span className="text-xs text-brand-secondary font-bold tracking-wider uppercase block">
                  Migration
                </span>
              </div>
            </div>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
              We guide students and skilled workers through transparent global visa applications. Certified compliance and points audit pathways ensure your overseas profile is legally complete.
            </p>
            <div className="text-xs font-bold text-brand-secondary uppercase tracking-widest pt-2">
              Dubai • UAE
            </div>
          </div>
        </div>

        {/* Center column - Navigation */}
        <div className="md:col-span-3 space-y-4 pt-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#services" className="hover:text-white transition-colors">Visa Services</a>
            </li>
            <li>
              <a href="#destinations" className="hover:text-white transition-colors">Destinations Served</a>
            </li>
            <li>
              <a href="#process" className="hover:text-white transition-colors">Service Process Flow</a>
            </li>
            <li>
              <a href="#why-choose-us" className="hover:text-white transition-colors">Why Choose Us</a>
            </li>
            <li>
              <a href="#faqs" className="hover:text-white transition-colors">FAQs</a>
            </li>
          </ul>
        </div>

        {/* Right column - Dual Action buttons */}
        <div className="md:col-span-4 space-y-4 pt-4 text-center md:text-left">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Dubai Office</h4>
          <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
            Erick Overseas Migration<br />
            API World Tower, 15th Floor, Office No. 1509<br />
            Sheikh Zayed Road, Dubai, UAE<br />
            Phone: +971 56 613 6030
          </p>
          <div className="space-y-3 pt-2">
            <a
              href="#eligibility"
              className="block w-full py-3.5 rounded-full text-center text-sm font-bold text-white bg-brand-primary hover:bg-brand-secondary transition-all"
            >
              Book Consultation
            </a>
            <button
              onClick={onOpenAssessment}
              className="block w-full py-3.5 rounded-full text-center text-sm font-bold text-brand-primary bg-white hover:bg-slate-100 transition-all cursor-pointer"
            >
              Free Assessment
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar copyrights and disclaimers */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-500 max-w-2xl text-center sm:text-left">
          <span>
            Disclaimer: Erick Overseas Migration is a private legal consultancy. We are not associated with any federal sovereign agency or embassy. Final visa grants are determined by target state immigration bodies.
          </span>
          <span className="block mt-2">
            © {new Date().getFullYear()} Erick Overseas Migration. All rights reserved.
          </span>
        </div>

        <button
          onClick={scrollToTop}
          className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-all shadow-md focus:outline-none cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
