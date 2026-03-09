import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Home/Header";
import Hero from "./components/Home/Hero";
import Benefits from "./components/Home/Benefits";
import Products from "./components/Product/Products";
import Contacts from "./components/Contacts/Contacts";
import RecentProducts from "./components/Product/RecentProducts";
import New from "./components/New/New";
import Blog from "./components/Service/Blog";
import About from "./components/About/About";
import Avantage from "./components/Avantage/Avantage";
import Footer from "./components/Footer/Footer";
import ScrollToAnchor from "./components/Scroll/scroll";

import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import ProductsCrud from "./admin/ProductsCrud";

import "./App.css";

export default function App() {
  const [searchTerm, setSearchTerm] = useState(null);
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const clearSearch = () => {
    setSearchTerm(null);
  };
  return (
    <Routes>
      {/* SITE PUBLIC */}
      <Route
        path="/"
        element={
          <>
            <Header
              onSearch={handleSearch}
            />
            <ScrollToAnchor />
            <Hero />
            <Benefits />
            <New />
            <RecentProducts />
            <Blog />
            <About />
            <Avantage />
            <Footer />
          </>
        }
      />

      {/* NOUVELLE PAGE PRODUITS COMPLÈTE */}
      <Route
        path="/prod"
        element={
          <>
            <Header onSearch={handleSearch} />
            <ScrollToAnchor />
            <Products
              searchTerm={searchTerm}
              onClearSearch={clearSearch}
            />
            <Footer />
          </>
        }
      />

      <Route
        path="/contacts"
        element={
          <>
            <Header onSearch={handleSearch} />
            <ScrollToAnchor />
            <Contacts />
            <Footer />
          </>
        }
      />

      {/* LOGIN ADMIN */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* ESPACE ADMIN */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="products" element={<ProductsCrud />} />
      </Route>
    </Routes>
  );
}
