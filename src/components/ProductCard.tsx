import React from "react";
import { Product } from "../types/pharmacy";
import { formatCurrency, generateProductWhatsAppUrl } from "../services/whatsappService";
import { 
  ShoppingBag, 
  MessageCircle, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Eye 
} from "lucide-react";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenPrescriptionInfo: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
  onOpenPrescriptionInfo,
}) => {
  const directWhatsappUrl = generateProductWhatsAppUrl(product, 1);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-500/60 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Top Image Container */}
      <div className="relative w-full aspect-4/3 bg-slate-100 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
          loading="lazy"
        />

        {/* Prescription Required Badge */}
        {product.isPrescriptionRequired && (
          <div className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
            <FileText className="w-3 h-3" />
            <span>Prescription Required</span>
          </div>
        )}

        {/* Availability Badge */}
        <div className="absolute top-3 right-3">
          {product.availability === "In Stock" && (
            <span className="bg-emerald-600/95 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1 backdrop-blur-xs">
              <CheckCircle className="w-3 h-3" />
              <span>In Stock</span>
            </span>
          )}
          {product.availability === "Low Stock" && (
            <span className="bg-amber-500/95 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1 backdrop-blur-xs">
              <AlertCircle className="w-3 h-3" />
              <span>Low Stock</span>
            </span>
          )}
          {product.availability === "Out of Stock" && (
            <span className="bg-slate-700/95 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs backdrop-blur-xs">
              Out of Stock
            </span>
          )}
        </div>

        {/* Hover Quick View Overlay Button */}
        <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white/95 text-slate-900 hover:bg-emerald-600 hover:text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg transition flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-4 h-4" />
            <span>Quick Details</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category Pill */}
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
              {product.category}
            </span>
            {product.brand && (
              <span className="text-[10px] font-semibold text-slate-400">
                {product.brand}
              </span>
            )}
          </div>

          {/* Product Name */}
          <h3
            onClick={() => onQuickView(product)}
            className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-700 transition cursor-pointer line-clamp-2 leading-snug mb-2"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
            {product.description}
          </p>

          {/* Prescription Guidance Banner inside Card */}
          {product.isPrescriptionRequired && (
            <div 
              onClick={onOpenPrescriptionInfo}
              className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-800 cursor-pointer hover:bg-amber-100 transition flex items-center justify-between"
            >
              <span>Rx Verification required</span>
              <span className="font-bold underline text-[10px]">Info →</span>
            </div>
          )}
        </div>

        {/* Bottom Price & Action Buttons */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          {/* Price */}
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-400">Price:</span>
            <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              {formatCurrency(product.price)}
            </span>
          </div>

          {/* Buttons: Add to Cart & WhatsApp */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onAddToCart(product)}
              disabled={product.availability === "Out of Stock"}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl shadow-xs transition flex items-center justify-center gap-1.5 text-center"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
              <span>Order via WA</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
