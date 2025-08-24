import React from "react";
import { useNavigate } from "react-router-dom";
import "./AppliancesPage.css";

const AppliancesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="category-page">
      <h2>Home Zone</h2>
      <div className="cards">
        <div className="card" onClick={() => navigate("/kitchen")}>
          <img src="/images/kitchen.jpg" alt="Kitchen" />
          <p>Kitchen</p>
        </div>
        <div className="card" onClick={() => navigate("/electronics")}>
          <img src="/images/electronics.jpg" alt="Electronics" />
          <p>Electronics</p>
        </div>
        <div className="card" onClick={() => navigate("/decoration")}>
          <img src="/images/decoration.jpg" alt="Decoration" />
          <p>Decoration</p>
        </div>
      </div>
    </div>
  );
};

export default AppliancesPage;
