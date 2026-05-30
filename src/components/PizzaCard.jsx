import { useState } from 'react';
import { useCart } from '../context/CartContext';

const DOUGH_LABEL = { thin: 'тонкое', traditional: 'традиционное' };

export default function PizzaCard({ pizza }) {
  const { cart, addToCart } = useCart();

  const [dough, setDough] = useState(pizza.doughTypes[0]);
  const [size, setSize] = useState(pizza.sizes[0]);

  const totalInCart = Object.entries(cart)
    .filter(([k]) => k.startsWith(`${pizza.id}-`))
    .reduce((sum, [, cnt]) => sum + cnt, 0);

  return (
    <div className="pizza-card">
      <div className="pizza-card__img-wrap">
        {pizza.img ? (
          <img className="pizza-card__img" src={pizza.img} alt={pizza.name} loading="lazy" />
        ) : (
          <div className="pizza-card__img-placeholder">
            <span className="pizza-card__img-placeholder-icon">🍕</span>
            Фото появится здесь
          </div>
        )}
      </div>

      <h3 className="pizza-card__name">{pizza.name}</h3>

      <div className="pizza-card__options">
        <div className="pizza-card__toggle" role="group" aria-label="Тип теста">
          {pizza.doughTypes.map(d => (
            <button
              key={d}
              className={`pizza-card__toggle-btn${dough === d ? ' pizza-card__toggle-btn--active' : ''}`}
              onClick={() => setDough(d)}
            >
              {DOUGH_LABEL[d] ?? d}
            </button>
          ))}
        </div>

        <div className="pizza-card__sizes" role="group" aria-label="Размер пиццы">
          {pizza.sizes.map(sz => (
            <button
              key={sz}
              className={`pizza-card__size-btn${size === sz ? ' pizza-card__size-btn--active' : ''}`}
              onClick={() => setSize(sz)}
            >
              {sz} см.
            </button>
          ))}
        </div>
      </div>

      <div className="pizza-card__footer">
        <span className="pizza-card__price">
          <span className="pizza-card__price-label">от</span>
          {pizza.price.toLocaleString('ru-RU')} ₽
        </span>
        <button
          className="pizza-card__add-btn"
          aria-label={`Добавить ${pizza.name} в корзину`}
          onClick={() => addToCart(pizza.id, dough, size)}
        >
          <span className="pizza-card__add-btn-plus">+</span>
          Добавить
          {totalInCart > 0 && (
            <span className="pizza-card__add-counter pizza-card__add-counter--visible">
              {totalInCart}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
