import React from 'react';
import heroImage from '../assets/hero-image.jpeg'; // Adjust the path as necessary

function HeroBanner() {
  return (
    <div className="hero-banner" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-content">
        <h1>Welcome to Culinary Delights</h1>
        <p>Explore, Cook, and Savor Your Favorite Recipes</p>
        <button className="cta-button">Start Cooking</button>
      </div>
    </div>
  );
}

export default HeroBanner;
