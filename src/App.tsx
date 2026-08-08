/**
 * RX SAFARI PHARMACY - Main Application Entry
 * Online Pharmacy & Health Store
 * Your Health, Delivered with Care.
 * WhatsApp: +234 902 613 70239
 */

import React, { useState, useEffect } from "react";
import { Product, CartItem, ActiveView, ProductCategory } from "./types/pharmacy";
import { productService } from "./services/productService";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomeView } from "./views/HomeView";
import { ShopView } from "./views/ShopView";
import { AboutView } from "./views/AboutView";
import { ContactView } from "./views/ContactView";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { AdminModal } from "./components/AdminModal";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { PrivacyModal } from "./components/PrivacyModal";
import { TermsModal } from "./components/TermsModal";
import { PrescriptionInfoModal } from "./components/PrescriptionInfoModal";
import { CheckCircle, AlertCircle } from "lucide-react";

const CART_STORAGE_KEY = "rxsafari_pharmacy_cart_v1";

export default function App() {
  // Product Catalog State
  const [products, setProducts] = useState<Product[]>([]);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("Failed to load cart from localStorage", e);
    }
    return [];
  });

  // Navigation & Search State
  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrescriptionInfoOpen, setIsPrescriptionInfoOpen] = useState(false);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cartItems]);

  const loadProducts = () => {
    const loaded = productService.getProducts();
    setProducts(loaded);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart Operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added "${product.name}" (${quantity}) to cart!`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast("Item removed from cart.");
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast("Cart cleared.");
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setActiveView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-lato relative">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={handleSelectCategory}
        onOpenAdmin={() => setIsAdminOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Page Views */}
      <main className="flex-1">
        {activeView === "home" && (
          <HomeView
            products={products}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onQuickView={(p) => setSelectedProductDetail(p)}
            onSelectCategory={(cat) => handleSelectCategory(cat)}
            onGoToShop={() => {
              setActiveView("shop");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOpenPrescriptionInfo={() => setIsPrescriptionInfoOpen(true)}
          />
        )}

        {activeView === "shop" && (
          <ShopView
            products={products}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onQuickView={(p) => setSelectedProductDetail(p)}
            onOpenPrescriptionInfo={() => setIsPrescriptionInfoOpen(true)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {activeView === "about" && <AboutView />}

        {activeView === "contact" && <ContactView />}
      </main>

      {/* Footer */}
      <Footer
        setActiveView={setActiveView}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
        onOpenPrescriptionInfo={() => setIsPrescriptionInfoOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal
        product={selectedProductDetail}
        onClose={() => setSelectedProductDetail(null)}
        onAddToCart={handleAddToCart}
        onOpenPrescriptionInfo={() => setIsPrescriptionInfoOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onProductsUpdated={loadProducts}
      />

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      <PrescriptionInfoModal
        isOpen={isPrescriptionInfoOpen}
        onClose={() => setIsPrescriptionInfoOpen(false)}
      />

    </div>
  );
}
