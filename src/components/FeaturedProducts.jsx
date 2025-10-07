import React from 'react';
import mandi from '../assets/mandi.jpeg';
import jamun from '../assets/Jamun.jpeg';
import dosa from '../assets/dosa.jpeg';
import chicken from '../assets/chicken.jpeg';
function FeaturedProducts() {
  return (
    <div className="featured-products">
      <h2>Featured Products</h2>
      <div className="products">
        <div className="product">
          <img src={mandi} alt="Product 1" />
          <h3>Mandi Masala</h3>
          <p>$19.99</p>
          <p1>We made masala without any preservaties and all natural spices used which are imported from India and Italy.</p1>
        </div>
        <div className="product">
          <img src={dosa} alt="Product 2" />
          <h3>Dosa Mix</h3>
          <p>$29.99</p>
          <p1>We have many review whole love our dosa mix and different chutney mixes which makes you feel home.</p1>
        </div>
        <div className="product">
          <img src={jamun} alt="Product 3" />
          <h3>Gulab Jamun</h3>
          <p>$39.99</p>
          <p1>Gulab Jamun mix which is also available in market but ours is natural with out any preservaties.</p1>
        </div>
        <div className="product">
          <img src={chicken}alt="Product 4" />
          <h3>Chicken Tikka masala </h3>
          <p>$49.99</p>
          <p1>This is the review from our customer who made chicken tikka masala with our mix and he said he couldn't believe he made it his kitchen.</p1>
        </div>
      </div>
    </div>
  );
}

export default FeaturedProducts;
