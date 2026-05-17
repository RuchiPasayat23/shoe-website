import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Shop.css';

function Shop({ addToCart }) {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');

  const products = [
    { id: 1, name: 'Classic White Sneaker', price: 89.99, category: 'sneakers', image: '👟', rating: 4.5, reviews: 128 },
    { id: 2, name: 'Black Leather Oxford', price: 129.99, category: 'formal', image: '👞', rating: 4.8, reviews: 95 },
    { id: 3, name: 'Red High Heel', price: 109.99, category: 'heels', image: '👠', rating: 4.3, reviews: 67 },
    { id: 4, name: 'Waterproof Boot', price: 149.99, category: 'boots', image: '🥾', rating: 4.6, reviews: 112 },
    { id: 5, name: 'Air Max Sneaker', price: 119.99, category: 'sneakers', image: '👟', rating: 4.7, reviews: 234 },
    { id: 6, name: 'Brown Loafer', price: 99.99, category: 'formal', image: '👞', rating: 4.4, reviews: 78 },
    { id: 7, name: 'Silver Heels', price: 119.99, category: 'heels', image: '👠', rating: 4.5, reviews: 89 },
    { id: 8, name: 'Winter Snow Boot', price: 159.99, category: 'boots', image: '🥾', rating: 4.9, reviews: 156 },
    { id: 9, name: 'Casual Canvas Shoe', price: 79.99, category: 'sneakers', image: '👟', rating: 4.2, reviews: 102 },
    { id: 10, name: 'Designer Dress Shoe', price: 199.99, category: 'formal', image: '👞', rating: 4.9, reviews: 145 },
    { id: 11, name: 'Gold Party Heel', price: 139.99, category: 'heels', image: '👠', rating: 4.6, reviews: 98 },
    { id: 12, name: 'Hiking Boot', price: 169.99, category: 'boots', image: '🥾', rating: 4.8, reviews: 201 },
  ];

  let filteredProducts = products;
  if (filter !== 'all') {
    filteredProducts = products.filter(p => p.category === filter);
  }

  if (sortBy === 'price-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="shop">
      <h1>Our Collection</h1>
      
      <div className="shop-controls">
        <div className="filters">
          <label>Filter by Category:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="sneakers">Sneakers</option>
            <option value="formal">Formal</option>
            <option value="heels">Heels</option>
            <option value="boots">Boots</option>
          </select>
        </div>

        <div className="sort">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="popularity">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <Link to={`/product/${product.id}`} className="product-link">
              <div className="product-image">{product.image}</div>
              <h3>{product.name}</h3>
              <div className="product-rating">
                ⭐ {product.rating} ({product.reviews} reviews)
              </div>
              <p className="product-price">${product.price}</p>
            </Link>
            <button 
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;