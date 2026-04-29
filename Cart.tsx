import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, subtotal, tax, deliveryCharge, totalAmount, cartCount } = useCart();
  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    navigate('/checkout');
  };

  const FREE_DELIVERY_THRESHOLD = 500;
  const amountToFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;

  if (cart.length === 0) {
    return (
      <div className="bg-stone-50 min-h-[70vh] flex flex-col items-center justify-center p-4 font-sans">
        <div className="bg-white p-8 rounded-2xl border shadow-sm max-w-md w-full text-center">
          <div className="bg-stone-100 p-4 rounded-full text-stone-400 w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="h-8 w-8" />
          </div>
          <h2 className="font-serif font-bold text-2xl text-stone-900 mb-2">Your Cart is Empty</h2>
          <p className="text-stone-500 text-sm mb-6">
            Looks like you haven't added any fresh organic dairy products to your cart yet.
          </p>
          <Link
            to="/products"
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-6 rounded-lg shadow transition flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-2 mb-8">
          <Link to="/products" className="text-emerald-800 hover:text-emerald-600 transition flex items-center text-sm font-bold">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Shop
          </Link>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 ml-4">
            Shopping Cart ({cartCount} {cartCount === 1 ? 'Item' : 'Items'})
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Free Delivery Banner */}
            {deliveryCharge > 0 ? (
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex items-center space-x-3 text-sm text-amber-800">
                <Truck className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <div>
                  <span className="font-bold">Add ₹{amountToFreeDelivery.toFixed(2)} more </span> 
                  to unlock <span className="font-bold">FREE DELIVERY!</span> Delivery charge is waived for orders above ₹500.
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-lg flex items-center space-x-3 text-sm text-emerald-800">
                <Truck className="h-5 w-5 text-emerald-600 flex-shrink-0 animate-bounce" />
                <div>
                  <span className="font-bold">Congratulations! </span> 
                  Your cart qualifies for <span className="font-bold">FREE SHIPPING!</span> We have waived the ₹30 delivery charge.
                </div>
              </div>
            )}

            {/* Items Table/List */}
            <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 bg-stone-50 px-6 py-3 text-xs font-bold text-stone-500 tracking-wider border-b uppercase">
                <div className="col-span-6">Product Details</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="divide-y divide-stone-100">
                {cart.map((item) => (
                  <div key={item.productId} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center px-6 py-4">
                    {/* Item Image and Name */}
                    <div className="col-span-12 md:col-span-6 flex items-center space-x-4">
                      <img 
                        src={item.image} 
                        alt={item.productName} 
                        className="w-16 h-16 object-cover rounded-md border flex-shrink-0"
                      />
                      <div>
                        <h3 className="font-bold text-stone-900 text-base">{item.productName}</h3>
                        <p className="text-xs text-stone-400">Unit: {item.unit}</p>
                        <button 
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center space-x-1 mt-1 md:hidden"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-4 md:col-span-2 text-left md:text-center">
                      <span className="text-xs text-stone-400 md:hidden block font-bold mb-0.5">PRICE</span>
                      <span className="font-semibold text-stone-800 text-sm md:text-base">₹{item.price}</span>
                    </div>

                    {/* Quantity Selector */}
                    <div className="col-span-4 md:col-span-2 flex flex-col items-start md:items-center">
                      <span className="text-xs text-stone-400 md:hidden block font-bold mb-1">QUANTITY</span>
                      <div className="flex items-center border border-stone-200 rounded-md bg-stone-50">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="px-2.5 py-1 hover:bg-stone-200 font-bold text-stone-600 border-r text-sm"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 font-bold text-stone-800 text-sm w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="px-2.5 py-1 hover:bg-stone-200 font-bold text-stone-600 border-l text-sm"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    {/* Total & Remove button */}
                    <div className="col-span-4 md:col-span-2 text-right flex md:flex-row items-center justify-end md:space-x-4">
                      <div>
                        <span className="text-xs text-stone-400 md:hidden block font-bold mb-0.5">SUBTOTAL</span>
                        <span className="font-bold text-stone-900 text-sm md:text-base">₹{item.price * item.quantity}</span>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.productId)}
                        className="text-stone-400 hover:text-red-500 p-1.5 rounded-full hover:bg-red-50 transition hidden md:block"
                        title="Remove Item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
            
            {/* Additional Shop Link */}
            <div className="text-left">
              <Link to="/products" className="inline-flex items-center text-stone-500 hover:text-emerald-800 font-semibold text-sm">
                <Plus className="h-4 w-4 mr-1" /> Add More Products
              </Link>
            </div>

          </div>

          {/* Right Column - Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl border border-stone-200 shadow-md p-6 sticky top-24">
              <h3 className="font-serif font-bold text-xl text-stone-900 pb-3 border-b mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 border-b pb-4 mb-4 text-sm text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-stone-800">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Dairy GST (5%):</span>
                  <span className="font-semibold text-stone-800">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charge:</span>
                  {deliveryCharge > 0 ? (
                    <span className="font-semibold text-stone-800">₹{deliveryCharge.toFixed(2)}</span>
                  ) : (
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-xs border border-emerald-100">FREE</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="font-bold text-lg text-stone-800">Total Amount:</span>
                <span className="text-3xl font-extrabold text-emerald-800">₹{totalAmount.toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 px-6 rounded-lg shadow-md hover:shadow-lg text-center transition flex items-center justify-center space-x-2 text-base"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              {/* Secure checkout notice */}
              <div className="mt-4 border-t pt-4 flex items-center justify-center space-x-2 text-xs text-stone-400">
                <svg className="w-4 h-4 text-emerald-600 stroke-current" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-7.618 3.015A11.962 11.962 0 013 12c0 5.189 3.436 9.63 8.251 11.132a11.957 11.957 0 007.498 0C17.564 21.63 21 17.189 21 12c0-2.313-.656-4.474-1.792-6.316z" />
                </svg>
                <span>100% Safe & Secure Payments via Razorpay</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
