import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { PizzasProvider } from './context/PizzasContext';
import Home from './pages/Home';
import Cart from './pages/Cart';

export default function App() {
  return (
    <PizzasProvider>
      <CartProvider>
        <div className="page">
          <div className="app">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </div>
        </div>
      </CartProvider>
    </PizzasProvider>
  );
}
