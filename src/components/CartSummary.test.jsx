import { describe, it, expect } from 'vitest';
import { getByText, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CartSummary from './CartSummary';

describe('CartSummary (Component-тести)', () => {
  it('показує платну доставку (80 ₴) при сумі менше 1000 ₴', () => {
    render(<CartSummary subtotal={700}/>)

    const price = screen.getByText('80 ₴')

    expect(price).toBeInTheDocument();
  });

  it('показує безкоштовну доставку при сумі від 1000 ₴', () => {
    render(<CartSummary subtotal={1200}/>)

    const price = screen.getByText('Безкоштовно')

    expect(price).toBeInTheDocument();
  });

  it('застосовує валідний промокод SAVE10 і перераховує суму', async () => {
    const user = userEvent.setup()

    render(<CartSummary subtotal={2000}/>)

    const input = screen.getByRole('textbox', {name: 'Промокод'})

    await user.type(input, 'SAVE10');

    const apply = screen.getByRole('button')

    await user.click(apply);

    const finalPrice = screen.getByText('1800 ₴')

    expect(finalPrice).toBeInTheDocument();
  });

  it('показує помилку при введенні невідомого промокоду', async () => {
     const user = userEvent.setup()

     render(<CartSummary subtotal={2000}/>)

     const input = screen.getByRole('textbox', {name: 'Промокод'})

     await user.type(input, 'NOTEXISTEDPROMO');

     const apply = screen.getByRole('button')

     await user.click(apply);

     const error = screen.getByRole('alert')

     expect(error).toHaveTextContent('Невідомий промокод');
  });
});
