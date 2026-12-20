import { formatPrice } from '../utils/cartUtils';

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="cart-item">
      <div className="cart-item-info">
        <span className="cart-item-title">{item.title}</span>
        <span className="cart-item-price">{formatPrice(item.price)} / шт.</span>
      </div>

      <div className="cart-item-controls">
        <button
          type="button"
          className="qty-btn"
          aria-label={`Зменшити кількість "${item.title}"`}
          disabled={item.quantity <= 1}
          onClick={() => onQuantityChange(item.id, item.quantity - 1)}
        >
          −
        </button>

        <span className="qty-value" data-testid={`qty-${item.id}`}>
          {item.quantity}
        </span>

        <button
          type="button"
          className="qty-btn"
          aria-label={`Збільшити кількість "${item.title}"`}
          onClick={() => onQuantityChange(item.id, item.quantity + 1)}
        >
          +
        </button>

        <span className="cart-item-total">{formatPrice(item.price * item.quantity)}</span>

        <button
          type="button"
          className="remove-btn"
          aria-label={`Видалити "${item.title}"`}
          onClick={() => onRemove(item.id)}
        >
          Видалити
        </button>
      </div>
    </li>
  );
}
