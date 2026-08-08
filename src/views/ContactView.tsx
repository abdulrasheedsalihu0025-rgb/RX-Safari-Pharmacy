import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Pill 
} from "lucide-react";

export const ContactView: React.FC = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const directWhatsappUrl = generateGeneralEnquiryUrl();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim()) return;

    // Send enquiry message directly via WhatsApp as well!
    const textMessage = `Hello ${STORE_CONFIG.storeName},

Contact Form Enquiry:
Name: ${formState.name}
Email: ${formState.email}
Phone: ${formState.phone}
Subject: ${formState.subject}

Message:
${formState.message}`;

    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(textMessage)}`;
    window.open(url, "_blank");

    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-slate-800 px-3 py-1 rounded-full">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white">
              Contact {STORE_CONFIG.storeName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Have questions about a medication, prescription verification, or delivery timeline? Our friendly pharmacy team is ready to assist you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Highlight Box */}
            <div className="p-6 bg-gradient-to-br from-emerald-800 to-teal-900 text-white rounded-3xl shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-500/30">
                <MessageCircle className="w-6 h-6 fill-emerald-300/20" />
              </div>
              <h3 className="text-xl font-black text-white">Instant WhatsApp Support</h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Send your order, prescription photo, or enquiry directly to our official WhatsApp line for instant response.
              </p>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs py-3 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950/20" />
                <span>CHAT WITH US ON WHATSAPP</span>
              </a>
            </div>

            {/* Information Cards */}
            <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4 text-xs text-slate-700">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                Pharmacy Contact Details
              </h3>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Phone &amp; WhatsApp:</strong>
                    <a href={`tel:${STORE_CONFIG.phone}`} className="text-emerald-700 font-mono font-bold hover:underline">
                      {STORE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Email Address:</strong>
                    <span>{STORE_CONFIG.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Pharmacy Location:</strong>
                    <span>{STORE_CONFIG.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold">Opening Hours:</strong>
                    <span>{STORE_CONFIG.openingHours}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="text-lg font-black text-slate-900 mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Fill out the form below. Submitting will also send a copy directly to our WhatsApp support team!
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-900">Message Sent!</h4>
                <p className="text-xs text-emerald-800">
                  Thank you for reaching out to {STORE_CONFIG.storeName}. We have redirected your message to WhatsApp for quick response.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maryam Bello"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl p-3 outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 090261370239"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl p-3 outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. maryam@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl p-3 outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Medication Availability"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl p-3 outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can RX SAFARI PHARMACY help you today?"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl p-3 outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via WhatsApp</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
