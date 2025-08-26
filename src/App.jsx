import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../src/Component/Collection/Category.css';
import '../src/Component/Category/Collection.css';
import '../src/Component/Collection_One/Collection1.css';
import '../src/Component/Offer/Offer.css';
import '../src/Component/Policy/Policy.css';
import '../src/Component/Footer/Footer.css';
import '../src/Component/Subscribe/Subscribe.css';
import '../src/Component/Banner1/Banner1.css';
import '../src/Component/Banner2/Banner2.css';
import '../src/Component/Banner/Banner.css';
import '../src/Component/Navigation/Navigation.css';

import Navigation from './Component/Navigation/Navigation';
import Banner from './Component/Banner/Banner';
import Collection from './Component/Category/Collection';
import Category from './Component/Collection/Category';
import ProductGrid from './Component/Products/ProductGrid';
import ProductGrid1 from './Component/Products/ProductGrid1';
import Banner1 from './Component/Banner1/Banner1';
import Collection1 from './Component/Collection_One/Collection1';
import Banner2 from './Component/Banner2/Banner2';
import Offer from './Component/Offer/Offer';
import Footer from './Component/Footer/Footer';
import Policy from './Component/Policy/Policy';
import Subscribe from './Component/Subscribe/Subscribe';

import Search from './Component/Pages/Search';
import AllProduct from './Component/Products/AllProduct';
import User from './Component/Pages/User';
import Wishlist from './Component/Pages/Wishlist';
import Cart from './Component/Pages/Cart';

const HomePage = () => {
  return (
    <>
      <Navigation />
      <Banner />
      <Collection />
      <Category />
      <ProductGrid />
      <ProductGrid1 />
      <Banner1 />
      <Collection1 />
      <Banner2 />
      <Offer />
      <Policy />
      <Subscribe />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/all-products" element={<AllProduct/>} />
        <Route path="/search" element={<Search/>} />
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/profile" element={<User/>} />
      </Routes>
    </Router>
  );
};

export default App;
