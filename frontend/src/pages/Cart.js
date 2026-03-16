import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cart, dispatch, total } = useCart();
  const navigate = useNavigate();

  const update = (id, qty) => {
    if (qty < 1) { dispatch({ type: 'REMOVE_ITEM', payload: id }); return; }
    dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  };

  if (cart.length === 0) return (
    <div className="cart-page">
      <div className="empty-state fade-up">
        <div className="icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some products to get started</p>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/')}>Browse Products</button>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      <h1 className="page-title fade-up">Shopping Cart</h1>
      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items fade-up-1">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <span className="badge badge-accent">{item.category}</span>
              </div>
              <div className="cart-item-controls">
                <button className="qty-btn" onClick={() => update(item.id, item.quantity - 1)}>−</button>
                <span className="qty-val">{item.quantity}</span>
                <button className="qty-btn" onClick={() => update(item.id, item.quantity + 1)}>+</button>
              </div>
              <div className="cart-item-price">₹{(item.price * item.quantity).toLocaleString()}</div>
              <button className="remove-btn" onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}>✕</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary fade-up-2">
          <h3>Order Summary</h3>
          <div className="divider" />
          {cart.map(item => (
            <div key={item.id} className="summary-line">
              <span>{item.name} × {item.quantity}</span>
              <span>₹{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="divider" />
          <div className="summary-total">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: 20 }}
            onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <button className="btn btn-ghost btn-full" style={{ marginTop: 10 }}
            onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
