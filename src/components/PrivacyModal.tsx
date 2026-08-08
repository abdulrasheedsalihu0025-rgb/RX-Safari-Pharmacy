import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { X, ShieldCheck, Lock } from "lucide-react";

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h2 className="text-lg font-black">{STORE_CONFIG.storeName} Privacy Policy</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs text-slate-600 leading-relaxed max-h-[70vh] overflow-y-auto">
          <p>
            At <strong>{STORE_CONFIG.storeName}</strong>, we take your personal health information and privacy extremely seriously.
          </p>

          <h3 className="text-sm font-bold text-slate-900">1. Data Collection</h3>
          <p>
            When you place an order via WhatsApp, we process minimal necessary order information, including your full name, phone number, and delivery address. We do not require account registration or store sensitive credit card information on this website.
          </p>

          <h3 className="text-sm font-bold text-slate-900">2. Prescription Confidentiality</h3>
          <p>
            Prescriptions shared with our registered pharmacists over WhatsApp are kept strictly confidential and accessed solely by authorized pharmacy personnel for verification and fulfillment.
          </p>

          <h3 className="text-sm font-bold text-slate-900">3. Third-Party Sharing</h3>
          <p>
            We do not sell, rent, or distribute customer details to third-party advertisers. Information is used strictly for dispatching your healthcare products.
          </p>

          <p className="pt-2 text-slate-500 font-semibold">
            Last Updated: 2026 • {STORE_CONFIG.storeName} Compliance Team
          </p>
        </div>
      </div>
    </div>
  );
};
