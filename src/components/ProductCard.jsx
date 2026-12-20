import { formatPrice } from '../utils/cartUtils';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>

      <button
        type="button"
        className="btn btn--primary"
        disabled={!product.inStock}
        onClick={() => onAdd(product)}
      >
        {product.inStock ? 'Додати в кошик' : 'Немає в наявності'}
      </button>
    </article>
  );
}
