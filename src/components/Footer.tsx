import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { ActiveView } from "../types/pharmacy";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { 
  Pill, 
  Phone, 
  MessageCircle, 
  MapPin, 
  Mail, 
  Clock, 
  Lock, 
  ShieldAlert 
} from "lucide-react";

interface FooterProps {
  setActiveView: (view: ActiveView) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenPrescriptionInfo: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveView,
  onOpenPrivacy,
  onOpenTerms,
  onOpenPrescriptionInfo,
  onOpenAdmin,
}) => {
  const directWhatsappUrl = generateGeneralEnquiryUrl();

  const handleNav = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
                <Pill className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="block text-xl font-black text-white tracking-tight">
                  RX SAFARI
                </span>
                <span className="block text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
                  PHARMACY
                </span>
              </div>
            </div>

            <p className="text-emerald-400 font-semibold text-sm italic">
              "{STORE_CONFIG.tagline}"
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              Your trusted licensed community online pharmacy delivering quality medicines, vitamins, wellness supplies, and daily personal care products straight to your door across Nigeria.
            </p>

            <div className="pt-2">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase border-l-2 border-emerald-500 pl-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button
                  onClick={() => handleNav("home")}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("shop")}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Shop Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("about")}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav("contact")}
                  className="hover:text-emerald-400 transition cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPrescriptionInfo}
                  className="hover:text-emerald-400 transition cursor-pointer flex items-center gap-1.5 text-emerald-400"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Prescription Guidelines</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase border-l-2 border-emerald-500 pl-2">
              Pharmacy Support
            </h3>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">WhatsApp Order Line</span>
                  <a href={directWhatsappUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-emerald-400">
                    +{STORE_CONFIG.whatsappNumber}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">Customer Care Hotline</span>
                  <a href={`tel:${STORE_CONFIG.phone}`} className="font-bold text-white hover:text-emerald-400">
                    {STORE_CONFIG.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">Address</span>
                  <span>{STORE_CONFIG.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold">Opening Hours</span>
                  <span>{STORE_CONFIG.openingHours}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Policy */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase border-l-2 border-emerald-500 pl-2">
              Customer Protection
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button onClick={onOpenPrivacy} className="hover:text-emerald-400 transition cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={onOpenTerms} className="hover:text-emerald-400 transition cursor-pointer">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button onClick={onOpenPrescriptionInfo} className="hover:text-emerald-400 transition cursor-pointer">
                  Prescription Verification Policy
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenAdmin}
                  className="text-slate-400 hover:text-white transition cursor-pointer flex items-center gap-1.5 text-xs"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Product Management</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Pharmacy Medical Disclaimer */}
        <div className="my-8 p-4 bg-slate-800/80 rounded-xl border border-slate-700/60 text-xs text-slate-300 leading-relaxed flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Medical Disclaimer:</strong> “{STORE_CONFIG.storeName} provides healthcare and wellness products for convenience. Product information is for general informational purposes and is not a substitute for professional medical advice. Prescription medicines are subject to applicable prescription and verification requirements.”
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400 pt-4 border-t border-slate-800/80">
          <p>© 2026 {STORE_CONFIG.storeName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenPrivacy} className="hover:text-slate-200">
              Privacy
            </button>
            <span>•</span>
            <button onClick={onOpenTerms} className="hover:text-slate-200">
              Terms
            </button>
            <span>•</span>
            <a href={directWhatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 font-semibold">
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
