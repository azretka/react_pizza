import { CATEGORIES } from '../data/pizzas';

export default function Categories({ active, onChange }) {
  return (
    <div className="categories" role="group" aria-label="Категории пицц">
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          className={`categories__btn${active === cat.id ? ' categories__btn--active' : ''}`}
          onClick={() => onChange(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
