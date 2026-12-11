import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./Landing Page/Home/Homepage";
import Signup from "./Landing Page/Signup/Signup";
import AboutPage from "./Landing Page/about/AboutPage";
import ProductPage from "./Landing Page/Products/ProductsPage";
import PricingPage from "./Landing Page/pricing/PricingPage";
import SupportPage from "./Landing Page/support/SupportPage";

import NotFound from "./Landing Page/NotFound";
import Navbar from "./Landing Page/Navbar";
import Footer from "./Landing Page/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
