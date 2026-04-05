import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, fetchOffers } from '../api';
import ProductCard from '../components/ProductCard';
import OfferCard from '../components/OfferCard';
import './Home.css';

const categories = [
  { name: 'Whiskey', slug: 'whiskey', icon: '🥃' },
  { name: 'Vodka', slug: 'vodka', icon: '🍸' },
  { name: 'Gin', slug: 'gin', icon: '🌿' },
  { name: 'Rum', slug: 'rum', icon: '🍹' },
  { name: 'Wine', slug: 'wine', icon: '🍷' },
  { name: 'Beer', slug: 'beer', icon: '🍺' },
  { name: 'Tequila', slug: 'tequila', icon: '🌵' },
  { name: 'Brandy', slug: 'brandy', icon: '✨' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsRes, offersRes] = await Promise.all([
          fetchProducts({ featured: true }),
          fetchOffers(),
        ]);
        setFeatured(productsRes.data);
        setOffers(offersRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="home">

      {/* HERO */}
<section className="hero">
  <div className="hero-glow" />

  {/* Wine Bottle - Left */}
  <img
    src="/bottles/wine.svg"
    alt="Premium Wine"
    className="hero-bottle-left"
  />

  {/* Whisky Bottle - Right */}
  <img
    src="/bottles/whisky.svg"
    alt="Premium Whisky"
    className="hero-bottle-right"
  />

  <div className="container hero-content">
    <span className="hero-tag">🇰🇪 Nairobi's #1 Liquor Store</span>
    <h1>
      Nairobi's Finest,<br />
      <span>Delivered.</span>
    </h1>
    <p>
      Order premium spirits from the comfort of your home.
      Fast delivery across Nairobi and environs.
    </p>
    <div className="hero-delivery-badge">
      🚚 Free delivery on orders above <strong>KES 6,000</strong> within Nairobi & environs
    </div>
    <div className="hero-btns">
      <Link to="/shop" className="btn-primary">Shop Now</Link>
      <Link to="/offers" className="btn-outline">View Offers</Link>
    </div>
  </div>
</section>

      {/* TRUST BAR */}
      <section className="trust-bar">
        <div className="container trust-inner">
          <div className="trust-item">🚚 <span>Free Delivery for orders above KES 6,000</span></div>
          <div className="trust-item">💬 <span>WhatsApp Orders</span></div>
          <div className="trust-item">🔒 <span>Secure Checkout</span></div>
          <div className="trust-item">⭐ <span>Premium Brands</span></div>
        </div>
      </section>

      {/* OFFERS */}
      {offers.length > 0 && (
        <section className="home-section">
          <div className="container">
            <p className="section-tag">Limited Time</p>
            <h2 className="section-title">Current Offers</h2>
            <p className="section-subtitle">Sip more, spend less</p>
            <div className="offers-grid">
              {offers.map(offer => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
            <div className="section-cta">
              <Link to="/offers" className="btn-outline">See All Offers</Link>
            </div>
          </div>
        </section>
      )}

      {/* CATEGORIES */}
      <section className="home-section">
        <div className="container">
          <p className="section-tag">Browse By</p>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link
                key={cat.slug}
                to={`/shop?category=${cat.slug}`}
                className="category-card"
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="home-section">
        <div className="container">
          <p className="section-tag">Hand Picked</p>
          <h2 className="section-title">Featured Spirits</h2>
          <p className="section-subtitle">Our most loved bottles</p>
          {loading ? (
            <div className="skeleton-grid">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton-card" />
              ))}
            </div>
          ) : (
            <div className="products-grid">
              {featured.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="section-cta">
            <Link to="/shop" className="btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="about-strip">
        <div className="container about-inner">
          <div className="about-text">
            <h2>Why Nairo Sip?</h2>
            <p>
              We bring Nairobi's finest spirits straight to your door.
              Whether it's a quiet night in, a party, or a gift —
              we've got you covered with fast delivery and genuine products.
            </p>
            <Link to="/shop" className="btn-primary">Start Shopping</Link>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>500+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Premium Brands</p>
            </div>
            <div className="stat">
              <h3>24hr</h3>
              <p>Fast Delivery</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;