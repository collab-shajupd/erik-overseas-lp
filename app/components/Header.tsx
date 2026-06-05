"use client";

import { useState, useEffect } from "react";
import { Globe, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenAssessment: () => void;
}

export default function Header({ onOpenAssessment }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Destinations", href: "#destinations" },
    { name: "Process Flow", href: "#process" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "FAQs", href: "#faqs" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 backdrop-blur-md border-b border-slate-100 shadow-sm py-4"
          : "bg-transparent border-b border-transparent py-5 shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-md">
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
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-semibold text-slate-600 hover:text-brand-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenAssessment}
            className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-brand-primary hover:bg-brand-secondary transition-colors cursor-pointer"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl py-6 px-6 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-base font-semibold text-slate-700 hover:text-brand-primary py-2 border-b border-slate-100 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onOpenAssessment();
              }}
              className="w-full mt-4 py-3 rounded-xl text-center text-sm font-bold text-white bg-brand-primary hover:bg-brand-secondary transition-colors"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
