import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { usePizzas } from '../context/PizzasContext';

export default function Header({ tagline = 'Самая вкусная пицца во вселенной', showCartBtn = true }) {
  const { cart } = useCart();
  const { pizzas } = usePizzas();
  const [logoError, setLogoError] = useState(false);

  let total = 0;
  let count = 0;
  for (const [key, cnt] of Object.entries(cart)) {
    const [id] = key.split('-');
    const pizza = pizzas.find(p => p.id === id);
    if (pizza) total += pizza.price * cnt;
    count += cnt;
  }

  return (
    <header className="header">
      <Link to="/" className="header__brand">
        <div className="header__logo">
          <img
            src={logoError ? '/logo.svg' : '/logo.png'}
            alt="React Pizza"
            className="header__logo-img"
            onError={() => setLogoError(true)}
          />
        </div>
        <div className="header__brand-text">
          <span className="header__brand-name">REACT PIZZA</span>
          <span className="header__brand-tagline">{tagline}</span>
        </div>
      </Link>

      {showCartBtn && (
        <Link to="/cart" className="cart-btn">
          <span className="cart-btn__price">{total.toLocaleString('ru-RU')} ₽</span>
          <span className="cart-btn__divider" />
          <svg className="cart-btn__cart-icon" width="20" height="20" viewBox="0 0 18 18" fill="none">
            <path d="M1.5 1.5H3.75L5.22 8.99C5.30 9.39 5.51 9.74 5.82 10.00C6.14 10.26 6.53 10.39 6.93 10.39H13.8C14.20 10.39 14.59 10.26 14.91 10.00C15.22 9.74 15.43 9.39 15.51 8.99L16.5 4.5H4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="6.75" cy="15.75" r="1.5" stroke="white" strokeWidth="1.5"/>
            <circle cx="14.25" cy="15.75" r="1.5" stroke="white" strokeWidth="1.5"/>
          </svg>
          <span className="cart-btn__count">{count}</span>
        </Link>
      )}
    </header>
  );
}
