import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Orders.css';

const statusStep = { 'Placed': 0, 'Shipped': 1, 'Delivered': 2 };
const statusSteps = ['Placed', 'Shipped', 'Delivered'];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders');
      setOrders(data);
      if (selected) {
        const updated = data.find(o => o.id === selected.id);
        if (updated) setSelected(updated);
      }
    } catch { /* silent */ }
    finally { setLoading(false); }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  if (orders.length === 0) return (
    <div className="orders-page">
      <div className="empty-state fade-up">
        <div className="icon">📦</div>
        <h3>No orders yet</h3>
        <p>Your order history will appear here</p>
      </div>
    </div>
  );

  return (
    <div className="orders-page">
      <h1 className="page-title fade-up">Order History</h1>

      <div className="orders-layout">
        {/* Order List */}
        <div className="order-list fade-up-1">
          {orders.map(order => (
            <div
              key={order.id}
              className={`order-card ${selected?.id === order.id ? 'active' : ''}`}
              onClick={() => setSelected(order)}
            >
              <div className="order-card-head">
                <span className="order-card-id">#{order.id}</span>
                <span className={`badge ${order.status === 'Delivered' ? 'badge-success' : order.status === 'Shipped' ? 'badge-accent' : 'badge-info'}`}>
                  {order.status}
                </span>
              </div>
              <p className="order-card-name">{order.customerName}</p>
              <div className="order-card-foot">
                <span>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
                <span className="order-card-total">₹{order.total.toLocaleString()}</span>
              </div>
              <p className="order-card-date">{new Date(order.placedAt).toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Order Detail */}
        {selected ? (
          <div className="order-detail fade-up-2">
            <div className="detail-header">
              <div>
                <h3>Order #{selected.id}</h3>
                <p className="detail-date">{new Date(selected.placedAt).toLocaleString()}</p>
              </div>
              <span className={`badge ${selected.status === 'Delivered' ? 'badge-success' : selected.status === 'Shipped' ? 'badge-accent' : 'badge-info'}`} style={{ fontSize: 13 }}>
                {selected.status}
              </span>
            </div>

            {/* Tracker */}
            <div className="tracker">
              {statusSteps.map((s, i) => {
                const done = i <= statusStep[selected.status];
                const current = i === statusStep[selected.status];
                return (
                  <div key={s} className="tracker-step">
                    <div className={`tracker-dot ${done ? 'done' : ''} ${current ? 'current' : ''}`}>
                      {done && !current ? '✓' : i + 1}
                    </div>
                    {i < 2 && <div className={`tracker-line ${i < statusStep[selected.status] ? 'done' : ''}`} />}
                    <span className={`tracker-label ${current ? 'active' : done ? 'done' : ''}`}>{s}</span>
                  </div>
                );
              })}
            </div>

            <div className="divider" />

            {/* Delivery info */}
            <div className="detail-section">
              <h4>Delivery Address</h4>
              <p>{selected.address}</p>
            </div>

            <div className="detail-section">
              <h4>Items Ordered</h4>
              {selected.items.map(item => (
                <div key={item.id} className="detail-item">
                  <img src={item.image} alt={item.name} />
                  <div className="detail-item-info">
                    <p>{item.name}</p>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <span className="detail-item-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="divider" />
            <div className="detail-total">
              <span>Order Total</span>
              <span>₹{selected.total.toLocaleString()}</span>
            </div>
          </div>
        ) : (
          <div className="detail-placeholder">
            <span>📋</span>
            <p>Select an order to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
