import React from "react";
import { Product, ProductCategory } from "../types/pharmacy";
import { HeroSection } from "../components/HeroSection";
import { TrustSection } from "../components/TrustSection";
import { CategorySection } from "../components/CategorySection";
import { HowItWorks } from "../components/HowItWorks";
import { ProductCard } from "../components/ProductCard";
import { STORE_CONFIG } from "../config/storeConfig";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { 
  Sparkles, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  HeartHandshake, 
  Award, 
  Clock 
} from "lucide-react";

interface HomeViewProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onGoToShop: () => void;
  onOpenPrescriptionInfo: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  onAddToCart,
  onQuickView,
  onSelectCategory,
  onGoToShop,
  onOpenPrescriptionInfo,
}) => {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
  const whatsappUrl = generateGeneralEnquiryUrl();

  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <HeroSection onShopClick={onGoToShop} />

      {/* 2. Trust Section */}
      <TrustSection />

      {/* 3. Shop Categories Section */}
      <CategorySection onSelectCategory={onSelectCategory} />

      {/* 4. Featured Products Showcase */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Handpicked Essentials
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2 tracking-tight">
                Featured Healthcare Products
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Top quality medications, supplements, and wellness kits ready for immediate dispatch.
              </p>
            </div>

            <button
              onClick={onGoToShop}
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-4 py-2.5 rounded-xl transition cursor-pointer shrink-0"
            >
              <span>View All Products ({products.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onOpenPrescriptionInfo={onOpenPrescriptionInfo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. How It Works Section */}
      <HowItWorks />

      {/* 6. Why Choose RX SAFARI PHARMACY Banner */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1 rounded-full text-emerald-300 text-xs font-bold uppercase">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Licensed Healthcare Excellence</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black leading-tight">
                  Need Help or Have a Special Medication Request?
                </h3>

                <p className="text-sm text-slate-200 max-w-xl leading-relaxed">
                  Our qualified pharmacists at <strong>{STORE_CONFIG.storeName}</strong> are available to answer your medication questions, verify doctor prescriptions, and arrange express delivery across Abuja &amp; Nigeria.
                </p>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-sm px-6 py-3 rounded-xl shadow-lg transition"
                  >
                    <MessageCircle className="w-5 h-5 fill-slate-950/20" />
                    <span>Talk to Pharmacist on WhatsApp</span>
                  </a>

                  <button
                    onClick={onOpenPrescriptionInfo}
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-3 rounded-xl border border-white/20 transition cursor-pointer"
                  >
                    <ShieldCheck className="w-5 h-5 text-emerald-300" />
                    <span>Prescription Guide</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 space-y-3">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-400" />
                  Pharmacy Working Hours
                </h4>
                <p className="text-xs text-slate-200">
                  {STORE_CONFIG.openingHours}
                </p>
                <div className="pt-2 border-t border-white/10 text-xs text-emerald-300 font-mono font-bold">
                  Hotline: {STORE_CONFIG.phone}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
