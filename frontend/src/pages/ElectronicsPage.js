import React from 'react';
import './ElectronicsPage.css';

const products = [
  { name: 'TV', image: '/images/Tv.jpg', price: 799 },
  { name: 'Sofa', image: '/images/sofa.jpg', price: 349 },
  { name: 'AC', image: '/images/AC.jpg', price: 1599 },
];

const ElectronicsPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="category-page">
      <h2>Electronics Products</h2>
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

export default ElectronicsPage;
