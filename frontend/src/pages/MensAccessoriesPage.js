import React from 'react';
import './MensAccessoriesPage.css';

const accessories = [
  { name: 'Watch', image: '/images/watch.jpg', price: 1999 },
  { name: 'Bracelet', image: '/images/bracelet.jpg', price: 499 },
  { name: 'Shoes', image: '/images/shoes.jpg', price: 1299 },
];

const MensAccessoriesPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="category-page">
      <h2>Men's Accessories</h2>
      <div className="cards">
        {accessories.map((item, index) => (
          <div className="card" key={index}>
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

export default MensAccessoriesPage;
