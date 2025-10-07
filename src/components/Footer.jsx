import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms of Service</a>
      </div>
      <div className="social-media">
        <a href="#facebook">Facebook</a>
        <a href="#twitter">Twitter</a>
        <a href="#instagram">Instagram</a>
      </div>
      <div className="newsletter">
        <input type="email" placeholder="Subscribe to our newsletter" />
        <button>Subscribe</button>
      </div>
    </footer>
  );
}

export default Footer;
