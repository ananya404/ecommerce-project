import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="success-page">
      <div className="success-card fade-up">
        <div className="success-icon">✓</div>
        <h1>Order Placed!</h1>
        <p>Your order has been successfully placed and is being processed.</p>
        <div className="order-id-box">
          <span className="order-id-label">Order ID</span>
          <span className="order-id-val">#{id}</span>
        </div>
        <p className="success-note">Save your order ID to track your order status.</p>
        <div className="success-actions">
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/orders')}>Track Orders</button>
          <button className="btn btn-ghost" onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
