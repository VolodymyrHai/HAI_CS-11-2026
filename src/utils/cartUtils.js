export const FREE_DELIVERY_THRESHOLD = 1000;
export const DELIVERY_FEE = 80;

export const PROMO_CODES = {
  SAVE10: { type: 'percent', value: 10 },
  MINUS150: { type: 'fixed', value: 150 },
};

/**
 * Підраховує суму товарів у кошику без знижки та доставки.
 * @param {Array<{ price: number, quantity: number }>} items
 * @returns {number}
 */
export function calculateSubtotal(items) {
  if (!Array.isArray(items) || items.length === 0) return 0;
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/**
 * Застосовує промокод до суми кошика.
 * @param {number} subtotal
 * @param {string} rawCode
 * @returns {{ discount: number, finalTotal: number, appliedCode: string | null, error: string }}
 */
export function applyPromoCode(subtotal, rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { discount: 0, finalTotal: subtotal, appliedCode: null, error: 'Введіть промокод' };
  }

  const promo = PROMO_CODES[code];
  if (!promo) {
    return {
      discount: 0,
      finalTotal: subtotal,
      appliedCode: null,
      error: 'Невідомий промокод',
    };
  }

  const rawDiscount =
    promo.type === 'percent' ? Math.round((subtotal * promo.value) / 100) : promo.value;
  const discount = Math.min(subtotal, Math.max(0, rawDiscount));

  return {
    discount,
    finalTotal: Math.max(0, subtotal - discount),
    appliedCode: code,
    error: '',
  };
}

/**
 * Повертає вартість доставки залежно від суми після знижки.
 * @param {number} totalAfterDiscount
 * @returns {number}
 */
export function calculateDelivery(totalAfterDiscount) {
  if (totalAfterDiscount <= 0) return 0;
  return totalAfterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

/**
 * Форматує ціну у гривнях.
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return `${Math.round(amount)} ₴`;
}
