import React from 'react';

const Navbar = ({ cartItemCount, setCurrentPage }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#" onClick={() => setCurrentPage('products')} className="navbar-logo">
          Laurel Almacén Natural
        </a>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <a href="#" onClick={() => setCurrentPage('products')} className="navbar-link">Productos</a>
          </li>
          <li className="navbar-item">
            <a href="#" onClick={() => setCurrentPage('cart')} className="navbar-link">
              Carrito ({cartItemCount})
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;