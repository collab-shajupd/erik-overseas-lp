"use client";

import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import Process from "./components/Process";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";
import WhatsAppButton from "./components/WhatsAppButton";
import Footer from "./components/Footer";
import AssessmentModal from "./components/AssessmentModal";

export default function Home() {
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);

  const openAssessment = () => setIsAssessmentOpen(true);
  const closeAssessment = () => setIsAssessmentOpen(false);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-slate-900">
      <Header onOpenAssessment={openAssessment} />
      
      <main className="flex-1">
        <Hero onOpenAssessment={openAssessment} />
        <Services onOpenAssessment={openAssessment} />
        <Destinations onOpenAssessment={openAssessment} />
        <Process />
        <WhyChooseUs />
        <FAQ />
        <ContactForm />
      </main>

      <Footer onOpenAssessment={openAssessment} />

      {/* Floating Action Widgets */}
      <WhatsAppButton />

      {/* Profile Assessment Wizard */}
      <AssessmentModal isOpen={isAssessmentOpen} onClose={closeAssessment} />
    </div>
  );
}
