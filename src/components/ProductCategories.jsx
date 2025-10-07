import React from 'react';
import masalasImage from '../assets/masalas.jpeg';
import mixesImage from '../assets/mixes.jpeg';
import laddosImage from '../assets/laddos.jpeg';

function ProductCategories() {
  return (
    <div className="product-categories">
      <h2>Shop by Category</h2>
      <div className="categories">
        <div className="category">
          <img src={masalasImage}  alt="Begums Masalas" />
          <p>Begums Masalas</p>
        </div>
        <div className="category">
          <img src={mixesImage} alt="Dessert Mixes" />
          <p>Dessert Mixes</p>
        </div>
        <div className="category">
          <img src={laddosImage}  alt="Lado Laddos" />
          <p>Lado Laddos</p>
        </div>
      </div>
    </div>
  );
}

export default ProductCategories;
