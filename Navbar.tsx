import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogOut, LayoutDashboard, Calendar, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-emerald-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-amber-400 fill-amber-400" />
            <span className="font-serif font-bold text-2xl tracking-wide text-white">
              FarmFresh <span className="text-amber-400">Dairy</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6 font-medium">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md hover:text-amber-400 transition ${
                isActive('/') ? 'text-amber-400 font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/products"
              className={`px-3 py-2 rounded-md hover:text-amber-400 transition ${
                isActive('/products') ? 'text-amber-400 font-semibold' : ''
              }`}
            >
              Shop
            </Link>
            <Link
              to="/subscriptions"
              className={`px-3 py-2 rounded-md hover:text-amber-400 transition ${
                isActive('/subscriptions') ? 'text-amber-400 font-semibold' : ''
              }`}
            >
              Milk Subscription
            </Link>
            <Link
              to="/book-visit"
              className={`px-3 py-2 rounded-md hover:text-amber-400 transition ${
                isActive('/book-visit') ? 'text-amber-400 font-semibold' : ''
              }`}
            >
              Farm Visit
            </Link>
            <Link
              to="/about"
              className={`px-3 py-2 rounded-md hover:text-amber-400 transition ${
                isActive('/about') ? 'text-amber-400 font-semibold' : ''
              }`}
            >
              Our Story
            </Link>
            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md hover:text-amber-400 transition ${
                isActive('/contact') ? 'text-amber-400 font-semibold' : ''
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 hover:bg-emerald-800 rounded-full transition">
              <ShoppingCart className="h-6 w-6 text-white" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-emerald-900 transform translate-x-1/3 -translate-y-1/3 bg-amber-400 rounded-full animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-1 p-2 bg-emerald-800 hover:bg-emerald-700 rounded-full md:rounded-lg px-3 transition border border-emerald-700">
                  <User className="h-5 w-5 text-amber-400" />
                  <span className="max-w-[100px] truncate hidden md:inline">{user?.name.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-md shadow-lg py-1 z-50 hidden group-hover:block border border-gray-100">
                  {isAdmin ? (
                    <Link
                      to="/admin"
                      className="flex items-center px-4 py-2 text-sm hover:bg-emerald-50 text-emerald-800 font-medium"
                    >
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      Admin Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/dashboard"
                      className="flex items-center px-4 py-2 text-sm hover:bg-emerald-50 text-emerald-800 font-medium"
                    >
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      My Dashboard
                    </Link>
                  )}
                  {!isAdmin && (
                    <Link
                      to="/book-visit"
                      className="flex items-center px-4 py-2 text-sm hover:bg-emerald-50 text-gray-700"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Farm Visit
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-gray-100 mt-1"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-bold py-2 px-5 rounded-md transition duration-300 flex items-center shadow-sm"
              >
                <User className="h-4 w-4 mr-1 inline-block" /> Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative p-2 hover:bg-emerald-800 rounded-full">
              <ShoppingCart className="h-6 w-6 text-white" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-emerald-900 transform translate-x-1/3 -translate-y-1/3 bg-amber-400 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:bg-emerald-800 rounded-md focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-800 font-medium pb-4">
          <div className="px-2 pt-2 space-y-1 sm:px-3">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${isActive('/') ? 'bg-emerald-800 text-amber-400' : 'hover:bg-emerald-800'}`}
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${isActive('/products') ? 'bg-emerald-800 text-amber-400' : 'hover:bg-emerald-800'}`}
            >
              Shop
            </Link>
            <Link
              to="/subscriptions"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${isActive('/subscriptions') ? 'bg-emerald-800 text-amber-400' : 'hover:bg-emerald-800'}`}
            >
              Milk Subscription
            </Link>
            <Link
              to="/book-visit"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${isActive('/book-visit') ? 'bg-emerald-800 text-amber-400' : 'hover:bg-emerald-800'}`}
            >
              Farm Visit
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${isActive('/about') ? 'bg-emerald-800 text-amber-400' : 'hover:bg-emerald-800'}`}
            >
              Our Story
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${isActive('/contact') ? 'bg-emerald-800 text-amber-400' : 'hover:bg-emerald-800'}`}
            >
              Contact
            </Link>
          </div>

          <div className="pt-4 pb-1 border-t border-emerald-800 px-4">
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-white mb-2">
                  <div className="bg-amber-400 text-emerald-900 p-2 rounded-full">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold">{user?.name}</p>
                    <p className="text-xs text-emerald-300">{user?.email}</p>
                  </div>
                </div>
                {isAdmin ? (
                  <Link
                    to="/admin"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center w-full px-3 py-2 rounded-md hover:bg-emerald-800 text-amber-400"
                  >
                    <LayoutDashboard className="h-4 w-4 mr-2" /> Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center w-full px-3 py-2 rounded-md hover:bg-emerald-800 text-white"
                  >
                    <LayoutDashboard className="h-4 w-4 mr-2" /> My Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center w-full px-3 py-2 rounded-md text-red-400 hover:bg-emerald-800"
                >
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full bg-amber-400 text-emerald-950 font-bold py-2 px-4 rounded-md text-center shadow-md"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
