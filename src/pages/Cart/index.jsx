import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import CartItem from '../../components/CartItem';
import { useCart } from '../../context/CartContext';
import { usePizzas } from '../../context/PizzasContext';

export default function Cart() {
  const { cart, clear } = useCart();
  const { pizzas } = usePizzas();
  const keys = Object.keys(cart);

  if (keys.length === 0) {
    return (
      <>
        <Header tagline="Самая вкусная пицца" showCartBtn={false} />
        <div className="cart-empty">
          <h2 className="cart-empty__title">Корзина пустая 😕</h2>
          <p className="cart-empty__desc">
            Вероятней всего, вы не заказывали ещё пиццу.<br />
            Для того, чтобы заказать пиццу, перейди на главную страницу.
          </p>
          <div className="cart-empty__img">
            <img src="/vector.png" alt="Пустая корзина" />
          </div>
          <Link to="/" className="btn btn--dark">
            ← Вернуться назад
          </Link>
        </div>
      </>
    );
  }

  let totalSum = 0;
  let totalCount = 0;
  for (const [key, cnt] of Object.entries(cart)) {
    const [id, dough, sizeStr] = key.split('-');
    const size = parseInt(sizeStr, 10);
    const pizza = pizzas.find(p => p.id === id);
    if (pizza) totalSum += (pizza.basePrice?.[dough]?.[size] ?? pizza.price) * cnt;
    totalCount += cnt;
  }

  return (
    <>
      <Header tagline="Самая вкусная пицца" showCartBtn={false} />
      <div className="cart">
        <div className="cart__header">
          <h2 className="cart__title">
            <svg width="22" height="22" viewBox="0 0 18 18" fill="none" className="cart__title-icon">
              <path d="M1.5 1.5H3.75L5.22 8.99C5.30 9.39 5.51 9.74 5.82 10.00C6.14 10.26 6.53 10.39 6.93 10.39H13.8C14.20 10.39 14.59 10.26 14.91 10.00C15.22 9.74 15.43 9.39 15.51 8.99L16.5 4.5H4.5" stroke="#2C2C2C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="6.75" cy="15.75" r="1.5" stroke="#2C2C2C" strokeWidth="1.5"/>
              <circle cx="14.25" cy="15.75" r="1.5" stroke="#2C2C2C" strokeWidth="1.5"/>
            </svg>
            Корзина
          </h2>
          <button className="cart__clear-btn" onClick={clear}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4H3.33333H14" stroke="#B6B6B6" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M5.33325 4V2.66667C5.33325 2.31304 5.47373 1.97391 5.72378 1.72386C5.97382 1.47381 6.31296 1.33333 6.66659 1.33333H9.33325C9.68688 1.33333 10.026 1.47381 10.2761 1.72386C10.5261 1.97391 10.6666 2.31304 10.6666 2.66667V4M12.6666 4L12.1333 12.6667C12.1333 13.0203 11.9928 13.3594 11.7427 13.6095C11.4927 13.8595 11.1535 14 10.7999 14H5.19992C4.84629 14 4.50716 13.8595 4.25711 13.6095C4.00706 13.3594 3.86659 13.0203 3.86659 12.6667L3.33325 4H12.6666Z" stroke="#B6B6B6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Очистить корзину
          </button>
        </div>

        <div className="cart__items">
          {keys.map(key => (
            <CartItem key={key} cartKey={key} />
          ))}
        </div>

        <div className="cart__footer">
          <div className="cart__footer-left">
            Всего пицц: <strong>{totalCount} шт.</strong>
          </div>
          <div className="cart__footer-right">
            Сумма заказа: <strong className="cart__footer-sum">{totalSum.toLocaleString('ru-RU')} ₽</strong>
          </div>
        </div>

        <div className="cart__actions">
          <Link to="/" className="btn btn--outline">
            ← Вернуться назад
          </Link>
          <button className="btn btn--accent">
            Оплатить сейчас →
          </button>
        </div>
      </div>
    </>
  );
}
