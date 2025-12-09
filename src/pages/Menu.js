import React from 'react';
import ProductList from '../components/ProductList';

const Menu = () => {
  return (
    <div className="app-container">
      <div className="text-center py-5 bg-light">
        <h1>Our Menu</h1>
        <p>Discover our exquisite selection of dishes.</p>
      </div>
      <ProductList />
    </div>
  );
};

export default Menu;