import React, { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import './App.css';

// Context for global state management
export const AppContext = createContext();

export const useApp = () => useContext(AppContext);

function App() {
  // User authentication state
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Products state (mock data)
  const [products] = useState([
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      price: 99.99,
      originalPrice: 129.99,
      image: 'https://via.placeholder.com/300x300/3498db/ffffff?text=Headphones',
      category: 'Electronics',
      rating: 4.5,
      reviews: 128,
      description: 'High-quality wireless Bluetooth headphones with noise cancellation and premium sound quality.',
      features: ['Active Noise Cancellation', '30-hour battery life', 'Quick charge', 'Comfortable fit'],
      inStock: true,
      tags: ['wireless', 'bluetooth', 'audio']
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://via.placeholder.com/300x300/27ae60/ffffff?text=Smart+Watch',
      category: 'Wearables',
      rating: 4.3,
      reviews: 89,
      description: 'Advanced fitness tracking with heart rate monitoring, GPS, and smartphone notifications.',
      features: ['Heart rate monitoring', 'GPS tracking', 'Water resistant', '7-day battery'],
      inStock: true,
      tags: ['fitness', 'smartwatch', 'health']
    },
    {
      id: 3,
      name: 'Ergonomic Office Chair',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://via.placeholder.com/300x300/e74c3c/ffffff?text=Office+Chair',
      category: 'Furniture',
      rating: 4.7,
      reviews: 203,
      description: 'Premium ergonomic office chair with lumbar support and adjustable height for maximum comfort.',
      features: ['Lumbar support', 'Adjustable height', 'Breathable mesh', '360° swivel'],
      inStock: true,
      tags: ['office', 'ergonomic', 'chair']
    },
    {
      id: 4,
      name: 'Professional Camera Kit',
      price: 899.99,
      originalPrice: 1099.99,
      image: 'https://via.placeholder.com/300x300/f39c12/ffffff?text=Camera+Kit',
      category: 'Photography',
      rating: 4.8,
      reviews: 156,
      description: 'Complete professional camera kit with DSLR camera, lenses, and accessories for photography enthusiasts.',
      features: ['24MP sensor', '4K video', 'Multiple lenses', 'Weather sealed'],
      inStock: false,
      tags: ['camera', 'photography', 'professional']
    },
    {
      id: 5,
      name: 'Wireless Gaming Mouse',
      price: 79.99,
      originalPrice: 99.99,
      image: 'https://via.placeholder.com/300x300/9b59b6/ffffff?text=Gaming+Mouse',
      category: 'Gaming',
      rating: 4.4,
      reviews: 312,
      description: 'High-precision wireless gaming mouse with customizable RGB lighting and programmable buttons.',
      features: ['16000 DPI', 'RGB lighting', 'Programmable buttons', '2.4GHz wireless'],
      inStock: true,
      tags: ['gaming', 'mouse', 'wireless']
    },
    {
      id: 6,
      name: 'Portable Bluetooth Speaker',
      price: 49.99,
      originalPrice: 69.99,
      image: 'https://via.placeholder.com/300x300/1abc9c/ffffff?text=Bluetooth+Speaker',
      category: 'Audio',
      rating: 4.2,
      reviews: 445,
      description: 'Compact portable Bluetooth speaker with 360° sound and waterproof design for outdoor use.',
      features: ['360° sound', 'Waterproof', '12-hour battery', 'Compact design'],
      inStock: true,
      tags: ['speaker', 'bluetooth', 'portable']
    }
  ]);

  // Orders state
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Cart functions
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Auth functions
  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    clearCart();
  };

  const register = (userData) => {
    setUser(userData);
  };

  // Order functions
  const placeOrder = (orderData) => {
    const order = {
      id: Date.now(),
      ...orderData,
      items: [...cart],
      total: getCartTotal(),
      date: new Date().toISOString(),
      status: 'processing'
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return order.id;
  };

  const contextValue = {
    user,
    cart,
    products,
    orders,
    login,
    logout,
    register,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    placeOrder
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/login" />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
            <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
            <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
            <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
}

export default App;
