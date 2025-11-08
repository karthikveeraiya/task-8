import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../App';
import { Star, Truck, Shield, RefreshCw } from 'lucide-react';

function Home() {
  const { products } = useApp();

  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to EcoShop</h1>
            <p>Discover eco-friendly products that make a difference. Shop sustainably and support our planet.</p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">Shop Now</Link>
              <Link to="/about" className="btn btn-outline">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="text-center">Why Choose EcoShop?</h2>
          <div className="grid grid-4">
            <div className="feature-card">
              <div className="feature-icon">
                <Truck size={40} />
              </div>
              <h4>Free Shipping</h4>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={40} />
              </div>
              <h4>Quality Guarantee</h4>
              <p>100% satisfaction guarantee</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <RefreshCw size={40} />
              </div>
              <h4>Sustainable</h4>
              <p>Eco-friendly products only</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Star size={40} />
              </div>
              <h4>Premium Quality</h4>
              <p>Handpicked premium products</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="flex-between mb-4">
            <h2>Featured Products</h2>
            <Link to="/products" className="btn btn-outline">View All</Link>
          </div>
          <div className="grid grid-3">
            {featuredProducts.map(product => (
              <div key={product.id} className="card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {product.originalPrice && (
                    <div className="discount-badge">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>
                <div className="card-body">
                  <h4 className="product-title">{product.name}</h4>
                  <div className="product-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          fill={i < Math.floor(product.rating) ? '#f39c12' : 'none'}
                          color={i < Math.floor(product.rating) ? '#f39c12' : '#ddd'}
                        />
                      ))}
                    </div>
                    <span className="rating-text">({product.reviews})</span>
                  </div>
                  <div className="product-price">
                    <span className="current-price">${product.price}</span>
                    {product.originalPrice && (
                      <span className="original-price">${product.originalPrice}</span>
                    )}
                  </div>
                  <Link to={`/products/${product.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container text-center">
          <h2>Ready to Make a Difference?</h2>
          <p>Join thousands of customers who choose sustainable shopping</p>
          <Link to="/register" className="btn btn-success">Get Started Today</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
