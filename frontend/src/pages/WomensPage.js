import React from "react";
import { useNavigate } from "react-router-dom";
import "./WomensPage.css";

const WomensPage = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <h2>Women's Zone</h2>
      <div className="cards">
        <div className="card" onClick={() => navigate("/womens-dress")}>
          <img src="/images/womens-dress.jpg" alt="Womens Dress" />
          <p>Dress</p>
        </div>
        <div className="card" onClick={() => navigate("/womens-accessories")}>
          <img src="/images/womens-accessories.jpg" alt="Womens Accessories" />
          <p>Accessories</p>
        </div>
        <div className="card" onClick={() => navigate("/womens-products")}>
          <img src="/images/womens-products.jpg" alt="Womens Products" />
          <p>Products</p>
        </div>
      </div>
    </div>
  );
};

export default WomensPage;
