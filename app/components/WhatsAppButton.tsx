"use client";

import { MessageSquareText } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "971566136030";
  const message = encodeURIComponent("Hello Erick Overseas Migration, I would like to enquire about your visa and immigration services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#22c55e] text-white shadow-xl hover:bg-[#1ebd5b] transition-all hover:scale-110 group cursor-pointer"
      aria-label="Contact us on WhatsApp"
    >
      {/* WhatsApp Icon */}
      <MessageSquareText className="w-6 h-6" />

      {/* Tooltip */}
      <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-200 origin-right whitespace-nowrap bg-slate-900 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-md">
        WhatsApp Live Chat
      </span>
    </a>
  );
}
