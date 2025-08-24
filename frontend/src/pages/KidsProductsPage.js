import React from 'react';
import './KidsProductsPage.css';

const products = [
  { name: 'Soap', image: '/images/kidssoap.jpg', price: 799 },
  { name: 'Hair comb', image: '/images/kidshair.jpg', price: 349 },
  { name: 'Shampoo', image: '/images/kidsshamp.jpg', price: 1599 },
];

const KidsProductsPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="category-page">
      <h2>Kid's Products</h2>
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

export default KidsProductsPage;
