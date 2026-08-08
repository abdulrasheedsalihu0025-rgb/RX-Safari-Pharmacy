import React, { useState } from "react";
import { STORE_CONFIG } from "../config/storeConfig";
import { ActiveView } from "../types/pharmacy";
import { generateGeneralEnquiryUrl } from "../services/whatsappService";
import { 
  ShoppingBag, 
  Menu, 
  X, 
  MessageCircle, 
  Phone, 
  ShieldCheck, 
  Search, 
  Lock,
  Pill
} from "lucide-react";

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: string) => void;
  onOpenAdmin: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  cartCount,
  onOpenCart,
  onSelectCategory,
  onOpenAdmin,
  searchQuery,
  setSearchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveView("shop");
      setShowSearchInput(false);
    }
  };

  const directWhatsappUrl = generateGeneralEnquiryUrl();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      {/* Top Bar */}
      <div className="bg-emerald-900 text-slate-100 text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Verified Authentic Medications &amp; Fast Local Delivery
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={`tel:${STORE_CONFIG.phone}`}
              className="hover:text-white transition flex items-center gap-1 text-xs"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>{STORE_CONFIG.phone}</span>
            </a>
            <span className="text-emerald-700">|</span>
            <button
              onClick={onOpenAdmin}
              className="hover:text-white transition flex items-center gap-1 text-xs text-slate-300 hover:underline cursor-pointer"
              title="Admin Dashboard"
            >
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2.5 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 group-hover:bg-emerald-700 transition flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
            <Pill className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-700 transition leading-tight">
              RX SAFARI
            </span>
            <span className="block text-[10px] font-bold tracking-widest text-emerald-600 uppercase leading-none">
              PHARMACY
            </span>
          </div>
        </button>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search medicines, vitamins, supplements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-slate-800 text-sm pl-10 pr-4 py-2 rounded-full border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </form>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <button
            onClick={() => handleNavClick("home")}
            className={`hover:text-emerald-600 transition cursor-pointer py-1 border-b-2 ${
              activeView === "home" ? "border-emerald-600 text-emerald-700" : "border-transparent"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick("shop")}
            className={`hover:text-emerald-600 transition cursor-pointer py-1 border-b-2 ${
              activeView === "shop" ? "border-emerald-600 text-emerald-700" : "border-transparent"
            }`}
          >
            Shop
          </button>
          <button
            onClick={() => {
              handleNavClick("shop");
              onSelectCategory("All");
            }}
            className="hover:text-emerald-600 transition cursor-pointer py-1 border-b-2 border-transparent"
          >
            Categories
          </button>
          <button
            onClick={() => handleNavClick("about")}
            className={`hover:text-emerald-600 transition cursor-pointer py-1 border-b-2 ${
              activeView === "about" ? "border-emerald-600 text-emerald-700" : "border-transparent"
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => handleNavClick("contact")}
            className={`hover:text-emerald-600 transition cursor-pointer py-1 border-b-2 ${
              activeView === "contact" ? "border-emerald-600 text-emerald-700" : "border-transparent"
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Mobile search toggle */}
          <button
            onClick={() => setShowSearchInput(!showSearchInput)}
            className="md:hidden p-2 text-slate-600 hover:text-emerald-600 transition rounded-lg"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Cart Icon Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 rounded-full transition cursor-pointer"
            aria-label="View Shopping Cart"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse border-2 border-white shadow-xs">
                {cartCount}
              </span>
            )}
          </button>

          {/* Direct WhatsApp Order CTA Button */}
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-md shadow-emerald-600/20 transition transform active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>ORDER ON WHATSAPP</span>
          </a>

          {/* Hamburger Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-emerald-600 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay Input */}
      {showSearchInput && (
        <div className="md:hidden px-4 py-3 bg-slate-50 border-t border-slate-200">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-slate-800 text-sm pl-10 pr-8 py-2 rounded-lg border border-slate-300 focus:border-emerald-500 outline-none"
              autoFocus
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl px-4 py-5 space-y-3 transition">
          <nav className="flex flex-col space-y-2 text-base font-medium text-slate-800">
            <button
              onClick={() => handleNavClick("home")}
              className={`text-left py-2 px-3 rounded-lg ${
                activeView === "home" ? "bg-emerald-50 text-emerald-700 font-bold" : "hover:bg-slate-50"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick("shop")}
              className={`text-left py-2 px-3 rounded-lg ${
                activeView === "shop" ? "bg-emerald-50 text-emerald-700 font-bold" : "hover:bg-slate-50"
              }`}
            >
              Shop All Products
            </button>
            <button
              onClick={() => {
                handleNavClick("shop");
                onSelectCategory("All");
              }}
              className="text-left py-2 px-3 rounded-lg hover:bg-slate-50"
            >
              Browse Categories
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className={`text-left py-2 px-3 rounded-lg ${
                activeView === "about" ? "bg-emerald-50 text-emerald-700 font-bold" : "hover:bg-slate-50"
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className={`text-left py-2 px-3 rounded-lg ${
                activeView === "contact" ? "bg-emerald-50 text-emerald-700 font-bold" : "hover:bg-slate-50"
              }`}
            >
              Contact Us
            </button>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md text-sm transition"
            >
              <MessageCircle className="w-5 h-5" />
              <span>ORDER ON WHATSAPP (+234 902 613 70239)</span>
            </a>
            <button
              onClick={() => {
                onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 text-center text-xs text-slate-500 hover:text-slate-800 flex items-center justify-center gap-1 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
