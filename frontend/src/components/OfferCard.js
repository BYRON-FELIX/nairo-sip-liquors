import React from 'react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './OfferCard.css';

const OfferCard = ({ offer }) => {
  const { addToCart } = useCart();

  const handleGrabDeal = () => {
    if (offer.product) {
      addToCart({
        id: offer.product,
        name: offer.product_name,
        price: offer.offer_price,
        image: offer.product_image,
      });
      toast.success(`Deal grabbed! ${offer.product_name} added 🔥`);
    }
  };

  return (
    <div className="offer-card">
      <div className="offer-card-badge">{offer.badge_label}</div>
      <div className="offer-card-body">
        <h3>{offer.title}</h3>
        {offer.product_name && (
          <p className="offer-product-name">{offer.product_name}</p>
        )}
        <div className="offer-pricing">
          <span className="offer-original">
            KES {parseFloat(offer.original_price).toLocaleString()}
          </span>
          <span className="offer-new">
            KES {parseFloat(offer.offer_price).toLocaleString()}
          </span>
          <span className="offer-percent">-{offer.discount_percent}%</span>
        </div>
        <button className="btn-primary offer-btn" onClick={handleGrabDeal}>
          Grab Deal 🔥
        </button>
      </div>
    </div>
  );
};

export default OfferCard;