import React from 'react';
import './KidsDressPage.css';

const dressItems = [
  {
    id: 1,
    name: 'Shirt',
    price: 899,
    image: '/images/kidsshirt.jpg',
  },
  {
    id: 2,
    name: 'Pants',
    price: 1099,
    image: '/images/kidspant.jpg',
  },
  {
    id: 3,
    name: 'Tshit',
    price: 499,
    image: '/images/kidstshirt.jpg',
  },
  {
    id: 4,
    name: 'suits',
    price: 999,
    image: '/images/kidssuits.jpg',
  },
  {
    id: 5,
    name: 'Jeans',
    price: 1299,
    image: '/images/kidsjeans.jpg',
  },
 
];

const KidsDressPage = () => {
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item.name} added to cart.`);
  };

  return (
    <div className="mens-dress-page">
      <h2>Kid's Dress Collection</h2>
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

export default KidsDressPage;
