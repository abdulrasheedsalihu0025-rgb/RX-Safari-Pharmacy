import { STORE_CONFIG } from "../config/storeConfig";
import { CartItem, CustomerDetails, Product } from "../types/pharmacy";

/**
 * Format a number as Nigerian Naira currency (e.g., ₦3,500)
 */
export const formatCurrency = (amount: number): string => {
  return `${STORE_CONFIG.currency}${amount.toLocaleString('en-NG')}`;
};

/**
 * Generate full WhatsApp checkout order message and return web link
 */
export const generateOrderWhatsAppUrl = (
  items: CartItem[],
  customer: CustomerDetails,
  totalAmount: number
): string => {
  const orderListText = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.product.name} x${item.quantity} — ${formatCurrency(item.product.price * item.quantity)}`
    )
    .join("\n");

  const notesSection = customer.additionalNotes?.trim()
    ? `\nAdditional Notes:\n${customer.additionalNotes.trim()}\n`
    : "\n";

  const message = `Hello ${STORE_CONFIG.storeName},

I would like to place an order.

CUSTOMER DETAILS
Name: ${customer.fullName}
Phone: ${customer.phoneNumber}
Delivery Address: ${customer.deliveryAddress}, ${customer.city}, ${customer.state}

ORDER
${orderListText}

TOTAL: ${formatCurrency(totalAmount)}
${notesSection}
Please confirm availability and delivery details.

Thank you.`;

  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Generate single product WhatsApp inquiry link
 */
export const generateProductWhatsAppUrl = (
  product: Product,
  quantity: number = 1
): string => {
  const message = `Hello ${STORE_CONFIG.storeName},

I am interested in ordering:

Product: ${product.name}
Price: ${formatCurrency(product.price)}
Quantity: ${quantity}

Please confirm availability.

Thank you.`;

  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Generate general enquiry floating WhatsApp link
 */
export const generateGeneralEnquiryUrl = (customText?: string): string => {
  const text = customText || `Hello ${STORE_CONFIG.storeName}, I would like to make an enquiry.`;
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
};
