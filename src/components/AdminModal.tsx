import React, { useState } from "react";
import { Product, ProductCategory, StockStatus } from "../types/pharmacy";
import { productService } from "../services/productService";
import { formatCurrency } from "../services/whatsappService";
import { 
  X, 
  Plus, 
  Edit3, 
  Trash2, 
  RotateCcw, 
  Lock, 
  Save, 
  Database, 
  Tag, 
  FileText, 
  CheckCircle, 
  AlertCircle 
} from "lucide-react";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onProductsUpdated: () => void;
}

const CATEGORIES: ProductCategory[] = [
  "Medicines",
  "Vitamins & Supplements",
  "Pain Relief",
  "Cold & Flu",
  "Personal Care",
  "Baby Care",
  "First Aid",
  "Medical Supplies",
  "Health & Wellness",
  "Beauty & Skincare",
];

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  products,
  onProductsUpdated,
}) => {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Omit<Product, "id">>({
    name: "",
    category: "Medicines",
    price: 1000,
    description: "",
    fullDescription: "",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    availability: "In Stock",
    isPrescriptionRequired: false,
    featured: false,
    dosage: "",
    brand: "",
  });

  if (!isOpen) return null;

  const handleStartAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      category: "Medicines",
      price: 1000,
      description: "",
      fullDescription: "",
      imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
      availability: "In Stock",
      isPrescriptionRequired: false,
      featured: false,
      dosage: "",
      brand: "",
    });
    setIsAddingNew(true);
  };

  const handleStartEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      fullDescription: product.fullDescription || "",
      imageUrl: product.imageUrl,
      availability: product.availability,
      isPrescriptionRequired: product.isPrescriptionRequired,
      featured: product.featured || false,
      dosage: product.dosage || "",
      brand: product.brand || "",
    });
    setIsAddingNew(false);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (isAddingNew) {
      productService.addProduct(formData);
    } else if (editingProduct) {
      productService.updateProduct(editingProduct.id, formData);
    }

    onProductsUpdated();
    setIsAddingNew(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      productService.deleteProduct(id);
      onProductsUpdated();
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm("Reset all products back to original sample list? Any custom edits will be restored.")) {
      productService.resetToDefault();
      onProductsUpdated();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white rounded-3xl max-w-4xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">Admin Product Management</h2>
              <p className="text-xs text-emerald-400">RX SAFARI PHARMACY Product Control Panel</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Top Info Bar on Firebase Connection */}
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3 text-xs text-emerald-900">
            <Database className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="block font-bold">Local Persistence &amp; Firebase Architecture:</strong>
              Product changes made here are saved directly into your local browser database (`localStorage`). This application is structured with a clean `productService` abstraction layer so Firebase Firestore can be plugged in seamlessly later for multi-device sync!
            </div>
          </div>

          {/* Action Bar */}
          {!isAddingNew && !editingProduct ? (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-600 font-medium">
                Total Products: <strong className="text-slate-900 font-bold">{products.length}</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetDefaults}
                  className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Sample Products</span>
                </button>
                <button
                  onClick={handleStartAdd}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>
            </div>
          ) : (
            /* Add / Edit Form */
            <form onSubmit={handleSaveProduct} className="p-5 bg-slate-50 border border-slate-300 rounded-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-sm font-black text-slate-900">
                  {isAddingNew ? "Add New Pharmacy Product" : `Editing: ${editingProduct?.name}`}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingNew(false);
                    setEditingProduct(null);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 font-bold"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                    className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price in Naira (₦) *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Availability Status *</label>
                  <select
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value as StockStatus })}
                    className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Brand / Manufacturer</label>
                  <input
                    type="text"
                    placeholder="e.g. HealthVita / Pfizer"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Image URL</label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Short Description *</label>
                <input
                  type="text"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Description &amp; Usage Notes</label>
                <textarea
                  rows={2}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full bg-white border border-slate-300 text-xs rounded-xl p-2.5 outline-none focus:border-emerald-500"
                />
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={formData.isPrescriptionRequired}
                    onChange={(e) => setFormData({ ...formData, isPrescriptionRequired: e.target.checked })}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                  <span>Prescription Required</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                  <span>Featured Product</span>
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Product</span>
                </button>
              </div>
            </form>
          )}

          {/* Product List Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-100 text-slate-800 uppercase text-[10px] font-black tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Rx Req?</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-3 font-bold text-slate-900 flex items-center gap-2 max-w-xs">
                        <img src={p.imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover bg-slate-100 shrink-0" />
                        <span className="truncate">{p.name}</span>
                      </td>
                      <td className="p-3">{p.category}</td>
                      <td className="p-3 font-black text-emerald-700">{formatCurrency(p.price)}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.availability === "In Stock" ? "bg-emerald-100 text-emerald-800" :
                          p.availability === "Low Stock" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                        }`}>
                          {p.availability}
                        </span>
                      </td>
                      <td className="p-3">
                        {p.isPrescriptionRequired ? (
                          <span className="text-rose-600 font-bold">Yes</span>
                        ) : (
                          <span className="text-slate-400">No</span>
                        )}
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => handleStartEdit(p)}
                          className="p-1.5 text-slate-600 hover:text-emerald-700 rounded hover:bg-slate-200 transition cursor-pointer"
                          title="Edit Product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-slate-200 transition cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
