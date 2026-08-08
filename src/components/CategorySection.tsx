import React from "react";
import { ProductCategory } from "../types/pharmacy";
import { 
  Pill, 
  Sparkles, 
  Activity, 
  Thermometer, 
  Sparkle, 
  Baby, 
  Crosshair, 
  Stethoscope, 
  HeartPulse, 
  Smile 
} from "lucide-react";

interface CategorySectionProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ onSelectCategory }) => {
  const categories: { name: ProductCategory; icon: React.ElementType; description: string }[] = [
    {
      name: "Medicines",
      icon: Pill,
      description: "Prescription & OTC pharmaceutical remedies"
    },
    {
      name: "Vitamins & Supplements",
      icon: Sparkles,
      description: "Daily immunity, multivitamins & minerals"
    },
    {
      name: "Pain Relief",
      icon: Activity,
      description: "Analgesics, ointments & topical balms"
    },
    {
      name: "Cold & Flu",
      icon: Thermometer,
      description: "Cough syrups, lozenges & decongestants"
    },
    {
      name: "Personal Care",
      icon: Sparkle,
      description: "Soaps, disinfectants & hygiene essentials"
    },
    {
      name: "Baby Care",
      icon: Baby,
      description: "Diapers, healing creams & tear-free washes"
    },
    {
      name: "First Aid",
      icon: Crosshair,
      description: "Sterile kits, bandages & emergency supplies"
    },
    {
      name: "Medical Supplies",
      icon: Stethoscope,
      description: "Blood pressure monitors, meters & thermometers"
    },
    {
      name: "Health & Wellness",
      icon: HeartPulse,
      description: "Sanitizers, protective masks & care essentials"
    },
    {
      name: "Beauty & Skincare",
      icon: Smile,
      description: "Dermatological lotions, sunscreens & creams"
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-600 bg-emerald-100/80 px-3 py-1 rounded-full">
            Browse Our Pharmacy
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2 tracking-tight">
            Shop Healthcare Categories
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Explore our wide range of authentic pharmaceutical products, daily supplements, and personal care supplies.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {categories.map((cat, idx) => {
            const IconComp = cat.icon;
            return (
              <button
                key={idx}
                onClick={() => onSelectCategory(cat.name)}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl hover:-translate-y-1 transition duration-300 group text-left flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-emerald-600 text-emerald-600 group-hover:text-white flex items-center justify-center transition duration-300 mb-4 shadow-xs">
                    <IconComp className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition leading-snug">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 pt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-600 group-hover:translate-x-1 transition">
                  <span>Browse Products</span>
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
