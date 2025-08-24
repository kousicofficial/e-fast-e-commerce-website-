import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import OrderPlacedPage from './pages/OrderPlacedPage';
import PaymentPage from './pages/PaymentPage';
import ThankYouPage from './pages/ThankYouPage';
import MenPage from './pages/MenPage'
import MensDressPage from './pages/MensDressPage';
import MensAccessoriesPage from './pages/MensAccessoriesPage';
import MensProductsPage from './pages/MensProductsPage';
import WomensPage from './pages/WomensPage';
import KidsPage from './pages/KidsPage';
import AppliancesPage from './pages/AppliancesPage';
import WomensDressPage from './pages/WomensDressPage';
import WomensAccessoriesPage from './pages/WomensAccessoriesPage';
import WomensProductsPage from './pages/WomensProductsPage';
import KidsDressPage from './pages/KidsDressPage';
import KidsAccessoriesPage from './pages/KidsAccessoriesPage';
import KidsProductsPage from './pages/KidsProductsPage';
import KitchenPage from './pages/KitchenPage';
import ElectronicsPage from './pages/ElectronicsPage';
import DecorationPage from './pages/DecorationPage';

function App() {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

 useEffect(() => {
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  } catch (err) {
    console.error("❌ Failed to parse user from localStorage:", err);
    setUser(null);
    localStorage.removeItem("user"); // clear invalid data
  }
}, []);

 
  const handleAddToCart = (item) => {
    const updated = [...cartItems, item];
    setCartItems(updated);
    setTotal(updated.reduce((sum, i) => sum + i.price, 0));
  };

  const handleRemoveFromCart = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
    setTotal(updated.reduce((sum, i) => sum + i.price, 0));
  };

  const getUser=()=>{
    fetch("/api/user")
    .then(res=>res.json())
    .then(json=>console.log(json))
  }

  useEffect(()=>{
    getUser()
  },[])

  return (
    <Router>
      <Navbar cartCount={cartItems.length} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage setUser={setUser} />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/profile" element={<ProfilePage user={user} />} />
        <Route path="/cart" element={
          <CartPage
            cartItems={cartItems}
            total={total}
            removeFromCart={handleRemoveFromCart}
          />
        } />
        <Route path="/order-placed" element={
          <OrderPlacedPage
            user={user}
            cartItems={cartItems}
            total={total}
          />
        } />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/thankyou" element={<ThankYouPage />} />

        {/* Men category subpages */}
        <Route path="/men" element={<MenPage addToCart={handleAddToCart} />} />
        <Route path="/mens-dress" element={<MensDressPage addToCart={handleAddToCart} />} />
        <Route path="/mens-accessories" element={<MensAccessoriesPage addToCart={handleAddToCart} />} />
        <Route path="/mens-products" element={<MensProductsPage addToCart={handleAddToCart} />} />

        {/* Other categories */}
        <Route path="/women" element={<WomensPage addToCart={handleAddToCart} />} />
        <Route path="/womens-dress" element={<WomensDressPage addToCart={handleAddToCart} />} />
        <Route path="/womens-accessories" element={<WomensAccessoriesPage addToCart={handleAddToCart} />} />
        <Route path="/womens-products" element={<WomensProductsPage addToCart={handleAddToCart} />} />
        <Route path="/kids" element={<KidsPage addToCart={handleAddToCart} />} />
        <Route path="/kids-dress" element={<KidsDressPage addToCart={handleAddToCart} />} />
        <Route path="/kids-accessories" element={<KidsAccessoriesPage addToCart={handleAddToCart} />} />
        <Route path="/kids-products" element={<KidsProductsPage addToCart={handleAddToCart} />} />
        <Route path="/appliances" element={<AppliancesPage addToCart={handleAddToCart} />} />
        <Route path="/kitchen" element={<KitchenPage addToCart={handleAddToCart} />} />
        <Route path="/electronics" element={<ElectronicsPage addToCart={handleAddToCart} />} />
        <Route path="/decoration" element={<DecorationPage addToCart={handleAddToCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
