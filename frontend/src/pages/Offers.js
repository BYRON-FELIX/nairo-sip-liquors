import React, { useEffect, useState } from 'react';
import { fetchOffers } from '../api';
import OfferCard from '../components/OfferCard';
import './Offers.css';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers()
      .then(res => {
        setOffers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="offers-page">
      <div className="offers-header">
        <div className="container">
          <span className="section-tag">Limited Time</span>
          <h1>Nairo Sip Deals</h1>
          <p>Sip more, spend less — grab these deals before they're gone</p>
        </div>
      </div>

      <div className="container offers-body">
        {loading ? (
          <div className="offers-grid">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton-card" style={{height: '220px'}} />
            ))}
          </div>
        ) : offers.length === 0 ? (
          <div className="empty-state">
            <p>🥃</p>
            <h3>No active offers right now</h3>
            <p>Check back soon — deals drop every week!</p>
          </div>
        ) : (
          <div className="offers-grid">
            {offers.map(offer => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Offers;