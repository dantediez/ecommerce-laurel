import React, { useState, useEffect } from 'react';
import productsData from '../data/products.json';

const ProductList = ({ addToCart, setCurrentPage, setSelectedProduct }) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const categories = ['Todos', ...new Set(productsData.map(product => product.category))];

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="product-list">
      <h2>Nuestros Productos</h2>
      <div className="category-filter">
        <label htmlFor="category">Filtrar por categoría:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>
      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => {
              if (setSelectedProduct) {
                setSelectedProduct(product);
                setCurrentPage('product');
              }
            }}
          >
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">${product.price}</p>
            <p>{product.description.substring(0, 50)}...</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;