import React, { useState, useMemo } from "react";
import { Product, ProductCategory, FilterState } from "../types/pharmacy";
import { ProductCard } from "../components/ProductCard";
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  RotateCcw, 
  Pill, 
  Check, 
  FileText, 
  ChevronDown 
} from "lucide-react";

interface ShopViewProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenPrescriptionInfo: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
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

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  onAddToCart,
  onQuickView,
  onOpenPrescriptionInfo,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("All");
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(35000);
  const [sortBy, setSortBy] = useState<FilterState["sortBy"]>("featured");
  const [showOnlyPrescription, setShowOnlyPrescription] = useState<boolean>(false);

  // Filtered & Sorted products calculation
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // 1. Search filter
      const query = searchQuery.trim().toLowerCase();
      if (query) {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCategory = product.category.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesBrand = (product.brand || "").toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesDesc && !matchesBrand) {
          return false;
        }
      }

      // 2. Category filter
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }

      // 3. Availability filter
      if (availabilityFilter === "In Stock" && product.availability !== "In Stock") {
        return false;
      }

      // 4. Prescription filter
      if (showOnlyPrescription && !product.isPrescriptionRequired) {
        return false;
      }

      // 5. Price filter
      if (product.price > maxPriceFilter) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      // "featured" default
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [
    products,
    searchQuery,
    selectedCategory,
    availabilityFilter,
    maxPriceFilter,
    sortBy,
    showOnlyPrescription,
  ]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setAvailabilityFilter("All");
    setMaxPriceFilter(35000);
    setSortBy("featured");
    setShowOnlyPrescription(false);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Page Header Banner */}
        <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-xl mb-8 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-slate-800 px-3 py-1 rounded-full">
              Full Pharmacy Store
            </span>
            <h1 className="text-2xl sm:text-4xl font-black mt-2 text-white tracking-tight">
              Browse Medications &amp; Essentials
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Find authentic, high-quality pharmaceuticals, healthcare products, daily vitamins, and personal care supplies. Order directly via WhatsApp for fast delivery.
            </p>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
          
          {/* Top Search & Sort Row */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search product name, category, or symptoms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 text-slate-900 text-sm pl-10 pr-10 py-3 rounded-xl border border-slate-300 focus:border-emerald-500 focus:bg-white outline-none transition"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort & Quick Reset */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <span>Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent font-bold text-slate-900 outline-none cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
              </div>

              <button
                onClick={handleResetFilters}
                className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition cursor-pointer flex items-center gap-1.5 text-xs font-bold shrink-0"
                title="Reset Filters"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>

          </div>

          {/* Category Chips Bar */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                Categories:
              </span>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Secondary Filters Bar: Price Range & Rx Toggle */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-700">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Max Price Slider */}
              <div className="flex items-center gap-2">
                <span className="font-semibold">Max Price:</span>
                <input
                  type="range"
                  min={1000}
                  max={35000}
                  step={1000}
                  value={maxPriceFilter}
                  onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                  className="w-28 sm:w-36 accent-emerald-600 cursor-pointer"
                />
                <span className="font-mono font-bold text-slate-900">
                  ₦{maxPriceFilter.toLocaleString()}
                </span>
              </div>

              {/* Stock Filter */}
              <div className="flex items-center gap-2">
                <span className="font-semibold">Stock:</span>
                <select
                  value={availabilityFilter}
                  onChange={(e) => setAvailabilityFilter(e.target.value)}
                  className="bg-slate-100 border border-slate-300 text-xs font-bold rounded-lg px-2 py-1 outline-none"
                >
                  <option value="All">All Items</option>
                  <option value="In Stock">In Stock Only</option>
                </select>
              </div>

              {/* Prescription Checkbox */}
              <label className="flex items-center gap-1.5 cursor-pointer font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <input
                  type="checkbox"
                  checked={showOnlyPrescription}
                  onChange={(e) => setShowOnlyPrescription(e.target.checked)}
                  className="w-3.5 h-3.5 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span>Prescription Required Only</span>
              </label>
            </div>

            {/* Total Results Count */}
            <div className="text-xs font-bold text-slate-500">
              Showing <strong className="text-slate-900 font-black">{filteredProducts.length}</strong> Products
            </div>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onOpenPrescriptionInfo={onOpenPrescriptionInfo}
              />
            ))}
          </div>
        ) : (
          /* No Products Found State */
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl mx-auto flex items-center justify-center">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No products match your criteria</h3>
            <p className="text-xs text-slate-500">
              Try clearing your search terms or adjusting your filter settings to view more products.
            </p>
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
