import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrder } from '../api';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder(id)
      .then(res => {
        setOrder(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="confirm-loading">
      <div className="confirm-skeleton" />
    </div>
  );

  if (!order) return (
    <div className="confirm-notfound">
      <h2>Order not found</h2>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );

  return (
    <div className="confirm-page">
      <div className="container confirm-inner">

        {/* SUCCESS ICON */}
        <div className="confirm-icon">🥃</div>

        <h1>Asante, {order.customer_name.split(' ')[0]}!</h1>
        <p className="confirm-subtitle">
          Your order has been placed successfully.
          We'll contact you on <strong>{order.phone}</strong> to confirm delivery.
        </p>

        {/* ORDER DETAILS */}
        <div className="confirm-card">
          <div className="confirm-card-header">
            <span>Order #{order.id}</span>
            <span className="confirm-status">{order.status}</span>
          </div>

          <div className="confirm-items">
            {order.items.map((item, i) => (
              <div key={i} className="confirm-item">
                <span>{item.quantity}x Product #{item.product}</span>
                <span>KES {(parseFloat(item.unit_price) * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="confirm-total">
            <strong>Total Paid</strong>
            <strong className="confirm-total-amount">
              KES {parseFloat(order.total_amount).toLocaleString()}
            </strong>
          </div>

          <div className="confirm-delivery">
            <p>📍 <span>{order.delivery_address}</span></p>
            {order.landmark && <p>🗺 <span>{order.landmark}</span></p>}
            <p>💳 <span>{order.payment_method === 'mpesa' ? 'M-Pesa' : 'Cash on Delivery'}</span></p>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="confirm-actions">
          <a
            href={`https://wa.me/254700000000?text=Hi! I'd like to track my order #${order.id}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            💬 Track Order on WhatsApp
          </a>
          <Link to="/shop" className="btn-outline">
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmation;