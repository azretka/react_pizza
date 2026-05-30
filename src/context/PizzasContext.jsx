import { createContext, useContext, useState, useEffect } from 'react';
import { fetchPizzas } from '../api';

const PizzasContext = createContext(null);

const DEFAULT_SIZES = [26, 30, 40];
const DEFAULT_DOUGH = ['thin', 'traditional'];

function adapt(raw) {
  return {
    id: raw.id,
    name: raw.name,
    img: raw.img,
    price: raw.price,
    category: raw.category ?? '',
    popularity: raw.rating ?? parseInt(raw.id) ?? 0,
    sizes: raw.Size?.length > 0 ? raw.Size : DEFAULT_SIZES,
    doughTypes: raw.Dough?.length > 0 ? raw.Dough : DEFAULT_DOUGH,
    hasThin: raw.Dough?.length > 0 ? raw.Dough.includes('thin') : true,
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
