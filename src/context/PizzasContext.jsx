import { createContext, useContext, useState, useEffect } from 'react';
import { fetchPizzas } from '../api';

const PizzasContext = createContext(null);

const DEFAULT_SIZES = [25, 30, 40];
const DEFAULT_DOUGH = ['thin', 'traditional'];
const SIZE_PRICE_STEPS = [0, 90, 180];

function buildBasePrice(price, sizes, doughTypes) {
  const doughExtra = { thin: 0, traditional: 10 };
  const result = {};
  for (const dough of doughTypes) {
    result[dough] = {};
    sizes.forEach((sz, i) => {
      result[dough][sz] = price + (SIZE_PRICE_STEPS[i] ?? i * 90) + (doughExtra[dough] ?? 0);
    });
  }
  return result;
}

function adapt(raw) {
  const sizes = (raw.Size?.length > 0 ? raw.Size : DEFAULT_SIZES).map(s => s === 26 ? 25 : s);
  const doughTypes = raw.Dough?.length > 0 ? raw.Dough : DEFAULT_DOUGH;
  return {
    id: raw.id,
    name: raw.name,
    img: raw.img,
    price: raw.price,
    category: raw.category ?? '',
    popularity: raw.rating ?? parseInt(raw.id) ?? 0,
    sizes,
    doughTypes,
    hasThin: doughTypes.includes('thin'),
    basePrice: buildBasePrice(raw.price ?? 0, sizes, doughTypes),
  };
}

export function PizzasProvider({ children }) {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPizzas()
      .then(data => setPizzas(data.map(adapt)))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PizzasContext.Provider value={{ pizzas, loading, error }}>
      {children}
    </PizzasContext.Provider>
  );
}

export function usePizzas() {
  return useContext(PizzasContext);
}
