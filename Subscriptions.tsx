import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Calendar, RefreshCw, AlertCircle, ShoppingBag, Check } from 'lucide-react';
import { dbService, Product, Subscription } from '../../services/db';
import { useAuth } from '../../context/AuthContext';
import { RazorpayModal } from '../../components/RazorpayModal';

export const Subscriptions: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Find A2 milk product
  const milkProduct = dbService.getProducts().find(p => p.id === 'p1') || dbService.getProducts()[0];

  // Subscription Configuration State
  const [quantity, setQuantity] = useState<number>(1); // 1 liter, 2 liters, etc.
  const [frequency, setFrequency] = useState<'daily' | 'alternate' | 'weekdays'>('daily');
  const [deliveryTime, setDeliveryTime] = useState<'morning' | 'evening'>('morning');
  const [duration, setDuration] = useState<15 | 30 | 60>(30); // days
  const [isRazorpayOpen, setIsRazorpayOpen] = useState<boolean>(false);

  // Math Calculations
  const pricePerUnit = milkProduct.price; // e.g. 85
  const deliveryCount = frequency === 'daily' 
    ? duration 
    : frequency === 'alternate' 
      ? Math.ceil(duration / 2) 
      : Math.ceil((duration / 7) * 5); // weekdays approx

  const pricePerDelivery = pricePerUnit * quantity;
  const subtotal = pricePerDelivery * deliveryCount;
  
  // First-time discount
  const hasSubscribedBefore = user ? dbService.getSubscriptionsByUserId(user.id).length > 0 : false;
  const discountRate = !hasSubscribedBefore ? 0.15 : 0; // 15% discount for first time
  const discountAmount = Math.round(subtotal * discountRate);
  const totalAmount = subtotal - discountAmount;

  const handleSubscribeClick = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=subscriptions');
      return;
    }
    setIsRazorpayOpen(true);
  };

  const handlePaymentSuccess = (paymentId: string) => {
    if (!user) return;

    const startDate = new Date();
    const nextBillingDate = new Date();
    nextBillingDate.setDate(startDate.getDate() + duration);

    const newSubscription: Subscription = {
      id: 'sub_' + Math.random().toString(36).substr(2, 9),
      userId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      productId: milkProduct.id,
      productName: milkProduct.name,
      quantity: quantity,
      unit: milkProduct.unit.split(' ').slice(1).join(' ') || 'Litre Glass Bottle', // extract 'Litre Glass Bottle'
      frequency: frequency === 'weekdays' ? 'weekly' : frequency, // map custom frequency
      deliveryTime,
      status: 'active',
      startDate: startDate.toISOString().split('T')[0],
      nextBillingDate: nextBillingDate.toISOString().split('T')[0],
      pricePerDelivery,
      totalPaid: totalAmount,
      createdAt: new Date().toISOString()
    };

    // Save Subscription in DB
    dbService.saveSubscription(newSubscription);

    // Add Payment Record
    dbService.savePayment({
      id: 'pay_s' + Math.random().toString(36).substr(2, 7),
      orderId: newSubscription.id,
      type: 'subscription',
      customerName: user.name,
      amount: totalAmount,
      method: 'UPI',
      status: 'success',
      razorpayPaymentId: paymentId,
      createdAt: new Date().toISOString()
    });

    setIsRazorpayOpen(false);
    navigate('/dashboard?tab=subscriptions&success=true');
  };

  return (
    <div className="bg-stone-50 min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-emerald-700 font-bold tracking-wider text-xs bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase">
            Hassle-Free Milk Delivery
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-4">
            Daily Milk Subscription Configurator
          </h1>
          <p className="text-stone-600 mt-2 max-w-xl mx-auto text-sm sm:text-base">
            Customize your milk requirements, select your delivery slots, and get fresh A2 milk delivered before breakfast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Configurator */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. Product Preview Card */}
            <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm flex flex-col sm:flex-row items-center gap-5">
              <img 
                src={milkProduct.image} 
                alt={milkProduct.name} 
                className="w-full sm:w-32 h-32 object-cover rounded-lg flex-shrink-0 border"
              />
              <div className="text-center sm:text-left">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">Premium Quality</span>
                <h3 className="font-serif font-bold text-xl text-stone-900 mt-1">{milkProduct.name}</h3>
                <p className="text-stone-500 text-sm mt-1">{milkProduct.description}</p>
                <div className="mt-2 text-stone-900 font-bold">
                  ₹{pricePerUnit} <span className="text-xs text-stone-400 font-normal">/ {milkProduct.unit.split(' ')[0]} {milkProduct.unit.split(' ')[1]}</span>
                </div>
              </div>
            </div>

            {/* 2. Selection Options */}
            <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 space-y-6">
              
              {/* Quantity Selection */}
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">
                  1. Select Quantity per Delivery
                </label>
                <div className="flex flex-wrap gap-3">
                  {[1, 2, 3, 4, 5].map(q => (
                    <button
                      key={q}
                      onClick={() => setQuantity(q)}
                      className={`flex-1 min-w-[70px] py-3 rounded-lg border font-bold text-base transition flex flex-col items-center ${
                        quantity === q
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-800'
                          : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                      }`}
                    >
                      <span>{q} Litre{q > 1 ? 's' : ''}</span>
                      <span className="text-xs font-normal text-stone-400 mt-0.5">₹{pricePerUnit * q}/day</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Frequency */}
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">
                  2. Delivery Frequency
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setFrequency('daily')}
                    className={`p-4 rounded-lg border text-left transition ${
                      frequency === 'daily'
                        ? 'border-emerald-800 bg-emerald-50 text-emerald-800'
                        : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    <div className="font-bold text-sm">Every Day</div>
                    <div className="text-xs text-stone-400 mt-1">Delivered 7 days a week. Perfect for large families.</div>
                  </button>

                  <button
                    onClick={() => setFrequency('alternate')}
                    className={`p-4 rounded-lg border text-left transition ${
                      frequency === 'alternate'
                        ? 'border-emerald-800 bg-emerald-50 text-emerald-800'
                        : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    <div className="font-bold text-sm">Alternate Days</div>
                    <div className="text-xs text-stone-400 mt-1">Delivered every other day (e.g. Mon, Wed, Fri).</div>
                  </button>

                  <button
                    onClick={() => setFrequency('weekdays')}
                    className={`p-4 rounded-lg border text-left transition ${
                      frequency === 'weekdays'
                        ? 'border-emerald-800 bg-emerald-50 text-emerald-800'
                        : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    <div className="font-bold text-sm">Weekdays Only</div>
                    <div className="text-xs text-stone-400 mt-1">Delivered Monday to Friday. Off on weekends.</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-100">
                {/* Delivery Time */}
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">
                    3. Delivery Time Slot
                  </label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setDeliveryTime('morning')}
                      className={`flex-1 p-3 rounded-lg border font-semibold text-sm transition text-center ${
                        deliveryTime === 'morning'
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-800 shadow-sm'
                          : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                      }`}
                    >
                      Morning (5:30 AM - 7:30 AM)
                    </button>
                    <button
                      onClick={() => setDeliveryTime('evening')}
                      className={`flex-1 p-3 rounded-lg border font-semibold text-sm transition text-center ${
                        deliveryTime === 'evening'
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-800 shadow-sm'
                          : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                      }`}
                    >
                      Evening (5:30 PM - 7:00 PM)
                    </button>
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2">
                    4. Subscription Period (Recharged upfront)
                  </label>
                  <div className="flex gap-2">
                    {([15, 30, 60] as const).map(d => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className={`flex-1 p-3 rounded-lg border font-semibold text-sm transition text-center ${
                          duration === d
                            ? 'border-emerald-800 bg-emerald-50 text-emerald-800 shadow-sm'
                            : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                        }`}
                      >
                        {d} Days
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Subscription Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border rounded-xl p-4 flex items-start space-x-3 shadow-sm">
                <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Pause Anytime</h4>
                  <p className="text-xs text-stone-500 mt-0.5">Going on vacation? Pause deliveries easily from your dashboard.</p>
                </div>
              </div>
              <div className="bg-white border rounded-xl p-4 flex items-start space-x-3 shadow-sm">
                <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Zero Delivery Fees</h4>
                  <p className="text-xs text-stone-500 mt-0.5">All daily subscription deliveries come with free shipping.</p>
                </div>
              </div>
              <div className="bg-white border rounded-xl p-4 flex items-start space-x-3 shadow-sm">
                <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900">Eco-Friendly Glass</h4>
                  <p className="text-xs text-stone-500 mt-0.5">We deliver in sterilized glass bottles which are returned to us.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Summary & Checkout */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl border border-stone-200 shadow-md p-6 sticky top-24">
              <h3 className="font-serif font-bold text-xl text-stone-900 pb-3 border-b mb-4">
                Plan Summary
              </h3>

              {/* Specifics list */}
              <ul className="space-y-3 mb-6">
                <li className="flex items-center justify-between text-sm">
                  <span className="text-stone-500 flex items-center"><Check className="h-4 w-4 text-emerald-600 mr-1.5" /> Product:</span>
                  <span className="font-semibold text-stone-800 truncate max-w-[140px]">{milkProduct.name}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-stone-500 flex items-center"><Check className="h-4 w-4 text-emerald-600 mr-1.5" /> Daily Quantity:</span>
                  <span className="font-semibold text-stone-800">{quantity} Litre{quantity > 1 ? 's' : ''}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-stone-500 flex items-center"><Check className="h-4 w-4 text-emerald-600 mr-1.5" /> Frequency:</span>
                  <span className="font-semibold text-stone-800 capitalize">{frequency}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-stone-500 flex items-center"><Check className="h-4 w-4 text-emerald-600 mr-1.5" /> Timing:</span>
                  <span className="font-semibold text-stone-800 capitalize">{deliveryTime}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-stone-500 flex items-center"><Check className="h-4 w-4 text-emerald-600 mr-1.5" /> Total Deliveries:</span>
                  <span className="font-semibold text-stone-800">{deliveryCount} deliveries</span>
                </li>
              </ul>

              {/* Price Calculation */}
              <div className="bg-stone-50 p-4 rounded-lg space-y-2 mb-6 border">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Rate per Delivery:</span>
                  <span className="font-bold text-stone-800">₹{pricePerDelivery}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Subtotal ({deliveryCount} days):</span>
                  <span className="font-bold text-stone-800">₹{subtotal}</span>
                </div>
                
                {discountAmount > 0 ? (
                  <div className="flex justify-between text-sm text-emerald-700 font-medium">
                    <span>First-time Subscriber (15%):</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                ) : (
                  <div className="text-[11px] text-stone-400 border-t pt-1 flex items-center">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    First-time 15% discount only applicable for your first subscription.
                  </div>
                )}

                <div className="border-t pt-2 mt-2 flex justify-between items-baseline">
                  <span className="font-bold text-stone-800">Payable Upfront:</span>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-emerald-800">₹{totalAmount}</span>
                    <p className="text-[10px] text-stone-400">All delivery fees and taxes included</p>
                  </div>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={handleSubscribeClick}
                className="w-full bg-amber-400 hover:bg-amber-500 text-emerald-950 font-extrabold py-3.5 px-6 rounded-lg shadow-md hover:shadow-lg text-center transition flex items-center justify-center space-x-2"
              >
                <Calendar className="h-5 w-5" />
                <span>Subscribe Now</span>
              </button>
              
              {!user && (
                <p className="text-center text-xs text-stone-500 mt-3">
                  You will be prompted to login/signup before payment.
                </p>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Razorpay Modal */}
      {user && (
        <RazorpayModal
          isOpen={isRazorpayOpen}
          onClose={() => setIsRazorpayOpen(false)}
          amount={totalAmount}
          description={`${quantity}L A2 Milk Sub - ${frequency} (${duration} Days)`}
          customerName={user.name}
          customerEmail={user.email}
          customerPhone={user.phone || ''}
          onSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
};
