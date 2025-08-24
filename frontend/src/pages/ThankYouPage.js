import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ThankYouPage.css";

const ThankYouPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get order details from navigation state
  const { orderId, total, delivery = {}, paymentMode } = location.state || {};

  return (
    <div className="thankyou-container">
      <h2>🎉 Thank You for Your Order!</h2>

      {orderId ? (
        <div className="order-details">
          <p><strong>Order ID:</strong> {orderId}</p>
          <p><strong>Total:</strong> ₹{total}</p>

          <h3>📦 Delivery Details</h3>
          <p><strong>Name:</strong> {delivery.name || "N/A"}</p>
          <p><strong>Contact:</strong> {delivery.contact || "N/A"}</p>
          <p><strong>Address:</strong> {delivery.address || "N/A"}</p>
          <p><strong>Landmark:</strong> {delivery.landmark || "N/A"}</p>

          <h3>💳 Payment Method</h3>
          <p>{paymentMode || "N/A"}</p>
        </div>
      ) : (
        <div className="order-details">
          <h3>📦 Delivery Details</h3>
          <p><strong>Name:</strong> N/A</p>
          <p><strong>Contact:</strong> N/A</p>
          <p><strong>Address:</strong> N/A</p>
          <p><strong>Landmark:</strong> N/A</p>

          <h3>💳 Payment Method</h3>
          <p>N/A</p>
        </div>
      )}

      <button className="back-btn" onClick={() => navigate("/")}>
        Continue Shopping
      </button>
    </div>
  );
};

export default ThankYouPage;
