import { describe, it, expect } from 'vitest';
import {
  calculateSubtotal,
  applyPromoCode,
  calculateDelivery,
  formatPrice,
} from './cartUtils';

describe('cartUtils (Unit-тести)', () => {
  describe('calculateSubtotal', () => {
    it('повертає 0 для порожнього кошика', () => {
      expect(calculateSubtotal([])).toBe(0)
    });

    it('правильно підраховує суму з урахуванням кількості', () => {
      const items = [
        { price: 100, quantity: 2 },
        { price: 300, quantity: 3 }
      ]

      expect(calculateSubtotal(items)).toBe(1100)
    });
  });

  describe('applyPromoCode', () => {
    it.each([
      ['  save10 '],
      ['SAvE10'],
      ['save10'],
      ['  Save10  '],
    ])('застосовує відсотковий промокод SAVE10 незалежно від регістру та пробілів %s', (code) => {
      expect(applyPromoCode(1000, code)).toEqual({
        discount: 100,
        finalTotal: 900,
        appliedCode: 'SAVE10',
        error: ''
      });
    });

    it('не дозволяє фінальній сумі стати меншою за 0 для MINUS150', () => {
      expect(applyPromoCode(100, 'MINUS150')).toEqual({
        discount: 100,
        finalTotal: 0,
        appliedCode: 'MINUS150',
        error: ''
      })
    });

    it('повертає помилку для невідомого промокоду', () => {
      expect(applyPromoCode(200, "Невідомий промокод")).toEqual({
        discount: 0,
        finalTotal: 200,
        appliedCode: null,
        error: 'Невідомий промокод'
      })
    });
  });

  describe('calculateDelivery', () => {
    it('повертає 0, якщо кошик порожній', () => {
     expect(calculateDelivery(0)).toBe(0)
    });

    it('нараховує 80 ₴ до порогу 1000 ₴ і робить доставку безкоштовною від 1000 ₴', () => {
      expect(calculateDelivery(999)).toBe(80)
      expect(calculateDelivery(1000)).toBe(0)
    });
  });

  it('форматує число у гривнях', () => {
      expect(formatPrice(250)).toBe('250 ₴')
    });
});