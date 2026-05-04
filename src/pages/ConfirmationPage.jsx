import React from 'react';

const ConfirmationPage = ({ setCurrentPage }) => {
  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <h2>¡Pedido confirmado! 🎉</h2>
        <p>Gracias por tu compra. En breve te contactaremos para coordinar el envío.</p>
        <p>Podés seguir navegando nuestros productos.</p>
        <button onClick={() => setCurrentPage('products')} className="back-button">Volver a Productos</button>
      </div>
    </div>
  );
};

export default ConfirmationPage;