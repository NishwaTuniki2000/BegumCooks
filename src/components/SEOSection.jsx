import React from 'react';
import seoImage from '../assets/idli.jpeg'; // Add your image path

function SEOSection() {
  return (
    <div className="seo-section">
      <h2 className="seo-header">Why Cooking at Home is Better</h2>
      <div className="seo-content">
        <p className="seo-text">
        Cooking at home allows for healthier ingredient choices, giving you control over what goes into your meals, which can lead to better nutrition and portion control. Home cooking is generally more cost-effective, enabling you to buy ingredients in bulk and save money over time. It also offers the freedom to customize meals according to personal preferences and dietary needs. Moreover, cooking can be a social and bonding experience with family or friends, while also serving as a way to develop culinary skills and express creativity.
        </p>
        <img src={seoImage} alt="SEO Section" className="seo-image" />
      </div>
    </div>
  );
}

export default SEOSection;
