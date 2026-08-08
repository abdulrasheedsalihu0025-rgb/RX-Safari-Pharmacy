import React from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { X, ShieldAlert, MessageCircle, FileCheck, CheckCircle2 } from "lucide-react";

interface PrescriptionInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrescriptionInfoModal: React.FC<PrescriptionInfoModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const whatsappUrl = generateGeneralEnquiryUrl(
    `Hello ${STORE_CONFIG.storeName}, I have a prescription to verify for my order.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white rounded-3xl max-w-xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-amber-900 text-white p-6 flex items-center justify-between border-b border-amber-800">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-7 h-7 text-amber-400" />
            <div>
              <h2 className="text-lg font-black">Prescription Verification Policy</h2>
              <p className="text-xs text-amber-300">RX SAFARI PHARMACY Safety &amp; Compliance</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-amber-200 hover:text-white rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900">
            <strong className="block text-sm font-extrabold mb-1">Prescription Required Notice:</strong>
            For your safety and in compliance with healthcare regulations, prescription-required medicines marked with a red tag cannot be dispensed without valid verification.
          </div>

          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-600" />
            3-Step Verification Process:
          </h3>

          <ol className="space-y-3 pl-2 text-xs">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0">1</span>
              <div>
                <strong className="text-slate-900">Place Order via WhatsApp:</strong> Select your items and submit your order to our official WhatsApp number: <strong>+{STORE_CONFIG.whatsappNumber}</strong>.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0">2</span>
              <div>
                <strong className="text-slate-900">Snap &amp; Send Photo of Prescription:</strong> Snap a clear photo of your doctor's or medical practitioner's prescription note and send it in the WhatsApp chat.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center shrink-0">3</span>
              <div>
                <strong className="text-slate-900">Pharmacist Review &amp; Dispatch:</strong> Our licensed pharmacist will inspect the prescription, confirm dosage, and authorize immediate courier dispatch.
              </div>
            </li>
          </ol>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 text-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Pharmacist on WhatsApp</span>
            </a>
            <button
              onClick={onClose}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl cursor-pointer"
            >
              Got it, thanks
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
