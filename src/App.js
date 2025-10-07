import React from "react";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import ProductCategories from "./components/ProductCategories";
import FeaturedProducts from "./components/FeaturedProducts";
import SEOSection from "./components/SEOSection";
import PromoBanner from "./components/PromoBanner";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />
      <HeroBanner />
      <ProductCategories />
      <FeaturedProducts />
      <SEOSection />
      <PromoBanner />
      <Footer />
    </div>
  );
}

export default App;
