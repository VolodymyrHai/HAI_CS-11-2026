import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CartItem from './CartItem';

const sampleItem = {
  id: '2',
  title: 'Килимок для миші XL',
  price: 320,
  quantity: 1,
};

describe('CartItem (Component-тести)', () => {
  it('блокує кнопку зменшення кількості, коли quantity === 1', () => {
    render(<CartItem item={sampleItem} onQuantityChange={vi.fn()} onRemove={vi.fn()}/>)

    const button = screen.getByRole('button', {name: 'Зменшити кількість "Килимок для миші XL"'})

    expect(button).toBeDisabled();
  });

  it('викликає onQuantityChange при кліку на "+" та onRemove при видаленні', async () => {
      const user = userEvent.setup();
      const onQuantityChange = vi.fn();
      const onRemove = vi.fn();

      render(<CartItem item={sampleItem} onQuantityChange={onQuantityChange} onRemove={onRemove}/>)

      const plus_button = screen.getByRole('button', {name: 'Збільшити кількість "Килимок для миші XL"'})
      await user.click(plus_button)

      expect(onQuantityChange).toHaveBeenCalledWith('2', 2);

      const remove_button = screen.getByRole('button', {name: 'Видалити "Килимок для миші XL"'})
      await user.click(remove_button)

      expect(onRemove).toHaveBeenCalledWith('2');
  });
});
