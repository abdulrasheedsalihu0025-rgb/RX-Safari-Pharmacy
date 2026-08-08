import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { 
  MessageCircle, 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  Clock, 
  CheckCircle2, 
  Pill 
} from "lucide-react";

interface HeroSectionProps {
  onShopClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopClick }) => {
  const whatsappUrl = generateGeneralEnquiryUrl();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-slate-900 text-white py-12 md:py-20 lg:py-24">
      {/* Background Decorative Lighting Circles */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide uppercase backdrop-blur-sm">
              <Pill className="w-3.5 h-3.5 text-emerald-400" />
              <span>Registered Community Pharmacy</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              {STORE_CONFIG.tagline}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl">
              Shop quality medicines, healthcare products, wellness essentials and personal-care products from{" "}
              <strong className="text-emerald-300 font-bold">{STORE_CONFIG.storeName}</strong>. Order conveniently through WhatsApp.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onShopClick}
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base px-7 py-3.5 rounded-xl shadow-lg shadow-emerald-500/25 transition transform active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>SHOP NOW</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-emerald-800 font-bold text-base px-7 py-3.5 rounded-xl shadow-md transition transform active:scale-95"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600 fill-emerald-600/20" />
                <span>ORDER ON WHATSAPP</span>
              </a>
            </div>

            {/* Quick Hero Feature Checklist */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-emerald-700/50 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Genuine Meds</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Same-Day Local Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Instant WhatsApp Orders</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-emerald-700/40 bg-slate-800 group">
              <img
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1000&q=80"
                alt="RX SAFARI PHARMACY Pharmacist and Healthcare Products"
                className="w-full h-80 sm:h-[420px] object-cover object-center group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              {/* Floating Overlay Badge on Hero Image */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-700/80 text-white shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Licensed &amp; Verified</h4>
                  <p className="text-xs text-slate-300">Direct Pharmacist Consultation via WhatsApp</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
