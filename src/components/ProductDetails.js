import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import productsData from '../data/products.json';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    const p = productsData.find(x => x.id === parseInt(id));
    setProduct(p);
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
  };

  if (!product) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="product-backdrop" onClick={() => navigate(-1)}></div>

      <div className="product-modal-container">
        <div className="product-modal" onClick={(e) => e.stopPropagation()}>

          {/* Close Button */}
          <button className="product-close-btn" onClick={() => navigate(-1)}>
            ✕
          </button>

          {/* Product Image */}
          <div className="product-image-wrapper">
            <img src={product.image} alt={product.name} className="product-image" />

            <div className="product-image-gradient"></div>

            <span className="product-category">{product.category}</span>

            <div className="product-rating">
              ⭐ {product.rating}
            </div>
          </div>

          {/* Product Content */}
          <div className="product-content p-4 p-md-5">

            {/* Title + Price */}
            <div className="d-flex justify-content-between align-items-start mb-4">
              <div>
                <h2 className="product-title">{product.name}</h2>
                <div className="text-muted">
                  ⏱ {product.deliveryTime}
                </div>
              </div>

              <h2 className="product-price">
                {product.price.toFixed(2)}€
              </h2>
            </div>

            {/* Description */}
            <h5 className="fw-bold">Description</h5>
            <p className="text-muted mb-4">{product.description}</p>

            {/* Quantity */}
            <div className="product-quantity-box mb-4">
              <span className="fw-bold">Quantité :</span>
              <div className="quantity-controls">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >−</button>

                <span className="qty-number">{quantity}</span>

                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >+</button>
              </div>
            </div>

            {/* Total */}
            <div className="product-total-box mb-4">
              <span>Total</span>
              <span className="product-total">
                {(product.price * quantity).toFixed(2)}€
              </span>
            </div>

            {/* Add to cart */}
            <button
              className="btn btn-lg w-100 product-add-btn"
              onClick={() => {
                handleAddToCart();
                navigate(-1);
              }}
            >
              🛒 Ajouter au Panier
            </button>

          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
