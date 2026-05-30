import { useState, useMemo } from 'react';
import Header from '../../components/Header';
import Categories from '../../components/Categories';
import Sort from '../../components/Sort';
import PizzaCard from '../../components/PizzaCard';
import { usePizzas } from '../../context/PizzasContext';
import { CATEGORY_LABELS } from '../../data/pizzas';

export default function Home() {
  const { pizzas, loading, error } = usePizzas();
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSort, setActiveSort] = useState('popular');

  const filtered = useMemo(() => {
    let list = pizzas.filter(p =>
      activeCategory === 'all' || p.category === activeCategory
    );

    switch (activeSort) {
      case 'popular':
        list = [...list].sort((a, b) => b.popularity - a.popularity);
        break;
      case 'price':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'alpha':
        list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
        break;
    }

    return list;
  }, [pizzas, activeCategory, activeSort]);

  const title = CATEGORY_LABELS[activeCategory] ?? 'Все пиццы';

  return (
    <>
      <Header />

      <div className="controls">
        <Categories active={activeCategory} onChange={setActiveCategory} />
        <Sort active={activeSort} onChange={setActiveSort} />
      </div>

      <section className="catalog">
        <h2 className="catalog__title">{title}</h2>

        {error && (
          <div className="empty-state">
            <span className="empty-state__icon">⚠️</span>
            Не удалось загрузить пиццы: {error}
          </div>
        )}

        {loading && !error && (
          <div className="pizza-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="pizza-card pizza-card--skeleton" />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="pizza-grid">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state__icon">🍕</span>
                В этой категории пока нет пицц
              </div>
            ) : (
              filtered.map((pizza, i) => (
                <PizzaCard
                  key={pizza.id}
                  pizza={pizza}
                  style={{ animationDelay: `${i * 50}ms` }}
                />
              ))
            )}
          </div>
        )}
      </section>
    </>
  );
}
