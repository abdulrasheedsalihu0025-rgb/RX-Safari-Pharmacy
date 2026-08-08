import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { X, FileText } from "lucide-react";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-emerald-400" />
            <h2 className="text-lg font-black">{STORE_CONFIG.storeName} Terms &amp; Conditions</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-xs text-slate-600 leading-relaxed max-h-[70vh] overflow-y-auto">
          <p>
            By placing orders on <strong>{STORE_CONFIG.storeName}</strong>, you agree to the following terms and guidelines:
          </p>

          <h3 className="text-sm font-bold text-slate-900">1. Medical Disclaimer</h3>
          <p>
            Information provided on this site is for general informational purposes only and does not constitute medical advice or diagnosis. Always consult a qualified physician or pharmacist for medical conditions.
          </p>

          <h3 className="text-sm font-bold text-slate-900">2. Prescription Medications</h3>
          <p>
            Prescription-required products cannot be dispatched without prior verification of a valid prescription issued by a licensed medical professional.
          </p>

          <h3 className="text-sm font-bold text-slate-900">3. Delivery &amp; Confirmation</h3>
          <p>
            Orders sent through WhatsApp will be confirmed by our team regarding product availability, batch dates, and final local courier delivery fees prior to payment and dispatch.
          </p>

          <p className="pt-2 text-slate-500 font-semibold">
            © 2026 • {STORE_CONFIG.storeName}
          </p>
        </div>
      </div>
    </div>
  );
};
