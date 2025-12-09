import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity: 1 }));
  };

  return (
    <div className="product-card shadow-luxury border-0 rounded-4 overflow-hidden">
      
      {/* IMAGE */}
      <div className="product-img-container position-relative">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
        />

        {/* Overlay gradient */}
        <div className="product-img-overlay"></div>

        {/* Rating badge */}
        <span className="badge-rating">
          <i className="bi bi-star-fill text-warning"></i> {product.rating}
        </span>

        {/* Category badge */}
        <span className="badge-category">
          {product.category}
        </span>
      </div>

      {/* --- CONTENT --- */}
      <div className="card-body p-4">

        <Link to={`/product/${product.id}`} className="text-decoration-none">
          <h5 className="product-title mb-2">{product.name}</h5>
        </Link>

        <p className="text-muted small mb-3 product-desc">
          {product.description}
        </p>

        {/* Delivery time */}
        <div className="d-flex align-items-center text-muted mb-3">
          <i className="bi bi-clock text-warning me-2"></i>
          <small>{product.deliveryTime}</small>
        </div>

        <div className="d-flex justify-content-between align-items-center border-top pt-3">
          
          {/* Price */}
          <span className="product-price">
            {product.price} DH
          </span>

          {/* Add To Cart */}
          <button
            onClick={handleAddToCart}
            className="btn btn-luxe-cart d-flex align-items-center gap-2"
          >
            <i className="bi bi-cart-plus"></i>
            Ajouter
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
