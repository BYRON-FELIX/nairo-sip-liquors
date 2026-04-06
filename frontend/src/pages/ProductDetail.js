import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProduct, fetchProducts } from '../api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import './ProductDetail.css';

const ProductDetail = () => {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    fetchProduct(slug)
      .then(res => {
        setProduct(res.data);
        return fetchProducts({ category: res.data.category });
      })
      .then(res => {
        setRelated(res.data.filter(p => p.slug !== slug).slice(0, 4));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity}x ${product.name} added to cart 🥃`);
  };

  if (loading) return (
    <div className="detail-loading">
      <div className="detail-skeleton" />
    </div>
  );

  if (!product) return (
    <div className="detail-notfound">
      <h2>Product not found</h2>
      <Link to="/shop" className="btn-primary">Back to Shop</Link>
    </div>
  );

  return (
    <div className="detail-page">
      <div className="container">

        {/* BREADCRUMB */}
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/shop">Shop</Link>
          <span>›</span>
          <span>{product.name}</span>
        </div>

        {/* MAIN DETAIL */}
        <div className="detail-grid">

          {/* IMAGE */}
          <div className="detail-image">
            {product.image ? (
              <img
  src={product.image.startsWith('http') ? product.image : `http://127.0.0.1:8000${product.image}`}
  alt={product.name}
/>
            ) : (
              <div className="detail-placeholder">🥃</div>
            )}
          </div>

          {/* INFO */}
          <div className="detail-info">
            <span className="detail-category">{product.category_name}</span>
            <h1>{product.name}</h1>

            <div className="detail-price">
              KES {parseFloat(product.price).toLocaleString()}
            </div>

            <p className="detail-description">{product.description}</p>

            {/* STOCK */}
            <div className="detail-stock">
              {product.is_available && product.stock_quantity > 0 ? (
                <span className="in-stock">
                  ✓ In Stock ({product.stock_quantity} available)
                </span>
              ) : (
                <span className="no-stock">✗ Out of Stock</span>
              )}
            </div>

            {/* QUANTITY */}
            {product.is_available && (
              <div className="detail-quantity">
                <span>Quantity</span>
                <div className="quantity-controls">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(q => 
                    Math.min(product.stock_quantity, q + 1))}>+</button>
                </div>
              </div>
            )}

            {/* ADD TO CART */}
            <button
              className="btn-primary detail-cart-btn"
              onClick={handleAddToCart}
              disabled={!product.is_available}
            >
              {product.is_available ? 'Add to Cart 🛒' : 'Currently Unavailable'}
            </button>

            {/* DELIVERY NOTE */}
            <div className="detail-delivery">
              🚚 Free delivery on orders above <strong>KES 6,000</strong> within Nairobi & environs
            </div>

            {/* WHATSAPP ORDER */}
            <a
              href={`https://wa.me/254700000000?text=${encodeURIComponent(`Hi! I'd like to order ${product.name} (KES ${parseFloat(product.price).toLocaleString()})`)}`}
              target="_blank"
              rel="noreferrer"
              className="btn-outline detail-wa-btn"
            >
              💬 Order via WhatsApp
            </a>
          </div>

        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="related-section">
            <h2>You Might Also Like</h2>
            <div className="products-grid">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetail;