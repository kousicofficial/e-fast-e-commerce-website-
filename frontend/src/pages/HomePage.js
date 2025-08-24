// src/pages/HomePage.js
import React from 'react';
import './HomePage.css';

const slidesData = {
  mens: [
    { id: 1, src: '/images/men1.jpg' },
    { id: 2, src: '/images/men2.jpg' },
    { id: 3, src: '/images/men3.jpg' }
  ],
  womens: [
    { id: 1, src: '/images/women1.jpg' },
    { id: 2, src: '/images/women2.jpg' },
    { id: 3, src: '/images/women3.jpg' }
  ],
  kids: [
    { id: 1, src: '/images/kids1.jpg' },
    { id: 2, src: '/images/kids2.jpg' },
    { id: 3, src: '/images/kids3.jpg' }
  ],
  appliances: [
    { id: 1, src: '/images/appliance1.jpg' },
    { id: 2, src: '/images/appliance2.jpg' },
    { id: 3, src: '/images/appliance3.jpg' }
  ]
};

const Carousel = ({ title, slides }) => (
  <>
    <h2 className="section-title">{title}</h2>
    <div className="carousel-wrapper">
      <div className="carousel-container">
        {slides.map(slide => (
          <div key={slide.id} className="carousel-slide">
            <img src={slide.src} alt={`${title} ${slide.id}`} />
          </div>
        ))}
      </div>
    </div>
  </>
);

const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Welcome to E-Fast</h1>

      <Carousel title="LET'S EXPLORE MEN'S NATION" slides={slidesData.mens} />
      <Carousel title="LETS'S EXPLORE WOMEN'S WORLD" slides={slidesData.womens} />
      <Carousel title="LET'S EXPLORE KID'S JOY" slides={slidesData.kids} />
      <Carousel title="LET'S MAKE OUR HOME" slides={slidesData.appliances} />

      <footer>
        <p>Disclaimer: This website is for demo purposes only. Product images are placeholders.</p>
      </footer>
    </div>
  );
};

export default HomePage;
