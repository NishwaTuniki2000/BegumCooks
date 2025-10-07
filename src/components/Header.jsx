import React from 'react';
import logoImage from '../assets/logo1.jpg'; // Replace with your logo's path

function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logoImage} alt="Logo" className="logo-icon" />
        <span className="logo">Culinary Delights</span>
      </div>
      <nav className="mega-menu">
        <ul>
          <li>
            <a href="#">Recipes</a>
            <div className="dropdown">
              <a href="#">Desserts</a>
              <a href="#">Main Courses</a>
              <a href="#">Appetizers</a>
            </div>
          </li>
          <li>
            <a href="#">Cooking Tips</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
