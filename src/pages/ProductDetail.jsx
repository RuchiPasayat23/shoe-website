import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');

  const products = {
    1: { id: 1, name: 'Classic White Sneaker', price: 89.99, category: 'sneakers', image: '👟', rating: 4.5, reviews: 128, description: 'Timeless white sneaker perfect for any occasion. Comfortable and stylish.', sizes: ['XS', 'S', 'M', 'L', 'XL'] },
    2: { id: 2, name: 'Black Leather Oxford', price: 129.99, category: 'formal', image: '👞', rating: 4.8, reviews: 95, description: 'Premium leather oxford shoe for formal occasions.', sizes: ['S', 'M', 'L', 'XL'] },
  };

  const product = products[id] || products[1];

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    navigate('/cart');
  };

  return (
    <div className="product-detail">
      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
      
      <div className="product-detail-container">
        <div className="product-image-large">{product.image}</div>
        
        <div className="product-info">
          <h1>{product.name}</h1>
          <div className="rating">⭐ {product.rating} ({product.reviews} reviews)</div>
          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>

          <div className="options">
            <div className="size-selector">
              <label>Size:</label>
              <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                {product.sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="quantity-selector">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <button className="add-to-cart-btn large" onClick={handleAddToCart}>Add to Cart</button>
          <button className="wishlist-btn">♡ Add to Wishlist</button>

          <div className="shipping-info">
            <p>✓ Free shipping on orders over $50</p>
            <p>✓ 30-day money-back guarantee</p>
            <p>✓ Free returns</p>
          </div>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        <div className="review">
          <div className="review-header">
            <strong>John Doe</strong> - ⭐⭐⭐⭐⭐
          </div>
          <p>"Excellent quality and very comfortable!"</p>
        </div>
        <div className="review">
          <div className="review-header">
            <strong>Jane Smith</strong> - ⭐⭐⭐⭐
          </div>
          <p>"Great shoe, fit is perfect!"</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;