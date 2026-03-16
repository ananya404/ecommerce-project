import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Checkout.css';

const Checkout = () => {
  const { cart, total, dispatch } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', pincode: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (cart.length === 0) {
    navigate('/');
    return null;
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.name || !form.address || !form.city || !form.pincode) {
      setError('Please fill in all required fields.'); return;
    }
    setLoading(true); setError('');
    try {
      const { data } = await axios.post('/api/orders', {
        items: cart,
        customerName: form.name,
        address: `${form.address}, ${form.city} - ${form.pincode}`
      });
      dispatch({ type: 'CLEAR_CART' });
      navigate(`/order-success/${data.id}`);
    } catch {
      setError('Order failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1 className="page-title fade-up">Checkout</h1>
      <div className="checkout-layout">
        {/* Form */}
        <div className="checkout-form fade-up-1">
          <div className="form-section">
            <h3>Delivery Information</h3>
            <div className="divider" />
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input placeholder="John Doe" value={form.name} onChange={e => set('name', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label>Address *</label>
              <input placeholder="Street, Area" value={form.address} onChange={e => set('address', e.target.value)} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input placeholder="Chennai" value={form.city} onChange={e => set('city', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input placeholder="600001" value={form.pincode} onChange={e => set('pincode', e.target.value)} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Payment</h3>
            <div className="divider" />
            <div className="payment-mock">
              <div className="payment-icon">💳</div>
              <div>
                <p style={{ fontWeight: 500 }}>Cash on Delivery</p>
                <p style={{ fontSize: 13, color: 'var(--text2)' }}>Pay when your order arrives</p>
              </div>
              <div className="payment-check">✓</div>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="btn btn-primary btn-full btn-lg"
            onClick={handleSubmit} disabled={loading}>
            {loading ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}
          </button>
        </div>

        {/* Order review */}
        <div className="checkout-review fade-up-2">
          <h3>Your Items ({cart.length})</h3>
          <div className="divider" />
          {cart.map(item => (
            <div key={item.id} className="review-item">
              <img src={item.image} alt={item.name} />
              <div className="review-info">
                <p className="review-name">{item.name}</p>
                <p className="review-qty">Qty: {item.quantity}</p>
              </div>
              <span className="review-price">₹{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="divider" />
          <div className="review-total">
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
