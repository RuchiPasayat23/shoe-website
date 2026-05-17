import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShoeHub</h1>
          <p>Discover the perfect pair of shoes for every occasion</p>
          <Link to="/shop" className="cta-button">Start Shopping</Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">↩️</div>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⭐</div>
          <h3>Premium Quality</h3>
          <p>Best brands available</p>
        </div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-card">
            <div className="category-image">👟</div>
            <h3>Sneakers</h3>
          </div>
          <div className="category-card">
            <div className="category-image">👞</div>
            <h3>Formal</h3>
          </div>
          <div className="category-card">
            <div className="category-image">👠</div>
            <h3>Heels</h3>
          </div>
          <div className="category-card">
            <div className="category-image">🥾</div>
            <h3>Boots</h3>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;