import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { dbService, Order } from '../../services/db';
import { RazorpayModal } from '../../components/RazorpayModal';

export const Checkout: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { cart, subtotal, tax, deliveryCharge, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  // Address and Contact Form State
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || 'Bangalore',
    pincode: user?.address?.pincode || '',
    state: user?.address?.state || 'Karnataka'
  });

  const [isRazorpayOpen, setIsRazorpayOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=checkout');
    } else if (cart.length === 0) {
      navigate('/cart');
    }
  }, [isAuthenticated, cart, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsRazorpayOpen(true);
  };

  const handlePaymentSuccess = (paymentId: string) => {
    if (!user) return;

    // Build the order object
    const newOrder: Order = {
      id: 'ord_' + Math.random().toString(36).substr(2, 9),
      userId: user.id,
      customerName: formData.name,
      customerEmail: formData.email,
      items: cart.map(item => ({
        productId: item.productId,
        productName: item.productName,
        price: item.price,
        quantity: item.quantity,
        unit: item.unit,
        image: item.image
      })),
      subtotal,
      tax,
      deliveryCharge,
      totalAmount,
      status: 'processing',
      paymentStatus: 'paid',
      paymentMethod: 'UPI',
      paymentId: paymentId,
      address: {
        street: formData.street,
        city: formData.city,
        pincode: formData.pincode,
        phone: formData.phone
      },
      createdAt: new Date().toISOString()
    };

    // Save order in db (this also decrements stock!)
    dbService.saveOrder(newOrder);

    // Save payment record
    dbService.savePayment({
      id: 'pay_o' + Math.random().toString(36).substr(2, 7),
      orderId: newOrder.id,
      type: 'order',
      customerName: formData.name,
      amount: totalAmount,
      method: 'UPI',
      status: 'success',
      razorpayPaymentId: paymentId,
      createdAt: new Date().toISOString()
    });

    // Clear cart and navigate
    clearCart();
    setIsRazorpayOpen(false);
    navigate('/dashboard?tab=orders&success=true');
  };

  if (!isAuthenticated || cart.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-100 border-t-emerald-800"></div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-2 mb-8">
          <Link to="/cart" className="text-emerald-800 hover:text-emerald-600 transition flex items-center text-sm font-bold">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Cart
          </Link>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 ml-4">
            Secure Checkout
          </h1>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Shipping & Contact Info */}
          <div className="lg:col-span-8">
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
              
              {/* Contact Information */}
              <div className="border-b pb-6 mb-6">
                <h2 className="font-serif font-bold text-xl text-stone-900 mb-4 flex items-center space-x-2">
                  <span className="bg-emerald-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                  <span>Contact Information</span>
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Receiver Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      placeholder="Name for delivery"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Contact Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit mobile number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      placeholder="10 digit mobile number"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <h2 className="font-serif font-bold text-xl text-stone-900 mb-4 flex items-center space-x-2">
                  <span className="bg-emerald-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                  <span>Delivery Address</span>
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Street Address / Flat / Landmark</label>
                    <input
                      type="text"
                      name="street"
                      required
                      value={formData.street}
                      onChange={handleInputChange}
                      className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      placeholder="e.g. 102, Green Valley Apts, MG Road"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">City</label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">Pincode</label>
                      <input
                        type="text"
                        name="pincode"
                        required
                        pattern="[0-9]{6}"
                        title="Please enter a valid 6-digit postal code"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                        placeholder="6 digits"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-xs font-bold text-stone-500 tracking-wider mb-1 uppercase">State</label>
                      <input
                        type="text"
                        name="state"
                        required
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full border p-2.5 rounded-lg text-sm bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800 transition"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Speed Notice */}
              <div className="bg-stone-50 border p-4 rounded-lg flex items-center space-x-3 text-xs text-stone-600 mt-6">
                <Truck className="h-5 w-5 text-emerald-800 flex-shrink-0" />
                <div>
                  <span className="font-bold text-stone-800">Standard Next-Day Delivery: </span> 
                  Orders placed before 9:00 PM will be harvested/milked fresh tonight and delivered tomorrow morning between 5:30 AM and 7:30 AM.
                </div>
              </div>

            </div>
          </div>

          {/* Right Column - Cart Summary sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl border border-stone-200 shadow-md p-6 sticky top-24">
              <h3 className="font-serif font-bold text-xl text-stone-900 pb-3 border-b mb-4 flex items-center space-x-2">
                <ShoppingBag className="h-5 w-5 text-emerald-800" />
                <span>Order Summary</span>
              </h3>

              {/* Item Mini List */}
              <div className="max-h-[220px] overflow-y-auto divide-y divide-stone-100 pr-2 mb-4">
                {cart.map(item => (
                  <div key={item.productId} className="py-2.5 flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-3 truncate">
                      <img 
                        src={item.image} 
                        alt={item.productName} 
                        className="w-10 h-10 object-cover rounded-md border flex-shrink-0"
                      />
                      <div className="truncate">
                        <h4 className="font-bold text-stone-800 truncate max-w-[130px]">{item.productName}</h4>
                        <p className="text-[11px] text-stone-400">Qty: {item.quantity} × ₹{item.price}</p>
                      </div>
                    </div>
                    <span className="font-bold text-stone-700">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Subtotal list */}
              <div className="border-t border-b py-3 mb-4 space-y-2 text-sm text-stone-600">
                <div className="flex justify-between">
                  <span>Cart Subtotal:</span>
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
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-xs">FREE</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="font-bold text-stone-800">Amount Payable:</span>
                <span className="text-2xl font-extrabold text-emerald-800">₹{totalAmount.toFixed(2)}</span>
              </div>

              {/* Trigger Razorpay Button */}
              <button
                type="submit"
                className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3.5 px-6 rounded-lg shadow-md hover:shadow-lg text-center transition flex items-center justify-center space-x-2 text-base"
              >
                <CreditCard className="h-4 w-4" />
                <span>Pay ₹{totalAmount.toFixed(2)} Now</span>
              </button>

              <div className="mt-4 border-t pt-4 flex items-center justify-center space-x-2 text-xs text-stone-400">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>100% Secure & PCI-Compliant checkout</span>
              </div>

            </div>
          </div>

        </form>

      </div>

      {/* Razorpay Modal */}
      {user && (
        <RazorpayModal
          isOpen={isRazorpayOpen}
          onClose={() => setIsRazorpayOpen(false)}
          amount={totalAmount}
          description={`Order payment for ${cart.length} items`}
          customerName={formData.name}
          customerEmail={formData.email}
          customerPhone={formData.phone}
          onSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
};
