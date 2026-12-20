import { useState } from 'react';
import { PRODUCTS } from './data/products';
import { calculateSubtotal } from './utils/cartUtils';
import ProductCard from './components/ProductCard';
import CartItem from './components/CartItem';
import CartSummary from './components/CartSummary';

export default function App() {
  const [cart, setCart] = useState([]);

  const handleAdd = (product) => {
    if (!product.inStock) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleQuantityChange = (id, nextQty) => {
    if (nextQty < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = calculateSubtotal(cart);
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="page">
      <header className="header">
        <h1>Міні-магазин</h1>
        <span className="cart-badge">У кошику: {totalCount}</span>
      </header>

      <div className="layout">
        <section aria-labelledby="catalog-title">
          <h2 id="catalog-title">Каталог товарів</h2>
          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </div>
        </section>

        <aside className="cart-panel" aria-labelledby="cart-title">
          <h2 id="cart-title">Кошик</h2>
          {cart.length === 0 ? (
            <p className="empty-state">Кошик порожній. Додайте товари з каталогу.</p>
          ) : (
            <ul className="cart-list">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                />
              ))}
            </ul>
          )}

          <CartSummary subtotal={subtotal} />
        </aside>
      </div>
    </div>
  );
}
