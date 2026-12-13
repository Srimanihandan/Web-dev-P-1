import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Calendar, RefreshCw, CheckCircle, Clock, Pause, Play, XCircle, AlertCircle, Phone, User, MapPin, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { dbService, Order, Subscription, Booking } from '../../services/db';

export const CustomerDashboard: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Selected Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'subscriptions' | 'bookings'>('overview');
  const [orders, setOrders] = useState<Order[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Parse success query param and tab query param
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tabParam = searchParams.get('tab') as any;
    const successParam = searchParams.get('success');

    if (['overview', 'orders', 'subscriptions', 'bookings'].includes(tabParam)) {
      setActiveTab(tabParam);
    }

    if (successParam) {
      setActionSuccess('Action completed successfully! Your records are updated.');
      const timer = setTimeout(() => {
        setActionSuccess(null);
        // Clean up URL
        navigate('/dashboard?tab=' + (tabParam || activeTab), { replace: true });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [location.search, navigate, activeTab]);

  // Load Data
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user) {
      setOrders(dbService.getOrdersByUserId(user.id));
      setSubscriptions(dbService.getSubscriptionsByUserId(user.id));
      setBookings(dbService.getBookingsByUserId(user.id));
    }
  }, [user, isAuthenticated, navigate, activeTab]);

  const handleToggleSubStatus = (sub: Subscription, newStatus: 'active' | 'paused' | 'cancelled') => {
    const updatedSub = { ...sub, status: newStatus };
    dbService.saveSubscription(updatedSub);
    // Reload subscriptions
    if (user) {
      setSubscriptions(dbService.getSubscriptionsByUserId(user.id));
      setActionSuccess(`Subscription is now ${newStatus === 'active' ? 'Active' : newStatus === 'paused' ? 'Paused' : 'Cancelled'}.`);
    }
  };

  if (!isAuthenticated || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-100 border-t-emerald-800"></div>
      </div>
    );
  }

  // Get Order Status Badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered':
        return <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center w-fit"><CheckCircle className="h-3.5 w-3.5 mr-1" /> Delivered</span>;
      case 'processing':
        return <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center w-fit"><Clock className="h-3.5 w-3.5 mr-1" /> Processing</span>;
      case 'shipped':
        return <span className="bg-blue-50 text-blue-800 border border-blue-200 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center w-fit"><RefreshCw className="h-3.5 w-3.5 mr-1 animate-spin" /> Shipped</span>;
      case 'cancelled':
        return <span className="bg-red-50 text-red-800 border border-red-200 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center w-fit"><XCircle className="h-3.5 w-3.5 mr-1" /> Cancelled</span>;
      default:
        return <span className="bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  // Get Sub Status Badge
  const getSubStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="bg-emerald-800 text-white px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Active</span>;
      case 'paused':
        return <span className="bg-amber-400 text-emerald-950 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Paused</span>;
      case 'cancelled':
        return <span className="bg-stone-300 text-stone-600 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Cancelled</span>;
      default:
        return <span className="bg-stone-200 text-stone-600 px-2 py-0.5 rounded text-xs font-bold">{status}</span>;
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="bg-emerald-900 text-white rounded-xl shadow-md p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between border-b-4 border-amber-400">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="bg-emerald-800 p-3 rounded-full border border-emerald-700">
              <User className="h-8 w-8 text-amber-400" />
            </div>
            <div>
              <p className="text-emerald-300 text-xs">Welcome back,</p>
              <h1 className="text-2xl font-serif font-bold">{user.name}</h1>
              <p className="text-xs text-emerald-200 flex items-center mt-0.5"><Phone className="h-3 w-3 mr-1" /> {user.phone || 'No Phone'} • <Mail className="h-3 w-3 mx-1" /> {user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <button
              onClick={() => logout()}
              className="bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded border border-white/20 transition"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {actionSuccess && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded shadow-sm flex items-center space-x-3 text-sm text-emerald-800 mb-6 animate-scale-in">
            <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium">{actionSuccess}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Navigation Tabs */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border shadow-sm overflow-hidden sticky top-24">
              <nav className="flex flex-col text-sm font-bold text-stone-600">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex items-center space-x-3 p-4 border-b text-left hover:bg-stone-50 hover:text-emerald-800 transition ${
                    activeTab === 'overview' ? 'bg-emerald-50 border-l-4 border-l-emerald-800 text-emerald-800' : 'border-l-4 border-l-transparent'
                  }`}
                >
                  <LayoutDashboard className="h-5 w-5" /> <span>Dashboard Overview</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center space-x-3 p-4 border-b text-left hover:bg-stone-50 hover:text-emerald-800 transition ${
                    activeTab === 'orders' ? 'bg-emerald-50 border-l-4 border-l-emerald-800 text-emerald-800' : 'border-l-4 border-l-transparent'
                  }`}
                >
                  <ShoppingBag className="h-5 w-5" /> <span>My Orders ({orders.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('subscriptions')}
                  className={`flex items-center space-x-3 p-4 border-b text-left hover:bg-stone-50 hover:text-emerald-800 transition ${
                    activeTab === 'subscriptions' ? 'bg-emerald-50 border-l-4 border-l-emerald-800 text-emerald-800' : 'border-l-4 border-l-transparent'
                  }`}
                >
                  <RefreshCw className="h-5 w-5" /> <span>Milk Subscriptions ({subscriptions.filter(s=>s.status==='active').length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`flex items-center space-x-3 p-4 text-left hover:bg-stone-50 hover:text-emerald-800 transition ${
                    activeTab === 'bookings' ? 'bg-emerald-50 border-l-4 border-l-emerald-800 text-emerald-800' : 'border-l-4 border-l-transparent'
                  }`}
                >
                  <Calendar className="h-5 w-5" /> <span>Farm Visits ({bookings.length})</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Right Column - Tab Content */}
          <div className="lg:col-span-9">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-fade-in">
                {/* Stats cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-stone-400 tracking-wider uppercase">Total Orders</span>
                      <ShoppingBag className="h-5 w-5 text-emerald-800" />
                    </div>
                    <p className="text-3xl font-extrabold text-stone-900">{orders.length}</p>
                    <p className="text-xs text-stone-500 mt-1">Orders placed with us</p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border shadow-sm border-l-4 border-l-amber-400">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-stone-400 tracking-wider uppercase">Active Subscriptions</span>
                      <RefreshCw className="h-5 w-5 text-amber-500" />
                    </div>
                    <p className="text-3xl font-extrabold text-stone-900">{subscriptions.filter(s => s.status === 'active').length}</p>
                    <p className="text-xs text-stone-500 mt-1">Daily milk deliveries active</p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-stone-400 tracking-wider uppercase">Farm Visits</span>
                      <Calendar className="h-5 w-5 text-emerald-800" />
                    </div>
                    <p className="text-3xl font-extrabold text-stone-900">{bookings.length}</p>
                    <p className="text-xs text-stone-500 mt-1">Past and upcoming tours</p>
                  </div>
                </div>

                {/* Recent Activities Summary */}
                <div className="bg-white border rounded-xl shadow-sm p-6">
                  <h3 className="font-serif font-bold text-lg text-stone-900 border-b pb-3 mb-4 flex items-center space-x-1.5">
                    <LayoutDashboard className="h-4 w-4 text-emerald-800" />
                    <span>Recent Account Activity</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Active Subs preview */}
                    {subscriptions.filter(s=>s.status==='active').length > 0 && (
                      <div className="border border-emerald-100 rounded-lg p-4 bg-emerald-50/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-start space-x-3">
                          <RefreshCw className="h-5 w-5 text-emerald-800 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-sm text-stone-800">Ongoing Milk Subscription</h4>
                            <p className="text-xs text-stone-500 mt-0.5">
                              Delivering {subscriptions.filter(s=>s.status==='active')[0].quantity}L of {subscriptions.filter(s=>s.status==='active')[0].productName} ({subscriptions.filter(s=>s.status==='active')[0].frequency}) during the {subscriptions.filter(s=>s.status==='active')[0].deliveryTime} slot.
                            </p>
                          </div>
                        </div>
                        <button onClick={() => setActiveTab('subscriptions')} className="text-xs font-bold text-emerald-800 hover:underline flex-shrink-0">Manage Plan</button>
                      </div>
                    )}

                    {/* Upcoming booking preview */}
                    {bookings.filter(b=>b.status==='confirmed').length > 0 && (
                      <div className="border border-amber-100 rounded-lg p-4 bg-amber-50/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-start space-x-3">
                          <Calendar className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-sm text-stone-800">Confirmed Farm Visit Tour</h4>
                            <p className="text-xs text-stone-500 mt-0.5">
                              Booked for {bookings.filter(b=>b.status==='confirmed')[0].guests} visitors on {new Date(bookings.filter(b=>b.status==='confirmed')[0].date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} at {bookings.filter(b=>b.status==='confirmed')[0].time}.
                            </p>
                          </div>
                        </div>
                        <button onClick={() => setActiveTab('bookings')} className="text-xs font-bold text-amber-700 hover:underline flex-shrink-0">View Pass</button>
                      </div>
                    )}

                    {/* Empty state activity */}
                    {orders.length === 0 && subscriptions.length === 0 && bookings.length === 0 && (
                      <div className="text-center py-8 text-stone-500 text-sm">
                        <AlertCircle className="h-10 w-10 text-stone-300 mx-auto mb-2" />
                        <p className="font-medium">No activity yet!</p>
                        <p className="text-xs mt-1">Start shopping our fresh dairy items or setup a daily milk subscription.</p>
                        <div className="mt-4 flex justify-center gap-3">
                          <button onClick={() => navigate('/products')} className="bg-emerald-800 text-white text-xs px-4 py-2 rounded shadow">Shop Products</button>
                          <button onClick={() => navigate('/subscriptions')} className="bg-amber-400 text-emerald-950 text-xs px-4 py-2 rounded shadow font-bold">Subscribe</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="font-serif font-bold text-2xl text-stone-900 border-b pb-3 flex items-center space-x-2">
                  <ShoppingBag className="h-5 w-5 text-emerald-800" />
                  <span>My Past & Current Orders</span>
                </h2>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-xl border p-8 text-center text-stone-500">
                    <p>No orders placed yet.</p>
                    <button onClick={() => navigate('/products')} className="bg-emerald-800 text-white text-sm px-4 py-2 rounded mt-3 shadow">Explore Products</button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-white rounded-xl border shadow-sm overflow-hidden">
                        
                        {/* Order Top Bar */}
                        <div className="bg-stone-50 px-6 py-4 flex flex-col sm:flex-row justify-between sm:items-center border-b text-sm border-stone-200">
                          <div>
                            <span className="text-xs text-stone-400 font-bold">ORDER ID: </span>
                            <span className="font-mono font-bold text-stone-800 uppercase">{order.id}</span>
                            <p className="text-xs text-stone-400 mt-0.5">Placed on: {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                          </div>
                          <div className="mt-2 sm:mt-0 flex flex-col sm:items-end">
                            <span className="font-extrabold text-stone-900 text-lg">₹{order.totalAmount.toFixed(2)}</span>
                            {getStatusBadge(order.status)}
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="p-6">
                          <div className="divide-y divide-stone-100">
                            {order.items.map((item, index) => (
                              <div key={index} className="py-2.5 flex items-center justify-between text-sm first:pt-0">
                                <div className="flex items-center space-x-3">
                                  <img 
                                    src={item.image} 
                                    alt={item.productName} 
                                    className="w-10 h-10 object-cover rounded border flex-shrink-0"
                                  />
                                  <div>
                                    <h4 className="font-bold text-stone-800">{item.productName}</h4>
                                    <p className="text-xs text-stone-400">Quantity: {item.quantity} × ₹{item.price} ({item.unit})</p>
                                  </div>
                                </div>
                                <span className="font-bold text-stone-700">₹{item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>

                          {/* Order bottom details */}
                          <div className="border-t border-dashed mt-4 pt-4 flex flex-col sm:flex-row justify-between text-xs text-stone-500 gap-3">
                            <div>
                              <p className="font-bold text-stone-700 flex items-center"><MapPin className="h-3 w-3 mr-1" /> Delivery Address:</p>
                              <p className="mt-0.5 max-w-[250px] leading-tight">{order.address.street}, {order.address.city} - {order.address.pincode}</p>
                              <p className="mt-1 font-semibold">Phone: {order.address.phone}</p>
                            </div>
                            <div className="text-left sm:text-right">
                              <p>Payment: <span className="font-bold text-emerald-800">PAID</span> ({order.paymentMethod})</p>
                              <p className="font-mono text-[10px] mt-0.5">Ref: {order.paymentId}</p>
                            </div>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Subscriptions Tab */}
            {activeTab === 'subscriptions' && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="font-serif font-bold text-2xl text-stone-900 border-b pb-3 flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <RefreshCw className="h-5 w-5 text-emerald-800" />
                    <span>Daily Milk Subscriptions</span>
                  </span>
                  <button onClick={() => navigate('/subscriptions')} className="bg-amber-400 text-emerald-950 text-xs font-bold px-3 py-1.5 rounded shadow hover:bg-amber-500 transition">Create New Plan</button>
                </h2>

                {subscriptions.length === 0 ? (
                  <div className="bg-white rounded-xl border p-8 text-center text-stone-500">
                    <p>No active subscriptions found.</p>
                    <p className="text-xs text-stone-400 mt-1">Set up a scheduled milk delivery to get fresh bottles every morning.</p>
                    <button onClick={() => navigate('/subscriptions')} className="bg-emerald-800 text-white text-sm px-4 py-2 rounded mt-3 shadow">Subscribe Now</button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {subscriptions.map((sub) => (
                      <div key={sub.id} className="bg-white rounded-xl border shadow-sm border-l-4 overflow-hidden" style={{ borderLeftColor: sub.status === 'active' ? '#065f46' : sub.status === 'paused' ? '#fbbf24' : '#d1d5db' }}>
                        <div className="p-6">
                          <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                            <div className="flex items-start space-x-4">
                              <img 
                                src="https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=200"
                                alt={sub.productName} 
                                className="w-16 h-16 object-cover rounded-lg border flex-shrink-0 shadow-sm"
                              />
                              <div>
                                <div className="flex items-center space-x-2 mb-1">
                                  <h3 className="font-serif font-bold text-xl text-stone-900">{sub.productName}</h3>
                                  {getSubStatusBadge(sub.status)}
                                </div>
                                <p className="text-sm font-semibold text-stone-800">{sub.quantity} L per delivery • <span className="capitalize text-stone-500">{sub.frequency}</span></p>
                                <p className="text-xs text-stone-400 mt-0.5">Delivery slot: <span className="capitalize font-medium text-stone-600">{sub.deliveryTime} (5:30 - 7:30)</span></p>
                              </div>
                            </div>
                            
                            <div className="text-left sm:text-right bg-stone-50 p-3 rounded-lg border text-xs w-full sm:w-fit">
                              <div className="flex sm:justify-end gap-1 font-semibold text-stone-700">
                                <span>Pre-paid Amount:</span>
                                <span className="text-emerald-800 font-extrabold">₹{sub.totalPaid}</span>
                              </div>
                              <p className="text-[10px] text-stone-400 mt-0.5">Start: {sub.startDate}</p>
                              <p className="text-[10px] text-stone-400">Ends: {sub.nextBillingDate}</p>
                              <p className="font-mono text-[9px] mt-1 uppercase text-stone-300">ID: {sub.id}</p>
                            </div>
                          </div>

                          {/* Action Buttons for Subscription */}
                          {sub.status !== 'cancelled' && (
                            <div className="border-t mt-6 pt-4 flex gap-2">
                              {sub.status === 'active' ? (
                                <button
                                  onClick={() => handleToggleSubStatus(sub, 'paused')}
                                  className="text-xs font-bold bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-800 py-2 px-3 rounded flex items-center space-x-1 shadow-sm transition"
                                >
                                  <Pause className="h-3.5 w-3.5" /> <span>Pause Deliveries</span>
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleToggleSubStatus(sub, 'active')}
                                  className="text-xs font-bold bg-emerald-800 hover:bg-emerald-900 text-white py-2 px-3 rounded flex items-center space-x-1 shadow-sm transition"
                                >
                                  <Play className="h-3.5 w-3.5" /> <span>Resume Deliveries</span>
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  if (confirm('Are you sure you want to cancel this subscription? Your remaining balance will be credited to your wallet.')) {
                                    handleToggleSubStatus(sub, 'cancelled');
                                  }
                                }}
                                className="text-xs font-bold bg-white border border-red-200 hover:bg-red-50 text-red-500 py-2 px-3 rounded flex items-center space-x-1 shadow-sm transition ml-auto"
                              >
                                <XCircle className="h-3.5 w-3.5" /> <span>Cancel Plan</span>
                              </button>
                            </div>
                          )}

                          {/* Status notice */}
                          {sub.status === 'paused' && (
                            <div className="bg-amber-50 text-amber-800 border border-amber-100 rounded p-3 text-xs mt-4 flex items-start space-x-2">
                              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                              <p>Deliveries are currently <span className="font-bold">PAUSED</span>. No bottles will be delivered and your balance is frozen. Resume whenever you are back from vacation!</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="font-serif font-bold text-2xl text-stone-900 border-b pb-3 flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-emerald-800" />
                    <span>My Farm Visit Bookings</span>
                  </span>
                  <button onClick={() => navigate('/book-visit')} className="bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded shadow hover:bg-emerald-900 transition">Book New Tour</button>
                </h2>

                {bookings.length === 0 ? (
                  <div className="bg-white rounded-xl border p-8 text-center text-stone-500">
                    <p>No farm visit bookings found.</p>
                    <p className="text-xs text-stone-400 mt-1">Book a weekend farm tour to experience our ethical organic milking processes!</p>
                    <button onClick={() => navigate('/book-visit')} className="bg-emerald-800 text-white text-sm px-4 py-2 rounded mt-3 shadow">Book Tour</button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="bg-white border rounded-xl shadow-sm overflow-hidden flex flex-col">
                        
                        {/* Booking Header */}
                        <div className="bg-emerald-900 text-white p-4 flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-5 w-5 text-amber-400" />
                            <span className="font-serif font-bold">FARM VISITOR PASS</span>
                          </div>
                          <span className="bg-white text-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">{booking.id}</span>
                        </div>

                        {/* Booking Body */}
                        <div className="p-4 flex-grow space-y-3 text-sm">
                          <div className="flex border-b pb-2">
                            <div className="flex-1">
                              <span className="text-xs text-stone-400 block font-bold">DATE OF VISIT</span>
                              <span className="font-bold text-stone-800 text-base">{new Date(booking.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-xs text-stone-400 block font-bold">TIME SLOT</span>
                              <span className="font-bold text-stone-800 text-base">{booking.time}</span>
                            </div>
                          </div>

                          <div className="flex border-b pb-2 text-stone-700">
                            <div className="flex-1">
                              <span className="text-xs text-stone-400 block font-bold">REGISTERED VISITOR</span>
                              <span className="font-medium">{booking.customerName}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-xs text-stone-400 block font-bold">GUESTS</span>
                              <span className="font-bold text-stone-800">{booking.guests} {booking.guests > 1 ? 'People' : 'Person'}</span>
                            </div>
                          </div>

                          {booking.notes && (
                            <div className="bg-stone-50 p-2 rounded border border-dashed text-xs text-stone-600">
                              <span className="font-bold text-stone-700 block mb-0.5">Notes:</span>
                              "{booking.notes}"
                            </div>
                          )}

                          <div className="flex justify-between items-center pt-2 mt-auto text-xs">
                            <div className="flex flex-col">
                              <span className="font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded w-fit border border-emerald-100 uppercase text-[10px]">✓ Confirmed</span>
                              <span className="text-[10px] text-stone-400 mt-1">Booked on {new Date(booking.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="text-right font-bold text-stone-400 text-[10px]">
                              PAID: ₹{booking.guests * 100}
                              <p className="text-stone-300 font-normal">Fully Adjustable at Farm</p>
                            </div>
                          </div>
                        </div>

                        {/* Booking barcode simulator */}
                        <div className="bg-stone-100 p-2 mt-auto border-t text-center flex flex-col items-center">
                          <div className="bg-stone-800 h-8 w-4/5 flex items-center justify-center text-white text-[8px] font-mono select-none border border-stone-600 tracking-widest leading-none">
                            |||| ||| ||||| || |||||| || ||| |||||
                          </div>
                          <p className="text-[8px] font-mono text-stone-400 mt-1">Scan pass at the welcome desk for entry</p>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
