
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MenPage.css";

const MenPage = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <h2>Men's Zone</h2>
      <div className="cards">
        <div className="card" onClick={() => navigate("/mens-dress")}>
          <img src="/images/mens-dress.jpg" alt="Mens Dress" />
          <p>Dress</p>
        </div>
        <div className="card" onClick={() => navigate("/mens-accessories")}>
          <img src="/images/mens-accessories.jpg" alt="Mens Accessories" />
          <p>Accessories</p>
        </div>
        <div className="card" onClick={() => navigate("/mens-products")}>
          <img src="/images/mens-products.jpg" alt="Mens Products" />
          <p>Products</p>
        </div>
      </div>
    </div>
  );
};

export default MenPage;
