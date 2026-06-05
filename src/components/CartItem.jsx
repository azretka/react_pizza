import { useCart } from '../context/CartContext';
import { usePizzas } from '../context/PizzasContext';

const DOUGH_LABEL = { thin: 'тонкое тесто', traditional: 'толстое тесто' };

export default function CartItem({ cartKey }) {
  const { cart, increment, decrement, remove } = useCart();
  const { pizzas } = usePizzas();

  const [id, dough, sizeStr] = cartKey.split('-');
  const size = parseInt(sizeStr, 10);
  const pizza = pizzas.find(p => p.id === id);
  const count = cart[cartKey] || 0;

  if (!pizza) return null;

  const unitPrice = pizza.basePrice?.[dough]?.[size] ?? pizza.price;
  const totalPrice = unitPrice * count;

  return (
    <div className="cart-item">
      <div className="cart-item__img-wrap">
        {pizza.img ? (
          <img className="cart-item__img" src={pizza.img} alt={pizza.name} />
        ) : (
          <div className="cart-item__img-placeholder">🍕</div>
        )}
      </div>

      <div className="cart-item__info">
        <span className="cart-item__name">{pizza.name}</span>
        <span className="cart-item__desc">
          {DOUGH_LABEL[dough] ?? dough}, {size} см.
        </span>
      </div>

      <div className="cart-item__counter">
        <button
          className="cart-item__counter-btn"
          aria-label="Уменьшить количество"
          onClick={() => decrement(cartKey)}
        >
          −
        </button>
        <span className="cart-item__counter-value">{count}</span>
        <button
          className="cart-item__counter-btn"
          aria-label="Увеличить количество"
          onClick={() => increment(cartKey)}
        >
          +
        </button>
      </div>

      <span className="cart-item__price">{totalPrice.toLocaleString('ru-RU')} ₽</span>

      <button
        className="cart-item__remove"
        aria-label="Удалить из корзины"
        onClick={() => remove(cartKey)}
      >
        ×
      </button>
    </div>
  );
}
