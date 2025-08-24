import React from 'react';
import './KitchenPage.css';

const products = [
  { name: 'Plates', image: '/images/plate.jpg', price: 799 },
  { name: 'Cup', image: '/images/cup.jpg', price: 349 },
  { name: 'Spoon', image: '/images/spoon.jpg', price: 1599 },
];

const KitchenPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="category-page">
      <h2>Kitchen Products</h2>
      <div className="cards">
        {products.map((item, idx) => (
          <div className="card" key={idx}>
            <img src={item.image} alt={item.name} width={150} height={100} />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KitchenPage;
