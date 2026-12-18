import React from 'react';    
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Register from './pages/Register';
import Login from './pages/Login';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import CartNotification from './components/cartNotification';
import Sell from './pages/sell';
import Checkout from './pages/Checkout'; 
import LaptopShop from './pages/LaptopShop';
import Search from './pages/Search';
import PaymentSuccess from './pages/PaymentSuccess';
import LaptopDetails from './pages/LaptopDetails';
import TrackOrder from './pages/TrackOrder';
import Footer from './components/Footer';
// import Contact from './components/Contact';
import Contact from './components/Contact';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import MyOrders from './pages/MyOrder';
import TermsAndConditions from './pages/Termsandcondition';
import ForgotPassword from './components/forgotPassword';
import ResetPassword from './pages/resetPassword';
import SellProduct from './components/sellProduct';
import SellerProductDetails from './components/SellerProductDetails';

const App = () => {
  return (
    <>
      <Navbar />
      <CartNotification />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/register" element={<Register />}/>
        <Route path='/laptopshop' element={<LaptopShop />} />
        <Route path="/sell" element={<Sell />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="reset-password/:token" element={<ResetPassword/>}/>
        <Route path="/product/:id" element={<ProductDetails />}/>
        <Route path="/cart" element={<Cart />}/>
        <Route path="/checkout" element={<Checkout />}/>
        <Route path='/search' element={<Search/>}/>
        <Route path='/payment-success' element={<PaymentSuccess />}/>
        <Route path='/laptopdetails/:id' element={<LaptopDetails/>}/>
        <Route path='/track-order' element={< TrackOrder/>}/>
        <Route path='/footer' element={< Footer/>}/>
        <Route path="/contact" element={<Contact />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/sell-product" element={<SellProduct />} />
        <Route path="/sell-product/:id" element={<SellerProductDetails />} />
      </Routes>
    </>
  ) 
}

export default App
