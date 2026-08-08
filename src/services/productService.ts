import { SAMPLE_PRODUCTS } from "../data/sampleProducts";
import { Product } from "../types/pharmacy";

const STORAGE_KEY = "rxsafari_pharmacy_products_v1";

/**
 * Product Service for local data management.
 * Designed with a clean interface that can easily transition to Firestore/Firebase backend.
 */
export const productService = {
  /**
   * Get all active products from localStorage or fallback to sample products
   */
  getProducts: (): Product[] => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Failed to load products from localStorage, using defaults", e);
    }
    // Initialize localStorage with sample products
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_PRODUCTS));
    return SAMPLE_PRODUCTS;
  },

  /**
   * Get product by ID
   */
  getProductById: (id: string): Product | undefined => {
    const products = productService.getProducts();
    return products.find((p) => p.id === id);
  },

  /**
   * Save entire products array
   */
  saveProducts: (products: Product[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      console.error("Failed to save products to localStorage", e);
    }
  },

  /**
   * Add new product
   */
  addProduct: (newProductData: Omit<Product, "id">): Product => {
    const products = productService.getProducts();
    const newProduct: Product = {
      ...newProductData,
      id: `prod-${Date.now()}`
    };
    const updated = [newProduct, ...products];
    productService.saveProducts(updated);
    return newProduct;
  },

  /**
   * Update an existing product
   */
  updateProduct: (id: string, updatedFields: Partial<Product>): Product | null => {
    const products = productService.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updatedProduct = { ...products[index], ...updatedFields };
    products[index] = updatedProduct;
    productService.saveProducts(products);
    return updatedProduct;
  },

  /**
   * Delete product by ID
   */
  deleteProduct: (id: string): boolean => {
    const products = productService.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) return false;
    productService.saveProducts(filtered);
    return true;
  },

  /**
   * Reset store products to original sample list
   */
  resetToDefault: (): Product[] => {
    productService.saveProducts(SAMPLE_PRODUCTS);
    return SAMPLE_PRODUCTS;
  }
};
