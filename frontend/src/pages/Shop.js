import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../api';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  const location = useLocation();

  // Read category from URL e.g. /shop?category=whiskey
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category') || '';
    setSelectedCategory(cat);
  }, [location.search]);

  useEffect(() => {
    fetchCategories()
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProducts({ category: selectedCategory })
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedCategory]);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container">
          <h1>Our Spirits</h1>
          <p>Premium liquor, delivered across Nairobi</p>
        </div>
      </div>

      <div className="container shop-layout">

        {/* SIDEBAR */}
        <aside className="shop-sidebar">
          <div className="sidebar-section">
            <h4>Search</h4>
            <input
              type="text"
              placeholder="Search spirits..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="sidebar-section">
            <h4>Categories</h4>
            <ul className="category-filter">
              <li>
                <button
                  className={selectedCategory === '' ? 'active' : ''}
                  onClick={() => setSelectedCategory('')}
                >
                  All Spirits
                </button>
              </li>
              {categories.map(cat => (
                <li key={cat.id}>
                  <button
                    className={selectedCategory === cat.slug ? 'active' : ''}
                    onClick={() => setSelectedCategory(cat.slug)}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* PRODUCTS */}
        <div className="shop-products">
          <div className="shop-toolbar">
            <p className="results-count">
              {loading ? 'Loading...' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`}
            </p>
          </div>

          {loading ? (
            <div className="skeleton-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton-card" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <p>🥃</p>
              <h3>No spirits found</h3>
              <p>Try a different category or search term</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Shop;