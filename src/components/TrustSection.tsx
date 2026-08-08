import React from "react";
import { ShieldCheck, MessageCircle, Headphones, Truck } from "lucide-react";

export const TrustSection: React.FC = () => {
  const trustCards = [
    {
      icon: ShieldCheck,
      title: "Quality Products",
      description: "Carefully selected healthcare and wellness products.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200"
    },
    {
      icon: MessageCircle,
      title: "Easy Ordering",
      description: "Order conveniently through WhatsApp.",
      color: "text-teal-600 bg-teal-50 border-teal-200"
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Get assistance before placing your order.",
      color: "text-sky-600 bg-sky-50 border-sky-200"
    },
    {
      icon: Truck,
      title: "Convenient Delivery",
      description: "Have your order delivered through available delivery options.",
      color: "text-indigo-600 bg-indigo-50 border-indigo-200"
    }
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustCards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-emerald-300 hover:bg-white hover:shadow-md transition duration-300 flex flex-col items-start"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${card.color} mb-4 shadow-xs`}>
                  <IconComponent className="w-6 h-6 stroke-[2.2]" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
