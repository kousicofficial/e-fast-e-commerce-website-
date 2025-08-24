import React from 'react';
import './KidsAccessoriesPage.css';

const accessories = [
  { name: 'Watch', image: '/images/kidswatch.jpg', price: 1999 },
  { name: 'Bracelet', image: '/images/kidsbracelet.jpg', price: 499 },
  { name: 'Shoes', image: '/images/kidsshoes.jpg', price: 1299 },
  { name: 'Pencil', image: '/images/kidspencil.jpg', price: 1299 },
  { name: 'Colors', image: '/images/kidscolor.jpg', price: 1299 },
  ];

const KidssAccessoriesPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="category-page">
      <h2>Kids's Accessories</h2>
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

export default KidssAccessoriesPage;
