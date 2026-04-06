import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart 🥃`);
  };

  return (
    <div className="product-card">
      <Link to={`/shop/${product.slug}`} className="product-card-image">
        {product.image ? (
         <img src={product.image.startsWith('http') ? product.image : `http://127.0.0.1:8000${product.image}`} alt={product.name} />
        ) : (
          <div className="product-card-placeholder">🥃</div>
        )}
        {!product.is_available && (
          <span className="out-of-stock">Out of Stock</span>
        )}
      </Link>
      <div className="product-card-body">
        <span className="product-card-category">{product.category_name}</span>
        <Link to={`/shop/${product.slug}`}>
          <h3 className="product-card-name">{product.name}</h3>
        </Link>
        <p className="product-card-price">KES {parseFloat(product.price).toLocaleString()}</p>
        <button
          className="btn-primary product-card-btn"
          onClick={handleAdd}
          disabled={!product.is_available}
        >
          {product.is_available ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;