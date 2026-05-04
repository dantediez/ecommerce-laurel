import React, { useState } from 'react';

const CheckoutPage = ({ cart, setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
  });

  const calculateTotal = () => {
    const subtotal = cart.reduce((total, product) => total + (product.price * (product.quantity || 1)), 0);
    const shipping = 300; // Costo de envío
    return subtotal + shipping;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí podrías guardar el pedido en una base de datos o enviar un email
    alert(`¡Pedido confirmado, ${formData.name}! Te contactaremos a ${formData.email}.`);
    setCurrentPage('confirmation'); // Ir a la página de confirmación
  };

  return (
    <div className="checkout-page">
      <h2>Finalizar Compra</h2>
      <div className="checkout-container">
        <div className="checkout-form">
          <h3>Datos de Envío</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre completo:</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="address">Dirección:</label>
              <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Teléfono:</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <button type="submit" className="confirm-button">Confirmar Pedido</button>
          </form>
        </div>
        <div className="order-summary">
          <h3>Resumen del Pedido</h3>
          <div className="summary-products">
            {cart.map((product) => (
              <div key={product.id} className="summary-product">
                <span>{product.quantity || 1}x {product.name}</span>
                <span>${(product.price * (product.quantity || 1)).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>${cart.reduce((total, product) => total + (product.price * (product.quantity || 1)), 0).toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Envío:</span>
              <span>$300.00</span>
            </div>
            <div className="total-row final-total">
              <span>Total:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;