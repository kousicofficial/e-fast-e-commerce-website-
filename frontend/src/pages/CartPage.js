import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(stored);
  }, []);

  const removeItem = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, i) => i !== indexToRemove);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
  };

  const calculateTotal = () =>
    cartItems.reduce((sum, item) => sum + (item.price || 0), 0);

  const handlePlaceOrder = () => {
    // Save to orders (local only, optional)
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const newOrder = {
      id: Date.now(),
      items: cartItems,
      placedAt: new Date().toISOString(),
      total: calculateTotal(),
    };
    localStorage.setItem('orders', JSON.stringify([...orders, newOrder]));

    // Clear cart
    localStorage.removeItem('cart');
    setCartItems([]);

    // ✅ Redirect with state (ONLY ONCE)
    navigate('/order-placed', {
      state: {
        cartItems,
        total: calculateTotal(),
      },
    });
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <img src={item.image} alt={item.name} width={80} height={60} />
                <div>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>
                </div>
                <button onClick={() => removeItem(index)}>Remove</button>
              </li>
            ))}
          </ul>

          <h3>Total: ₹{calculateTotal()}</h3>
          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;
