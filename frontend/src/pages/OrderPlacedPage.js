import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { placeOrder } from "../api/api";
import "./OrderPlacedPage.css";
const OrderPlacedPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [orderDetails, setOrderDetails] = useState(null);
  const [delivery, setDelivery] = useState({
    name: "",
    contact: "",
    address: "",
    landmark: "",
  });
  const [paymentMode, setPaymentMode] = useState("COD");

  useEffect(() => {
    if (location.state?.cartItems?.length) {
      setOrderDetails({
        items: location.state.cartItems,
        total: location.state.total,
      });
    } else {
      const orders = JSON.parse(localStorage.getItem("orders")) || [];
      if (orders.length > 0) {
        const lastOrder = orders[orders.length - 1];
        setOrderDetails({
          items: lastOrder.items,
          total: lastOrder.total,
        });
      }
    }

    // Pre-fill with user info if available
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setDelivery({
        name: user.name || "",
        contact: user.contact || "",
        address: user.address || "",
        landmark: user.landmark || "",
      });
    }
  }, [location.state]);

  const handleConfirmOrder = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("⚠ Please login to place an order");
    navigate("/login");
    return;
  }

  if (!orderDetails?.items?.length) {
    alert("⚠ No items found to place order.");
    return;
  }

  if (!delivery.name || !delivery.contact || !delivery.address) {
    alert("⚠ Please fill in all required delivery details.");
    return;
  }

  try {
    const payload = {
      userId: user._id,
      items: orderDetails.items,
      total: orderDetails.total,
      delivery,
      paymentMode,
    };

    const res = await placeOrder(payload);
    if (res?.error) {
      alert("❌ Order failed: " + res.error);
    } else {
      alert("✅ Order placed successfully!");
      // 🔥 pass delivery + paymentMode as well
      navigate("/thankyou", { 
        state: { 
          orderId: res._id, 
          total: orderDetails.total, 
          delivery, 
          paymentMode 
        } 
      });
    }
  } catch (err) {
    console.error("Order API error:", err);
    alert("❌ Failed to place order. Please try again.");
  }
};


  return (
  <div className="order-container">
    <h2>Order Summary</h2>

    {!orderDetails ? (
      <p>Loading order details...</p>
    ) : (
      <>
        <div className="order-items">
          <ul>
            {orderDetails.items.map((item, idx) => (
              <li key={idx}>
                {item.name} - ₹{item.price}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="order-total">Total: ₹{orderDetails.total}</h3>

        <h3>Delivery Details</h3>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={delivery.name}
            onChange={(e) =>
              setDelivery({ ...delivery, name: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Contact Number</label>
          <input
            type="text"
            value={delivery.contact}
            onChange={(e) =>
              setDelivery({ ...delivery, contact: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Full Address</label>
          <textarea
            value={delivery.address}
            onChange={(e) =>
              setDelivery({ ...delivery, address: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Landmark</label>
          <input
            type="text"
            value={delivery.landmark}
            onChange={(e) =>
              setDelivery({ ...delivery, landmark: e.target.value })
            }
          />
        </div>

        <h3>Payment Method</h3>
        <div className="form-group">
          <select
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value)}
          >
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI</option>
            <option value="Card">Credit/Debit Card</option>
          </select>
        </div>

        <button className="confirm-btn" onClick={handleConfirmOrder}>
          Confirm Order
        </button>
      </>
    )}
  </div>
);
};

export default OrderPlacedPage;
