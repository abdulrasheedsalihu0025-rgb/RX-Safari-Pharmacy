import React, { useState } from "react";
import { Product } from "../types/pharmacy";
import { STORE_CONFIG } from "../config/storeConfig";
import { formatCurrency, generateProductWhatsAppUrl } from "../services/whatsappService";
import { 
  X, 
  ShoppingBag, 
  MessageCircle, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Plus, 
  Minus, 
  ShieldAlert, 
  Pill, 
  Tag 
} from "lucide-react";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onOpenPrescriptionInfo: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenPrescriptionInfo,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const whatsappUrl = generateProductWhatsAppUrl(product, quantity);

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Product Image */}
          <div className="bg-slate-100 p-6 flex items-center justify-center relative min-h-[300px]">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-auto max-h-80 object-contain rounded-2xl shadow-xs"
            />
            {product.isPrescriptionRequired && (
              <div className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                <span>Prescription Required</span>
              </div>
            )}
          </div>

          {/* Right Column: Product Information & Actions */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              {/* Category & Brand */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60 flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {product.category}
                </span>
                {product.brand && (
                  <span className="text-xs font-bold text-slate-500">
                    By {product.brand}
                  </span>
                )}
              </div>

              {/* Product Title */}
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                {product.name}
              </h2>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-black text-emerald-700">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs text-slate-500">
                  Per Unit / Pack
                </span>
              </div>

              {/* Availability Badge */}
              <div className="mt-2 flex items-center gap-2">
                {product.availability === "In Stock" && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    In Stock &amp; Ready for Delivery
                  </span>
                )}
                {product.availability === "Low Stock" && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    Low Stock - Order Soon
                  </span>
                )}
                {product.availability === "Out of Stock" && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    Currently Out of Stock
                  </span>
                )}
              </div>

              {/* Prescription Warning Banner (STRICT PHARMACY COMPLIANCE) */}
              {product.isPrescriptionRequired && (
                <div className="mt-4 p-4 bg-amber-50 border-2 border-amber-300 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                    <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>Prescription Required</span>
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed font-medium">
                    Please contact <strong>{STORE_CONFIG.storeName}</strong> on WhatsApp for assistance and prescription submission before order dispatch.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenPrescriptionInfo}
                    className="text-xs font-bold text-amber-900 underline hover:text-amber-950 cursor-pointer block"
                  >
                    Learn how prescription verification works →
                  </button>
                </div>
              )}

              {/* Description */}
              <div className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>{product.fullDescription || product.description}</p>
                {product.dosage && (
                  <div className="pt-2 flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <Pill className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-slate-900 font-bold">Suggested Usage / Dosage:</strong>
                      <span>{product.dosage}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              {/* Quantity Counter */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Select Quantity:
                </span>
                <div className="flex items-center gap-3 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={handleDecrement}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-black text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="w-8 h-8 rounded-lg bg-white hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.availability === "Out of Stock"}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add {quantity} to Cart</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>ORDER ON WHATSAPP</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
