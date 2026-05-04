import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Products from './pages/products';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import Toast from './components/Toast';
import Footer from './components/Footer';

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [currentPage, setCurrentPage] = useState('products');
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
      setCart(updatedCart);
      setToast({ show: true, message: `Aumentaste la cantidad de ${product.name} (x${(existingProduct.quantity || 1) + 1})` });
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      setToast({ show: true, message: `${product.name} fue agregado al carrito` });
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(product => product.id !== productId));
    setToast({ show: true, message: `Producto eliminado del carrito` });
  };

  const decreaseQuantity = (productId) => {
    const product = cart.find(item => item.id === productId);
    if (product.quantity > 1) {
      const updatedCart = cart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      removeFromCart(productId);
    }
  };

  return (
    <div>
      <Navbar cartItemCount={cart.reduce((total, item) => total + (item.quantity || 1), 0)} setCurrentPage={setCurrentPage} />
      <main>
        {currentPage === 'products' && <Products addToCart={addToCart} />}
        {currentPage === 'cart' && <CartPage
          cart={cart}
          removeFromCart={removeFromCart}
          decreaseQuantity={decreaseQuantity}
          addToCart={addToCart}
          setCurrentPage={setCurrentPage}
        />}
        {currentPage === 'checkout' && <CheckoutPage cart={cart} setCurrentPage={setCurrentPage} />}
        {currentPage === 'confirmation' && <ConfirmationPage setCurrentPage={setCurrentPage} />}
      </main>
      <Footer />
      {toast.show && <Toast message={toast.message} onClose={() => setToast({ show: false, message: '' })} />}
    </div>
  );
}

export default App;