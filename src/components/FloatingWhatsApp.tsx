import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = generateGeneralEnquiryUrl();

  return (
    <div className="fixed bottom-5 right-5 z-40 group flex items-center gap-2">
      {/* Tooltip Label */}
      <span className="hidden sm:inline-block bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg border border-slate-700 opacity-90 group-hover:opacity-100 transition">
        Chat with {STORE_CONFIG.storeName}
      </span>

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with RX SAFARI PHARMACY on WhatsApp"
        className="relative bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:p-4 rounded-full shadow-2xl transition transform hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-white"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full animate-ping" />
        <MessageCircle className="w-7 h-7 fill-white/20" />
      </a>
    </div>
  );
};
