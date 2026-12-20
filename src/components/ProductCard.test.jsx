import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard';

const inStockProduct = {
  id: '1',
  title: 'Бездротова миша',
  category: 'Периферія',
  price: 720,
  inStock: true,
};

describe('ProductCard (Component-тести)', () => {
  it('відображає назву, категорію та ціну товару', () => {
    render(<ProductCard onAdd={vi.fn()} product={inStockProduct}/>)

    const item = screen.getByText('Бездротова миша')
    const category = screen.getByText('Периферія')
    const price = screen.getByText('720 ₴')

    expect(item).toBeInTheDocument();
    expect(category).toBeInTheDocument();
    expect(price).toBeInTheDocument();
  });

  it('блокує кнопку, якщо товару немає в наявності', () => {
    const copyInStockProduct = {...inStockProduct, inStock: false};

    render(<ProductCard onAdd={vi.fn()} product={copyInStockProduct}/>)

    const button = screen.getByRole('button')

    expect(button).toBeDisabled();
  });
});