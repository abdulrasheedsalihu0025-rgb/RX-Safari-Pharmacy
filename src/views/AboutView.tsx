import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { 
  Pill, 
  ShieldCheck, 
  Truck, 
  MessageCircle, 
  HeartHandshake, 
  Award, 
  Clock, 
  MapPin, 
  Building 
} from "lucide-react";

export const AboutView: React.FC = () => {
  const whatsappUrl = generateGeneralEnquiryUrl();

  return (
    <div className="py-12 bg-slate-50 min-h-screen space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-emerald-900 to-slate-900 text-white p-8 sm:p-14 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-full">
              About Our Pharmacy
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              Welcome to {STORE_CONFIG.storeName}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              "{STORE_CONFIG.tagline}"
            </p>
          </div>
        </div>

        {/* Mission & Purpose */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xs">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              Our Commitment
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Accessible Healthcare &amp; Quality Medications
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <strong>{STORE_CONFIG.storeName}</strong> provides healthcare, wellness, personal-care, baby-care, and related products while making ordering convenient, fast, and accessible through WhatsApp messaging.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We bridge the gap between traditional community pharmacy care and modern digital convenience. Whether you need daily nutritional supplements, baby hygiene supplies, first-aid kits, or verified prescription medications, our team ensures gentle handling, authentic product sourcing, and rapid dispatch.
            </p>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md transition"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Contact Our Pharmacy Team</span>
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border-4 border-slate-100 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
              alt="Pharmacy Storefront & Consultation"
              className="w-full h-80 object-cover object-center"
            />
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Authentic Sourcing</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              All pharmaceuticals and healthcare goods are sourced exclusively from licensed distributors and certified pharmaceutical manufacturers.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Swift Delivery</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Express local courier delivery in Abuja and structured nationwide shipping ensures your health supplies reach your door without delay.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Patient-First Care</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Direct access to our pharmacy support staff via WhatsApp so you can ask product questions and receive guidance before purchasing.
            </p>
          </div>
        </div>

        {/* Store Location Details */}
        <div className="p-8 bg-slate-900 text-white rounded-3xl space-y-4">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <Building className="w-6 h-6 text-emerald-400" />
            Pharmacy Location &amp; Contact Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs text-slate-300 pt-2">
            <div>
              <strong className="block text-white text-sm mb-1">Physical Address:</strong>
              <span>{STORE_CONFIG.address}</span>
            </div>
            <div>
              <strong className="block text-white text-sm mb-1">WhatsApp &amp; Call Line:</strong>
              <span className="font-mono text-emerald-400 font-bold">{STORE_CONFIG.phone}</span>
            </div>
            <div>
              <strong className="block text-white text-sm mb-1">Operating Hours:</strong>
              <span>{STORE_CONFIG.openingHours}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
