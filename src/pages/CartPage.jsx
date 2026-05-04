import React from 'react';

const CartPage = ({ cart, removeFromCart, decreaseQuantity, addToCart, setCurrentPage }) => {
  const calculateSubtotal = () => {
    return cart.reduce((total, product) => total + (product.price * (product.quantity || 1)), 0);
  };

  const shippingCost = 300;
  const total = calculateSubtotal() + shippingCost;

  const handleEmptyCart = () => {
    cart.forEach(product => removeFromCart(product.id));
  };

  return (
    <div className="cart-page">
      <h2>Tu Carrito</h2>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>No hay productos en el carrito.</p>
          <img src="https://cdn-icons-png.flaticon.com/512/4281/4281733.png" alt="Carrito vacío" className="empty-cart-icon" />
        </div>
      ) : (
        <>
          <div className="cart-table-container">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cantidad</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-info">
                        <img src={product.image} alt={product.name} className="product-image" />
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td>${product.price}</td>
                    <td>
                      <div className="quantity-controls">
                        <button onClick={() => decreaseQuantity(product.id)}>-</button>
                        <span>{product.quantity || 1}</span>
                        <button onClick={() => addToCart(product)}>+</button>
                      </div>
                    </td>
                    <td>${(product.price * (product.quantity || 1)).toFixed(2)}</td>
                    <td>
                      <button onClick={() => removeFromCart(product.id)} className="remove-button">❌</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-actions">
            <button onClick={handleEmptyCart} className="empty-cart-button">Vaciar carrito</button>
          </div>

          <div className="cart-summary">
            <h3>Resumen de compra</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Envío:</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              className="checkout-button"
              onClick={() => setCurrentPage('checkout')}
            >
              Finalizar compra
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;