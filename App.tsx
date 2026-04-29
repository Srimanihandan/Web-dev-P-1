import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Customer Pages
import { Home } from './pages/customer/Home';
import { About } from './pages/customer/About';
import { Products } from './pages/customer/Products';
import { Subscriptions } from './pages/customer/Subscriptions';
import { BookFarmVisit } from './pages/customer/BookFarmVisit';
import { Cart } from './pages/customer/Cart';
import { Checkout } from './pages/customer/Checkout';
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { Contact } from './pages/customer/Contact';
import { Login } from './pages/customer/Login';
import { Signup } from './pages/customer/Signup';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Layout wrapper to conditionally hide navbar/footer on admin routes
const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      {!isAdminRoute && <Navbar />}
      <div className="flex-grow">
        <Routes>
          {/* Customer Side Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/book-visit" element={<BookFarmVisit />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/dashboard" element={<CustomerDashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Admin Dashboard Route */}
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
      {!isAdminRoute && <Footer />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
