import React from 'react';
import './WomensAccessoriesPage.css';

const accessories = [
  { name: 'Watch', image: '/images/womenwatch.jpg', price: 1999 },
  { name: 'Bracelet', image: '/images/womenbracelet.jpg', price: 499 },
  { name: 'Shoes', image: '/images/womenshoes.jpg', price: 1299 },
];

const WomensAccessoriesPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="category-page">
      <h2>Women's Accessories</h2>
      <div className="cards">
        {accessories.map((item, idx) => (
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

export default WomensAccessoriesPage;
