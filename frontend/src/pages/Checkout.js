import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { placeOrder, fetchDeliveryZones } from '../api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [zones, setZones] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);

  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    email: '',
    delivery_address: '',
    landmark: '',
    payment_method: 'mpesa',
    notes: '',
  });

  useEffect(() => {
    fetchDeliveryZones()
      .then(res => setZones(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleZoneSelect = (zone) => {
    setSelectedZone(zone);
  };

  // Delivery fee logic
  const isFreeDelivery = cartTotal >= 6000;
  const deliveryFee = isFreeDelivery ? 0 : (selectedZone ? parseFloat(selectedZone.fee) : 0);
  const grandTotal = cartTotal + deliveryFee;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }

    if (!form.customer_name || !form.phone || !form.delivery_address) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!isFreeDelivery && !selectedZone) {
      toast.error('Please select your delivery zone');
      return;
    }

    setLoading(true);

    const orderData = {
      ...form,
      delivery_zone: selectedZone ? selectedZone.id : null,
      delivery_fee: deliveryFee,
      total_amount: grandTotal,
      items: cartItems.map(item => ({
        product: item.id,
        quantity: item.quantity,
        unit_price: item.price,
      })),
    };

    try {
      const res = await placeOrder(orderData);
      clearCart();
      toast.success('Order placed! We will be in touch 🥃');
      navigate(`/order/${res.data.id}`);
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <p>🛒</p>
        <h2>Your cart is empty</h2>
        <button className="btn-primary" onClick={() => navigate('/shop')}>
          Go to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <div className="container">
          <h1>Checkout</h1>
          <p>Almost there — fill in your delivery details</p>
        </div>
      </div>

      <div className="container checkout-layout">

        {/* FORM */}
        <div className="checkout-form-section">
          <form onSubmit={handleSubmit}>

            <div className="form-group-title">
              <h3>Delivery Details</h3>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name <span>*</span></label>
                <input
                  type="text"
                  name="customer_name"
                  placeholder="e.g. John Kamau"
                  value={form.customer_name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number <span>*</span></label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="e.g. 0712 345 678"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address <span className="optional">(optional)</span></label>
              <input
                type="email"
                name="email"
                placeholder="e.g. john@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Delivery Address <span>*</span></label>
              <textarea
                name="delivery_address"
                placeholder="e.g. 14 Ngong Road, Kilimani, Nairobi"
                value={form.delivery_address}
                onChange={handleChange}
                rows={3}
                required
              />
            </div>

            <div className="form-group">
              <label>Nearest Landmark <span className="optional">(optional)</span></label>
              <input
                type="text"
                name="landmark"
                placeholder="e.g. Near Junction Mall, opposite KCB"
                value={form.landmark}
                onChange={handleChange}
              />
            </div>

            {/* DELIVERY ZONE */}
            <div className="form-group-title">
              <h3>Delivery Zone</h3>
            </div>

            {isFreeDelivery ? (
              <div className="free-delivery-banner">
                🎉 You qualify for <strong>FREE delivery</strong> on this order!
              </div>
            ) : (
              <div className="zone-selector">
                {zones.length === 0 ? (
                  <p className="zone-loading">Loading zones...</p>
                ) : (
                  zones.map(zone => (
                    <div
                      key={zone.id}
                      className={`zone-option ${selectedZone?.id === zone.id ? 'selected' : ''}`}
                      onClick={() => handleZoneSelect(zone)}
                    >
                      <div className="zone-info">
                        <strong>{zone.name}</strong>
                        <p>{zone.areas}</p>
                      </div>
                      <span className="zone-fee">KES {parseFloat(zone.fee).toLocaleString()}</span>
                    </div>
                  ))
                )}
                <p className="zone-note">
                  💡 Orders above <strong>KES 6,000</strong> get free delivery
                </p>
              </div>
            )}

            {/* PAYMENT */}
            <div className="form-group-title">
              <h3>Payment Method</h3>
            </div>

            <div className="payment-options">
              <label className={`payment-option ${form.payment_method === 'mpesa' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment_method"
                  value="mpesa"
                  checked={form.payment_method === 'mpesa'}
                  onChange={handleChange}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">📱</span>
                  <div>
                    <strong>M-Pesa</strong>
                    <p>Pay via M-Pesa on delivery</p>
                  </div>
                </div>
              </label>

              <label className={`payment-option ${form.payment_method === 'cash' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment_method"
                  value="cash"
                  checked={form.payment_method === 'cash'}
                  onChange={handleChange}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">💵</span>
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>Pay cash when order arrives</p>
                  </div>
                </div>
              </label>
            </div>

            <div className="form-group">
              <label>Order Notes <span className="optional">(optional)</span></label>
              <textarea
                name="notes"
                placeholder="e.g. Leave at the gate, call when nearby..."
                value={form.notes}
                onChange={handleChange}
                rows={2}
              />
            </div>

            <button
              type="submit"
              className="btn-primary submit-btn"
              disabled={loading}
            >
              {loading ? 'Placing Order...' : 'Place Order 🥃'}
            </button>

          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="order-summary">
          <h3>Order Summary</h3>

          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <div className="summary-item-info">
                  <span className="summary-item-name">{item.name}</span>
                  <span className="summary-item-qty">x{item.quantity}</span>
                </div>
                <span className="summary-item-price">
                  KES {(parseFloat(item.price) * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>KES {cartTotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span className={isFreeDelivery ? 'free-delivery' : ''}>
                {isFreeDelivery
                  ? 'FREE 🎉'
                  : selectedZone
                    ? `KES ${parseFloat(selectedZone.fee).toLocaleString()}`
                    : 'Select zone'}
              </span>
            </div>

            {!isFreeDelivery && cartTotal > 0 && (
              <p className="delivery-note">
                Add KES {(6000 - cartTotal).toLocaleString()} more for free delivery
              </p>
            )}

            {isFreeDelivery && (
              <p className="free-delivery-note">✓ You qualify for free delivery!</p>
            )}

            <div className="summary-row total-row">
              <strong>Total</strong>
              <strong className="grand-total">
                KES {grandTotal.toLocaleString()}
              </strong>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;