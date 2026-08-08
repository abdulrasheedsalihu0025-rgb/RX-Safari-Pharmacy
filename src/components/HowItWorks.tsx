import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { Search, ShoppingBag, ClipboardList, MessageCircle } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const whatsappUrl = generateGeneralEnquiryUrl();

  const steps = [
    {
      number: "1",
      title: "Browse",
      description: "Find the healthcare products you need.",
      icon: Search,
    },
    {
      number: "2",
      title: "Add to Cart",
      description: "Select your products and quantities.",
      icon: ShoppingBag,
    },
    {
      number: "3",
      title: "Checkout",
      description: "Enter your delivery information.",
      icon: ClipboardList,
    },
    {
      number: "4",
      title: "WhatsApp",
      description: "Send your order directly to RX SAFARI PHARMACY.",
      icon: MessageCircle,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 border border-emerald-800/80 px-3 py-1 rounded-full">
            Simple 4-Step Process
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white mt-3 tracking-tight">
            How WhatsApp Ordering Works
          </h2>
          <p className="text-sm text-slate-300 mt-2">
            No complicated sign-ups or payment forms required. Order easily and securely via WhatsApp.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-slate-800/80 border border-slate-700/70 p-6 rounded-2xl shadow-xl hover:border-emerald-500/60 transition group"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-6 bg-emerald-600 text-white font-black text-sm w-8 h-8 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-md">
                  {step.number}
                </div>

                <div className="w-12 h-12 rounded-xl bg-slate-700/60 group-hover:bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 mt-2 transition">
                  <IconComp className="w-6 h-6 stroke-[2]" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlighted WhatsApp Contact Bar */}
        <div className="mt-12 p-6 bg-emerald-900/60 border border-emerald-700/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 shadow-lg">
              <MessageCircle className="w-6 h-6 fill-slate-950/20" />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-white">Direct Pharmacy Order Line</h4>
              <p className="text-sm font-mono text-emerald-300 font-bold">
                WhatsApp: {STORE_CONFIG.phone}
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-6 py-3 rounded-xl transition shadow-md"
          >
            START ORDER ON WHATSAPP
          </a>
        </div>

      </div>
    </section>
  );
};
