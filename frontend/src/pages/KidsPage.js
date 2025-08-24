import React from "react";
import { useNavigate } from "react-router-dom";
import "./KidsPage.css";

const KidsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <h2>Kid's Zone</h2>
      <div className="cards">
        <div className="card" onClick={() => navigate("/kids-dress")}>
          <img src="/images/kids-dress.jpg" alt="Kids Dress" />
          <p>Dress</p>
        </div>
        <div className="card" onClick={() => navigate("/kids-accessories")}>
          <img src="/images/kids-accessories.jpg" alt="Kids Accessories" />
          <p>Accessories</p>
        </div>
        <div className="card" onClick={() => navigate("/kids-products")}>
          <img src="/images/kids-products.jpg" alt="Kids Products" />
          <p>Products</p>
        </div>
      </div>
    </div>
  );
};

export default KidsPage;
