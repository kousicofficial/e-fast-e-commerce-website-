// pages/PaymentPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PaymentPage.css';

const PaymentPage = () => {
  const [paymentMode, setPaymentMode] = useState('');
  const navigate = useNavigate();

  const handleProceedToPay = () => {
    if (!paymentMode) {
      alert('Please select a payment method.');
      return;
    }

    // Save to localStorage or send to backend if needed
    localStorage.setItem('paymentMode', paymentMode);

    // Redirect to Thank You page
    navigate('/thankyou');
  };

  return (
    <div className="payment-container">
      <h2>Choose Your Payment Mode</h2>
      <div className="payment-options">
        <label>
          <input
            type="radio"
            name="payment"
            value="Cash on Delivery"
            onChange={(e) => setPaymentMode(e.target.value)}
          />
          Cash on Delivery
        </label>
        <label>
          <input
            type="radio"
            name="payment"
            value="Online Payment"
            onChange={(e) => setPaymentMode(e.target.value)}
          />
          Online Payment
        </label>
      </div>
      <button onClick={handleProceedToPay}>Proceed to Pay</button>
    </div>
  );
};

export default PaymentPage;
