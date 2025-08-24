import React from 'react';
import './MensDressPage.css';

const dressItems = [
  {
    id: 1,
    name: 'Formal Shirt',
    price: 899,
    image: '/images/shirt.jpg',
  },
  {
    id: 2,
    name: 'Casual Pants',
    price: 1099,
    image: '/images/casual.jpg',
  },
  {
    id: 3,
    name: 'Tshirt',
    price: 499,
    image: '/images/tshirt.jpg',
  },
  {
    id: 4,
    name: 'Slim Fit Shirt',
    price: 999,
    image: '/images/slim.jpg',
  },
  {
    id: 5,
    name: 'Jeans',
    price: 1299,
    image: '/images/jeans.jpg',
  },
  {
    id: 6,
    name: 'Boxers (3 pack)',
    price: 599,
    image: '/images/boxer.jpg',
  },
];

const MensDressPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="mens-dress-page">
      <h2>Men's Dress Collection</h2>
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

export default MensDressPage;
