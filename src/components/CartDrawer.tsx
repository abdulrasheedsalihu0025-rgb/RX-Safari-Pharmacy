import React, { useState } from "react";
import { CartItem, CustomerDetails } from "../types/pharmacy";
import { STORE_CONFIG } from "../config/storeConfig";
import { formatCurrency, generateOrderWhatsAppUrl } from "../services/whatsappService";
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  MessageCircle, 
  MapPin, 
  User, 
  Phone, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from "lucide-react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<"cart" | "checkout">("cart");

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: "",
    phoneNumber: "",
    deliveryAddress: "",
    city: "Abuja",
    state: "FCT",
    additionalNotes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const validateForm = (): boolean => {
    const errs: Record<string, string> = {};
    if (!customer.fullName.trim()) errs.fullName = "Full name is required";
    if (!customer.phoneNumber.trim()) errs.phoneNumber = "Phone number is required";
    if (!customer.deliveryAddress.trim()) errs.deliveryAddress = "Delivery address is required";
    if (!customer.city.trim()) errs.city = "City is required";
    if (!customer.state.trim()) errs.state = "State is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleOrderViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const whatsappUrl = generateOrderWhatsAppUrl(cartItems, customer, subtotalPrice);
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200">
          
          {/* Drawer Header */}
          <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white leading-tight">
                  {step === "cart" ? "Your Prescription Cart" : "Checkout Information"}
                </h2>
                <p className="text-[11px] text-emerald-400 font-medium">
                  {totalItemsCount} {totalItemsCount === 1 ? "Item" : "Items"} • {STORE_CONFIG.storeName}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content / Steps */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Your cart is empty</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Browse our pharmacy categories and add quality healthcare products or prescription medications to your cart.
                </p>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start Shopping</span>
                </button>
              </div>
            ) : (
              <>
                {/* STEP 1: CART ITEMS LIST */}
                {step === "cart" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Selected Products ({cartItems.length})
                      </span>
                      <button
                        onClick={onClearCart}
                        className="text-xs text-rose-600 hover:text-rose-800 font-semibold cursor-pointer hover:underline flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Clear Cart</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div
                          key={item.product.id}
                          className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center gap-3 hover:border-emerald-300 transition"
                        >
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            className="w-14 h-14 object-cover rounded-xl bg-white border border-slate-200 shrink-0"
                          />

                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-xs font-black text-emerald-700 mt-0.5">
                              {formatCurrency(item.product.price)}
                            </p>
                            {item.product.isPrescriptionRequired && (
                              <span className="inline-block text-[9px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200 mt-0.5">
                                Prescription Required
                              </span>
                            )}
                          </div>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-1">
                            <button
                              onClick={() =>
                                onUpdateQuantity(
                                  item.product.id,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition text-xs font-bold cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold text-slate-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                onUpdateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition text-xs font-bold cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Delete Item */}
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: CHECKOUT FORM */}
                {step === "checkout" && (
                  <form onSubmit={handleOrderViaWhatsApp} className="space-y-4">
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <p>
                        Fill in your delivery details below. Clicking <strong>ORDER VIA WHATSAPP</strong> will construct a complete order message addressed to <strong>+{STORE_CONFIG.whatsappNumber}</strong>.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-emerald-600" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. John Doe"
                          value={customer.fullName}
                          onChange={(e) =>
                            setCustomer({ ...customer, fullName: e.target.value })
                          }
                          className={`w-full bg-slate-50 border ${
                            errors.fullName ? "border-rose-500" : "border-slate-300"
                          } text-slate-900 text-xs rounded-xl p-2.5 focus:border-emerald-500 outline-none`}
                        />
                        {errors.fullName && (
                          <span className="text-[10px] text-rose-600 mt-0.5 block">{errors.fullName}</span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 08012345678"
                          value={customer.phoneNumber}
                          onChange={(e) =>
                            setCustomer({ ...customer, phoneNumber: e.target.value })
                          }
                          className={`w-full bg-slate-50 border ${
                            errors.phoneNumber ? "border-rose-500" : "border-slate-300"
                          } text-slate-900 text-xs rounded-xl p-2.5 focus:border-emerald-500 outline-none`}
                        />
                        {errors.phoneNumber && (
                          <span className="text-[10px] text-rose-600 mt-0.5 block">{errors.phoneNumber}</span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                          Delivery Address *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. House 14, Ahmadu Bello Way"
                          value={customer.deliveryAddress}
                          onChange={(e) =>
                            setCustomer({ ...customer, deliveryAddress: e.target.value })
                          }
                          className={`w-full bg-slate-50 border ${
                            errors.deliveryAddress ? "border-rose-500" : "border-slate-300"
                          } text-slate-900 text-xs rounded-xl p-2.5 focus:border-emerald-500 outline-none`}
                        />
                        {errors.deliveryAddress && (
                          <span className="text-[10px] text-rose-600 mt-0.5 block">{errors.deliveryAddress}</span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            City *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Abuja"
                            value={customer.city}
                            onChange={(e) =>
                              setCustomer({ ...customer, city: e.target.value })
                            }
                            className={`w-full bg-slate-50 border ${
                              errors.city ? "border-rose-500" : "border-slate-300"
                            } text-slate-900 text-xs rounded-xl p-2.5 focus:border-emerald-500 outline-none`}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            State *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. FCT / Lagos"
                            value={customer.state}
                            onChange={(e) =>
                              setCustomer({ ...customer, state: e.target.value })
                            }
                            className={`w-full bg-slate-50 border ${
                              errors.state ? "border-rose-500" : "border-slate-300"
                            } text-slate-900 text-xs rounded-xl p-2.5 focus:border-emerald-500 outline-none`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-emerald-600" />
                          Additional Delivery Notes (Optional)
                        </label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Please deliver in the afternoon, or call when near."
                          value={customer.additionalNotes}
                          onChange={(e) =>
                            setCustomer({ ...customer, additionalNotes: e.target.value })
                          }
                          className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-xs rounded-xl p-2.5 focus:border-emerald-500 outline-none"
                        />
                      </div>
                    </div>
                  </form>
                )}
              </>
            )}

          </div>

          {/* Drawer Footer Summary & Checkout Actions */}
          {cartItems.length > 0 && (
            <div className="p-5 bg-slate-50 border-t border-slate-200 space-y-4">
              
              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal ({totalItemsCount} items):</span>
                  <span className="font-bold text-slate-800">{formatCurrency(subtotalPrice)}</span>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Delivery Estimate:</span>
                  <span className="font-bold">Calculated on WhatsApp</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Amount:</span>
                  <span className="text-emerald-700">{formatCurrency(subtotalPrice)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              {step === "cart" ? (
                <button
                  onClick={() => setStep("checkout")}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleOrderViaWhatsApp}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer transform active:scale-95"
                  >
                    <MessageCircle className="w-5 h-5 fill-white/20" />
                    <span>ORDER VIA WHATSAPP</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="w-full py-2 text-center text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    ← Back to Cart Items
                  </button>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
