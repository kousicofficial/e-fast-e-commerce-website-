import React from 'react';
import './WomensDressPage.css';

const dressItems = [
  {
    id: 1,
    name: 'Saree',
    price: 899,
    image: '/images/womensaree.jpg',
  },
  {
    id: 2,
    name: 'Pants',
    price: 1099,
    image: '/images/womenpant.jpg',
  },
  
  {
    id: 3,
    name: 'Shirt',
    price: 999,
    image: '/images/womenshirt.jpg',
  },
  {
    id: 4,
    name: 'Jeans',
    price: 1299,
    image: '/images/womenjeans.jpg',
  },
  
];

const WomensDressPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="mens-dress-page">
      <h2>Women's Dress Collection</h2>
      <div className="dress-cards">
        {dressItems.map((item) => (
          <div className="dress-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WomensDressPage;
