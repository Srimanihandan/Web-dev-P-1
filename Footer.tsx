import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Phone, Mail, MapPin, Globe, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-6 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-stone-800 pb-12 mb-8">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="h-6 w-6 text-emerald-400 fill-emerald-400" />
              <span className="font-serif font-bold text-2xl tracking-wide text-white">
                FarmFresh <span className="text-emerald-400">Dairy</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm mb-6 leading-relaxed">
              Bringing pure, fresh, and unadulterated A2 dairy products directly from our grass-fed cows to your doorstep within 12 hours of milking.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-stone-800 hover:bg-emerald-800 text-stone-300 hover:text-white rounded-full transition">
                <Globe className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20FarmFresh%20Dairy%20products." 
                target="_blank" 
                rel="noreferrer"
                className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full transition flex items-center justify-center"
              >
                <MessageCircle className="h-5 w-5 animate-pulse" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-serif border-l-2 border-emerald-400 pl-3">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-emerald-400 transition hover:underline">Our Products</Link>
              </li>
              <li>
                <Link to="/subscriptions" className="hover:text-emerald-400 transition hover:underline">Daily Milk Subscription</Link>
              </li>
              <li>
                <Link to="/book-visit" className="hover:text-emerald-400 transition hover:underline">Book a Farm Visit</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition hover:underline">Our Story & Farm</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition hover:underline">Contact Us</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition hover:underline">Customer Login</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-serif border-l-2 border-emerald-400 pl-3">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>FarmFresh Eco-Acre, Village Nelamangala, Bengaluru Outer Ring Road, Karnataka - 562123</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <span>care@farmfreshdairy.com</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-serif border-l-2 border-emerald-400 pl-3">Delivery Hours</h3>
            <p className="text-stone-400 text-sm mb-4 leading-relaxed">
              We deliver fresh milk every morning to ensure you start your day with healthy organic dairy.
            </p>
            <div className="bg-stone-800 p-4 rounded-md border border-stone-700">
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-white">Morning Delivery:</span>
                <span className="text-amber-400">5:30 AM - 7:30 AM</span>
              </div>
              <div className="flex justify-between text-sm mb-3">
                <span className="font-medium text-white">Evening Delivery:</span>
                <span className="text-amber-400">5:30 PM - 7:00 PM</span>
              </div>
              <div className="text-xs text-stone-400 border-t border-stone-700 pt-2 text-center">
                *Delivering 365 Days a Year*
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 pt-2 border-t border-stone-800">
          <p>&copy; {new Date().getFullYear()} FarmFresh Dairy Private Limited. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-stone-300">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300">Terms of Service</a>
            <a href="#" className="hover:text-stone-300">Cancellation & Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
