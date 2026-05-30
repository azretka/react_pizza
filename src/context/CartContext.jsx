import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const key = action.payload.key;
      return { ...state, [key]: (state[key] || 0) + 1 };
    }
    case 'INCREMENT': {
      const key = action.payload.key;
      return { ...state, [key]: (state[key] || 0) + 1 };
    }
    case 'DECREMENT': {
      const key = action.payload.key;
      const current = state[key] || 0;
      if (current <= 1) {
        const next = { ...state };
        delete next[key];
        return next;
      }
      return { ...state, [key]: current - 1 };
    }
    case 'REMOVE': {
      const next = { ...state };
      delete next[action.payload.key];
      return next;
    }
    case 'CLEAR':
      return {};
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, {});

  function addToCart(pizzaId, dough, size) {
    dispatch({ type: 'ADD', payload: { key: `${pizzaId}-${dough}-${size}` } });
  }

  function increment(key) {
    dispatch({ type: 'INCREMENT', payload: { key } });
  }

  function decrement(key) {
    dispatch({ type: 'DECREMENT', payload: { key } });
  }

  function remove(key) {
    dispatch({ type: 'REMOVE', payload: { key } });
  }

  function clear() {
    dispatch({ type: 'CLEAR' });
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, increment, decrement, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
