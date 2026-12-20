import { useState } from 'react';
import {
  applyPromoCode,
  calculateDelivery,
  formatPrice,
  FREE_DELIVERY_THRESHOLD,
} from '../utils/cartUtils';

export default function CartSummary({ subtotal }) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoError, setPromoError] = useState('');

  const promoResult = appliedPromo
    ? applyPromoCode(subtotal, appliedPromo)
    : { discount: 0, finalTotal: subtotal, appliedCode: null, error: '' };

  const delivery = calculateDelivery(promoResult.finalTotal);
  const grandTotal = promoResult.finalTotal + delivery;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const result = applyPromoCode(subtotal, promoInput);
    if (result.error) {
      setPromoError(result.error);
      setAppliedPromo('');
      return;
    }
    setPromoError('');
    setAppliedPromo(result.appliedCode);
  };

  return (
    <div className="cart-summary">
      <form onSubmit={handleApplyPromo} className="promo-form">
        <input
          type="text"
          placeholder="Промокод (SAVE10 або MINUS150)"
          aria-label="Промокод"
          value={promoInput}
          onChange={(e) => {
            setPromoInput(e.target.value);
            if (promoError) setPromoError('');
          }}
        />
        <button type="submit" className="btn btn--secondary" disabled={subtotal === 0}>
          Застосувати
        </button>
      </form>

      {promoError && (
        <p role="alert" className="error-text">
          {promoError}
        </p>
      )}

      {promoResult.appliedCode && (
        <p className="success-text">
          Промокод {promoResult.appliedCode} застосовано! Знижка: {formatPrice(promoResult.discount)}
        </p>
      )}

      <div className="summary-rows">
        <div className="summary-row">
          <span>Товари:</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        {promoResult.discount > 0 && (
          <div className="summary-row summary-row--discount">
            <span>Знижка:</span>
            <span>−{formatPrice(promoResult.discount)}</span>
          </div>
        )}
        <div className="summary-row">
          <span>Доставка (від {formatPrice(FREE_DELIVERY_THRESHOLD)} безкоштовно):</span>
          <span>{delivery === 0 ? 'Безкоштовно' : formatPrice(delivery)}</span>
        </div>
        <div className="summary-row summary-row--total">
          <span>Разом до сплати:</span>
          <span>{formatPrice(grandTotal)}</span>
        </div>
      </div>
    </div>
  );
}
