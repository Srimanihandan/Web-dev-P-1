import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Calendar, RefreshCw, CreditCard, Box, 
  Settings, User, ChevronRight, AlertTriangle, Plus, Edit, Trash2, Check, X,
  TrendingUp, DollarSign, Users, Package, ShoppingCart, LogOut, ShieldCheck
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, Legend, CartesianGrid 
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { dbService, Product, Order, Booking, Subscription, PaymentRecord } from '../../services/db';

export const AdminDashboard: React.FC = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  // Tab State
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'bookings' | 'subscriptions' | 'payments' | 'inventory'>('overview');

  // DB Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);

  // Modal / Form States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '', description: '', price: 0, unit: '', category: 'Milk', stock: 100, image: '', featured: false,
    nutrition: { fat: '0g', protein: '0g', carbs: '0g', calcium: '0mg', energy: '0 kcal' }
  });

  const [notification, setNotification] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Security Check
  useEffect(() => {
    if (!isAdmin) {
      navigate('/login?redirect=admin');
    }
  }, [isAdmin, navigate]);

  // Load Data
  const loadAllData = () => {
    setProducts(dbService.getProducts());
    setOrders(dbService.getOrders());
    setBookings(dbService.getBookings());
    setSubscriptions(dbService.getSubscriptions());
    setPayments(dbService.getPayments());
    setAnalytics(dbService.getAnalytics());
  };

  useEffect(() => {
    if (isAdmin) {
      loadAllData();
    }
  }, [isAdmin, activeTab]);

  const showNotification = (text: string, type: 'success' | 'error' = 'success') => {
    setNotification({ text, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // --- CRUD Operations: Products ---
  const handleOpenProductModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod);
      setProductForm({ ...prod });
    } else {
      setEditingProduct(null);
      setProductForm({
        name: '', description: '', price: 0, unit: '', category: 'Milk', stock: 100, image: '', featured: false,
        nutrition: { fat: '4g', protein: '3g', carbs: '4g', calcium: '120mg', energy: '60 kcal' }
      });
    }
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingProduct ? editingProduct.id : 'p_' + Math.random().toString(36).substr(2, 9);
    
    const finalProduct: Product = {
      ...(productForm as Product),
      id,
      rating: editingProduct ? editingProduct.rating : 4.5,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 0,
      longDescription: productForm.longDescription || productForm.description
    };

    dbService.saveProduct(finalProduct);
    loadAllData();
    setIsProductModalOpen(false);
    showNotification(`Product "${finalProduct.name}" ${editingProduct ? 'updated' : 'created'} successfully.`);
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete the product "${name}"?`)) {
      dbService.deleteProduct(id);
      loadAllData();
      showNotification(`Product "${name}" deleted.`, 'success');
    }
  };

  // --- Actions: Update Order Status ---
  const handleUpdateOrderStatus = (order: Order, newStatus: Order['status']) => {
    const updatedOrder = { ...order, status: newStatus };
    dbService.saveOrder(updatedOrder);
    loadAllData();
    showNotification(`Order ${order.id.toUpperCase()} marked as ${newStatus}.`);
  };

  // --- Actions: Update Booking Status ---
  const handleUpdateBookingStatus = (booking: Booking, newStatus: Booking['status']) => {
    const updatedBooking = { ...booking, status: newStatus };
    dbService.saveBooking(updatedBooking);
    loadAllData();
    showNotification(`Booking pass ${booking.id.toUpperCase()} is now ${newStatus}.`);
  };

  // --- Actions: Update Subscription Status ---
  const handleUpdateSubStatus = (sub: Subscription, newStatus: Subscription['status']) => {
    const updatedSub = { ...sub, status: newStatus };
    dbService.saveSubscription(updatedSub);
    loadAllData();
    showNotification(`Subscription plan ${sub.id.toUpperCase()} updated to ${newStatus}.`);
  };

  // --- Actions: Inventory Quick Stock Update ---
  const handleQuickStockUpdate = (productId: string, amountStr: string) => {
    const amount = parseInt(amountStr);
    if (isNaN(amount)) return;
    const prod = dbService.getProductById(productId);
    if (prod) {
      prod.stock = Math.max(0, prod.stock + amount);
      dbService.saveProduct(prod);
      loadAllData();
      showNotification(`Stock for ${prod.name} updated by ${amount > 0 ? '+' : ''}${amount} units.`);
    }
  };

  if (!isAdmin || !user) return null;

  const COLORS = ['#047857', '#fbbf24', '#3b82f6', '#ec4899', '#8b5cf6', '#14b8a6'];

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans text-slate-700">
      
      {/* 1. Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col fixed inset-y-0 left-0 z-20">
        {/* Sidebar Header */}
        <div className="h-20 flex items-center px-6 border-b border-slate-800 bg-slate-950 text-white">
          <ShieldCheck className="h-7 w-7 text-emerald-500 mr-2" />
          <div className="leading-none">
            <span className="font-bold font-serif text-lg text-white">FarmFresh</span>
            <span className="text-amber-400 font-bold block text-[10px] tracking-widest uppercase">Admin Panel</span>
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-grow p-4 space-y-1 text-sm font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'overview' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <LayoutDashboard className="h-5 w-5" /> <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'products' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <Box className="h-5 w-5" /> <span>Manage Products</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'orders' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <ShoppingBag className="h-5 w-5" /> <span>Manage Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subscriptions')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'subscriptions' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <RefreshCw className="h-5 w-5" /> <span>Subscriptions ({subscriptions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'bookings' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <Calendar className="h-5 w-5" /> <span>Manage Bookings ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'payments' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <CreditCard className="h-5 w-5" /> <span>Payment Records</span>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition hover:bg-slate-800 hover:text-white ${
              activeTab === 'inventory' ? 'bg-emerald-800 text-white shadow-md' : ''
            }`}
          >
            <Package className="h-5 w-5" /> <span>Inventory & Stock</span>
          </button>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <div className="bg-emerald-600 text-white p-1.5 rounded-full"><User className="h-3 w-3" /></div>
            <div>
              <p className="font-bold text-slate-300 truncate max-w-[120px]">{user.name}</p>
              <p className="text-[10px] text-slate-500">Administrator</p>
            </div>
          </div>
          <button 
            onClick={() => { logout(); navigate('/'); }}
            className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-slate-800 transition"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* 2. Main Dashboard Content Area */}
      <main className="flex-grow pl-64 min-h-screen">
        
        {/* Sticky Header */}
        <header className="h-20 bg-white border-b px-8 flex items-center justify-between fixed top-0 right-0 left-64 z-10 shadow-sm">
          <div className="flex items-center space-x-1.5 text-slate-400 text-sm">
            <span>Admin</span> <ChevronRight className="h-4 w-4" />
            <span className="capitalize font-bold text-slate-700">{activeTab}</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded border border-emerald-100 flex items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 mr-1.5 animate-pulse"></span>
              Live DB Session
            </span>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-800">{user.name}</p>
              <p className="text-[11px] text-slate-400">{user.email}</p>
            </div>
          </div>
        </header>

        {/* Dynamic Inner Content (Starts at padding-top 20 to clear fixed header) */}
        <div className="p-8 pt-28 max-w-full">
          
          {/* Global Notification Toast */}
          {notification && (
            <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-2xl border-l-4 border-emerald-500 flex items-center space-x-2 text-sm font-medium animate-scale-in">
              <Check className="h-5 w-5 text-emerald-500" />
              <span>{notification.text}</span>
            </div>
          )}

          {/* =========================================
              VIEW: OVERVIEW / ANALYTICS
              ========================================= */}
          {activeTab === 'overview' && analytics && (
            <div className="space-y-6 animate-fade-in">
              {/* Stat Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Revenue</span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">₹{analytics.totalRevenue.toFixed(2)}</h3>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center"><TrendingUp className="h-3 w-3 mr-1" /> +12.5% vs last month</p>
                  </div>
                  <div className="bg-emerald-50 p-3 rounded-lg text-emerald-700"><DollarSign className="h-6 w-6" /></div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders</span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{analytics.totalOrders}</h3>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center"><TrendingUp className="h-3 w-3 mr-1" /> +8.3% vs last month</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg text-blue-700"><ShoppingCart className="h-6 w-6" /></div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Subs</span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{analytics.activeSubscriptions}</h3>
                    <p className="text-[10px] text-amber-600 font-bold mt-1 flex items-center"><TrendingUp className="h-3 w-3 mr-1" /> +15.1% vs last month</p>
                  </div>
                  <div className="bg-amber-50 p-3 rounded-lg text-amber-700"><RefreshCw className="h-6 w-6" /></div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Bookings</span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{analytics.totalBookings}</h3>
                    <p className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center"><TrendingUp className="h-3 w-3 mr-1" /> +5.0% vs last month</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg text-purple-700"><Calendar className="h-6 w-6" /></div>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Line Chart - Sales Trend */}
                <div className="lg:col-span-8 bg-white p-6 rounded-xl shadow-sm border flex flex-col">
                  <h3 className="font-serif font-bold text-base text-slate-800 mb-6">Revenue & Sales Trends</h3>
                  <div className="flex-grow h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={analytics.salesTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#047857" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#047857" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                        <Area type="monotone" dataKey="sales" name="Store Sales (₹)" stroke="#047857" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                        <Area type="monotone" dataKey="subscriptions" name="Subscriptions (₹)" stroke="#fbbf24" strokeWidth={2} fillOpacity={1} fill="url(#colorSub)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Pie Chart - Category Sales */}
                <div className="lg:col-span-4 bg-white p-6 rounded-xl shadow-sm border flex flex-col">
                  <h3 className="font-serif font-bold text-base text-slate-800 mb-6">Sales by Category</h3>
                  <div className="flex-grow h-[240px] flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={analytics.categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          fill="#8884d8"
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {analytics.categoryData.map((_entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `₹${value}`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Custom Legend */}
                  <div className="grid grid-cols-2 gap-2 text-xs pt-4 border-t border-slate-100">
                    {analytics.categoryData.map((entry: any, index: number) => (
                      <div key={entry.name} className="flex items-center space-x-2">
                        <span className="h-3 w-3 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                        <span className="truncate text-slate-600 font-medium">{entry.name}: ₹{entry.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Lower Section: Inventory Alerts & Recent Payments */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Low Stock Alerts */}
                <div className="lg:col-span-5 bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex justify-between items-center border-b pb-4 mb-4">
                    <h3 className="font-serif font-bold text-base text-slate-800 flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      <span>Low Stock Alerts</span>
                    </h3>
                    <button onClick={() => setActiveTab('inventory')} className="text-xs font-bold text-emerald-800 hover:underline">Manage Stock</button>
                  </div>
                  
                  {analytics.lowStockProducts.length === 0 ? (
                    <div className="p-4 text-center text-sm text-slate-400 bg-emerald-50/20 border border-emerald-100 rounded-lg">
                      <Check className="h-5 w-5 text-emerald-600 mx-auto mb-1" />
                      All inventory levels are optimal. No low stock alerts!
                    </div>
                  ) : (
                    <div className="divide-y text-xs">
                      {analytics.lowStockProducts.map((p: Product) => (
                        <div key={p.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                          <div className="flex items-center space-x-3">
                            <img src={p.image} alt={p.name} className="w-8 h-8 object-cover rounded border" />
                            <div>
                              <p className="font-bold text-slate-800">{p.name}</p>
                              <p className="text-[10px] text-slate-400">ID: {p.id.toUpperCase()} • {p.unit}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="bg-red-50 text-red-700 font-extrabold px-2 py-0.5 rounded border border-red-100">
                              {p.stock} Left
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Payments */}
                <div className="lg:col-span-7 bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex justify-between items-center border-b pb-4 mb-4">
                    <h3 className="font-serif font-bold text-base text-slate-800 flex items-center space-x-2">
                      <CreditCard className="h-5 w-5 text-emerald-700" />
                      <span>Recent Transactions</span>
                    </h3>
                    <button onClick={() => setActiveTab('payments')} className="text-xs font-bold text-emerald-800 hover:underline">View All</button>
                  </div>

                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b text-slate-400 font-bold uppercase tracking-wider">
                          <th className="pb-2">TXN ID</th>
                          <th className="pb-2">Customer</th>
                          <th className="pb-2">Type</th>
                          <th className="pb-2">Amount</th>
                          <th className="pb-2 text-right">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {analytics.recentPayments.slice(0, 5).map((p: PaymentRecord) => (
                          <tr key={p.id} className="hover:bg-slate-50">
                            <td className="py-3 font-mono text-[10px] text-slate-400">{p.razorpayPaymentId}</td>
                            <td className="py-3 font-bold text-slate-800">{p.customerName}</td>
                            <td className="py-3">
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border ${
                                p.type === 'subscription' ? 'bg-amber-50 text-amber-700 border-amber-100' : p.type === 'order' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-purple-50 text-purple-700 border-purple-100'
                              }`}>
                                {p.type}
                              </span>
                            </td>
                            <td className="py-3 font-extrabold text-slate-900">₹{p.amount}</td>
                            <td className="py-3 text-right text-slate-400">{new Date(p.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* =========================================
              VIEW: PRODUCTS CRUD
              ========================================= */}
          {activeTab === 'products' && (
            <div className="bg-white rounded-xl shadow-sm border p-6 animate-fade-in">
              <div className="flex justify-between items-center pb-4 border-b mb-6">
                <div>
                  <h2 className="font-serif font-bold text-2xl text-slate-800">Product Management</h2>
                  <p className="text-slate-400 text-xs mt-1">Create, update, or remove items from the dairy catalogue.</p>
                </div>
                <button
                  onClick={() => handleOpenProductModal()}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 px-4 rounded-lg flex items-center space-x-1 shadow transition text-sm"
                >
                  <Plus className="h-4 w-4" /> <span>Add New Product</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto text-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b text-slate-500 font-bold text-xs uppercase tracking-wider">
                      <th className="p-4 w-20">Image</th>
                      <th className="p-4">Product Details</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price / Unit</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60">
                        <td className="p-4">
                          <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded border shadow-sm bg-slate-200" />
                        </td>
                        <td className="p-4">
                          <p className="font-bold text-slate-800">{p.name}</p>
                          <p className="text-xs text-slate-400 line-clamp-1 max-w-[200px]">{p.description}</p>
                          <span className="text-[10px] font-mono bg-slate-100 text-slate-400 px-1 rounded uppercase">ID: {p.id}</span>
                        </td>
                        <td className="p-4">
                          <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium text-xs border border-slate-200">
                            {p.category}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="font-extrabold text-slate-900 text-base">₹{p.price}</p>
                          <p className="text-[11px] text-slate-400">per {p.unit}</p>
                        </td>
                        <td className="p-4">
                          <span className={`font-bold px-2 py-0.5 rounded text-xs border ${
                            p.stock > 50 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : p.stock > 0 ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-red-50 text-red-700 border-red-100'
                          }`}>
                            {p.stock}
                          </span>
                        </td>
                        <td className="p-4">
                          {p.featured ? (
                            <span className="text-emerald-700 font-bold text-xs flex items-center"><Check className="h-3.5 w-3.5 mr-1" /> Featured</span>
                          ) : (
                            <span className="text-slate-300 text-xs">-</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center space-x-2">
                            <button
                              onClick={() => handleOpenProductModal(p)}
                              className="p-1.5 bg-slate-100 border hover:bg-emerald-50 hover:border-emerald-200 text-slate-600 hover:text-emerald-700 rounded transition"
                              title="Edit Product"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="p-1.5 bg-slate-100 border hover:bg-red-50 hover:border-red-200 text-slate-600 hover:text-red-500 rounded transition"
                              title="Delete Product"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================
              VIEW: ORDERS MANAGEMENT
              ========================================= */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-xl shadow-sm border p-6 animate-fade-in">
              <div className="pb-4 border-b mb-6">
                <h2 className="font-serif font-bold text-2xl text-slate-800">Order Fulfilment Board</h2>
                <p className="text-slate-400 text-xs mt-1">Review and update delivery progress for customer cart orders.</p>
              </div>

              {orders.length === 0 ? (
                <div className="text-center text-slate-400 py-10 bg-slate-50 border border-dashed rounded-xl">No orders available in DB.</div>
              ) : (
                <div className="overflow-x-auto text-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="p-4">Order Details</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Products Ordered</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Status Update</th>
                        <th className="p-4 text-center">Shipping Label</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.map((o) => (
                        <tr key={o.id} className="hover:bg-slate-50/60">
                          <td className="p-4 align-top">
                            <span className="font-mono font-bold text-slate-800 uppercase text-xs">{o.id}</span>
                            <p className="text-[11px] text-slate-400 mt-0.5">Time: {new Date(o.createdAt).toLocaleDateString()}</p>
                            <p className="text-[10px] bg-slate-100 px-1 border rounded w-fit text-slate-400 font-mono mt-2 select-all">PAY_ID: {o.paymentId}</p>
                          </td>
                          <td className="p-4 align-top">
                            <p className="font-bold text-slate-800">{o.customerName}</p>
                            <p className="text-xs text-slate-400">{o.customerEmail}</p>
                            <p className="text-xs text-slate-500 mt-1 font-semibold">📞 {o.address.phone}</p>
                          </td>
                          <td className="p-4 align-top">
                            <div className="space-y-1 text-xs">
                              {o.items.map((item, index) => (
                                <div key={index} className="text-slate-600 flex justify-between gap-4 max-w-[200px]">
                                  <span className="truncate">• {item.productName}</span>
                                  <span className="font-bold text-slate-800">x{item.quantity}</span>
                                </div>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 align-top">
                            <p className="font-extrabold text-slate-900 text-base">₹{o.totalAmount.toFixed(1)}</p>
                            <span className="bg-emerald-50 text-emerald-800 font-bold border border-emerald-100 text-[10px] px-1.5 py-0.5 rounded uppercase">PAID</span>
                          </td>
                          <td className="p-4 align-top">
                            <select
                              value={o.status}
                              onChange={(e) => handleUpdateOrderStatus(o, e.target.value as any)}
                              className={`text-xs font-bold border rounded p-1.5 focus:outline-none transition ${
                                o.status === 'delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                                o.status === 'processing' ? 'bg-amber-50 text-amber-800 border-amber-300' :
                                o.status === 'shipped' ? 'bg-blue-50 text-blue-800 border-blue-300' : 'bg-red-50 text-red-800 border-red-300'
                              }`}
                            >
                              <option value="pending">Pending Review</option>
                              <option value="processing">Processing (Packing)</option>
                              <option value="shipped">Shipped (Out for Delivery)</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-4 align-top text-center">
                            <button
                              onClick={() => alert(`Printing detailed packing slip for ${o.id.toUpperCase()}...\nAddress: ${o.address.street}, ${o.address.city} (${o.address.pincode})\nItems count: ${o.items.length}`)}
                              className="text-xs bg-slate-100 hover:bg-slate-200 border px-2.5 py-1.5 rounded font-bold transition flex items-center justify-center space-x-1 mx-auto"
                            >
                              <Package className="h-3.5 w-3.5" /> <span>Print Slip</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* =========================================
              VIEW: SUBSCRIPTIONS MANAGEMENT
              ========================================= */}
          {activeTab === 'subscriptions' && (
            <div className="bg-white rounded-xl shadow-sm border p-6 animate-fade-in">
              <div className="pb-4 border-b mb-6">
                <h2 className="font-serif font-bold text-2xl text-slate-800">Recurring Subscriptions</h2>
                <p className="text-slate-400 text-xs mt-1">Review active milk subscriptions, daily quantity quotas, and delivery slots.</p>
              </div>

              {subscriptions.length === 0 ? (
                <div className="text-center text-slate-400 py-10 bg-slate-50 border border-dashed rounded-xl">No subscriptions recorded yet.</div>
              ) : (
                <div className="overflow-x-auto text-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="p-4">Sub ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Subscription Plan</th>
                        <th className="p-4">Delivery Slot</th>
                        <th className="p-4">Total Paid</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-center">Admin Override</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {subscriptions.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50/60">
                          <td className="p-4 font-mono text-xs text-slate-400 uppercase font-bold">{s.id}</td>
                          <td className="p-4">
                            <p className="font-bold text-slate-800">{s.customerName}</p>
                            <p className="text-xs text-slate-400">{s.customerEmail}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-bold text-slate-800">{s.productName}</p>
                            <p className="text-xs text-emerald-800 font-semibold">{s.quantity}L per delivery • <span className="capitalize">{s.frequency}</span></p>
                          </td>
                          <td className="p-4 text-xs">
                            <p className="capitalize font-bold text-slate-700">{s.deliveryTime} Slot</p>
                            <p className="text-[10px] text-slate-400">Ends: {s.nextBillingDate}</p>
                          </td>
                          <td className="p-4 font-bold text-slate-900">₹{s.totalPaid}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                              s.status === 'active' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : s.status === 'paused' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                            }`}>
                              {s.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center justify-center gap-1">
                              {s.status === 'active' && (
                                <button
                                  onClick={() => handleUpdateSubStatus(s, 'paused')}
                                  className="text-[10px] font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 p-1 px-1.5 rounded flex items-center"
                                  title="Force Pause Plan"
                                >
                                  Pause
                                </button>
                              )}
                              {s.status === 'paused' && (
                                <button
                                  onClick={() => handleUpdateSubStatus(s, 'active')}
                                  className="text-[10px] font-bold bg-emerald-800 hover:bg-emerald-900 text-white p-1 px-1.5 rounded flex items-center"
                                  title="Force Activate Plan"
                                >
                                  Activate
                                </button>
                              )}
                              {s.status !== 'cancelled' && (
                                <button
                                  onClick={() => handleUpdateSubStatus(s, 'cancelled')}
                                  className="text-[10px] font-bold bg-white hover:bg-red-50 text-red-500 border border-red-200 p-1 px-1.5 rounded flex items-center"
                                  title="Cancel Sub"
                                >
                                  Cancel
                                </button>
                              )}
                              {s.status === 'cancelled' && <span className="text-xs text-slate-300 font-medium">Terminated</span>}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* =========================================
              VIEW: BOOKINGS MANAGEMENT
              ========================================= */}
          {activeTab === 'bookings' && (
            <div className="bg-white rounded-xl shadow-sm border p-6 animate-fade-in">
              <div className="pb-4 border-b mb-6">
                <h2 className="font-serif font-bold text-2xl text-slate-800">Farm Visit Bookings</h2>
                <p className="text-slate-400 text-xs mt-1">Manage guest lists, arrival times, and refundable visit passes.</p>
              </div>

              {bookings.length === 0 ? (
                <div className="text-center text-slate-400 py-10 bg-slate-50 border border-dashed rounded-xl">No visitor bookings found.</div>
              ) : (
                <div className="overflow-x-auto text-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="p-4">Pass ID</th>
                        <th className="p-4">Visitor</th>
                        <th className="p-4">Date & Time</th>
                        <th className="p-4">Guests</th>
                        <th className="p-4">Farming Notes</th>
                        <th className="p-4">Action Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bookings.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-50/60">
                          <td className="p-4 font-mono text-xs text-slate-400 uppercase font-bold">{b.id}</td>
                          <td className="p-4">
                            <p className="font-bold text-slate-800">{b.customerName}</p>
                            <p className="text-xs text-slate-500 font-medium">📞 {b.customerPhone || b.customerEmail}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-bold text-slate-800">{new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                            <p className="text-xs text-amber-600 font-semibold">{b.time}</p>
                          </td>
                          <td className="p-4 font-bold text-slate-800 text-base">{b.guests} <span className="text-xs text-slate-400 font-normal">Pax</span></td>
                          <td className="p-4 text-xs text-slate-500 italic max-w-[200px] truncate" title={b.notes}>
                            {b.notes ? `"${b.notes}"` : '-'}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-1">
                              {b.status === 'pending' && (
                                <button
                                  onClick={() => handleUpdateBookingStatus(b, 'confirmed')}
                                  className="text-xs bg-emerald-800 hover:bg-emerald-900 text-white font-bold p-1 px-2 rounded transition"
                                >
                                  Confirm Pass
                                </button>
                              )}
                              {b.status === 'confirmed' && (
                                <button
                                  onClick={() => handleUpdateBookingStatus(b, 'completed')}
                                  className="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold p-1 px-2 rounded transition"
                                >
                                  Mark Attended
                                </button>
                              )}
                              {b.status === 'completed' && (
                                <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-xs font-bold border border-slate-200 uppercase tracking-wider flex items-center">
                                  <Check className="h-3 w-3 mr-1" /> Attended
                                </span>
                              )}
                              {b.status === 'cancelled' && (
                                <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs font-bold border border-red-100 uppercase tracking-wider flex items-center">
                                  <X className="h-3 w-3 mr-1" /> Revoked
                                </span>
                              )}
                              {(b.status === 'confirmed' || b.status === 'pending') && (
                                <button
                                  onClick={() => handleUpdateBookingStatus(b, 'cancelled')}
                                  className="text-xs bg-white hover:bg-red-50 border border-red-200 text-red-500 font-bold p-1 px-1.5 rounded transition"
                                  title="Cancel Visit"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* =========================================
              VIEW: PAYMENT RECORDS
              ========================================= */}
          {activeTab === 'payments' && (
            <div className="bg-white rounded-xl shadow-sm border p-6 animate-fade-in">
              <div className="pb-4 border-b mb-6">
                <h2 className="font-serif font-bold text-2xl text-slate-800">Payment Gateway Audit</h2>
                <p className="text-slate-400 text-xs mt-1">Read-only transaction log synced instantly from Razorpay webhooks.</p>
              </div>

              <div className="overflow-x-auto text-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b text-slate-500 font-bold text-xs uppercase tracking-wider">
                      <th className="p-4">Invoice / Txn ID</th>
                      <th className="p-4">Payer</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Gateway Method</th>
                      <th className="p-4">Amount Paid</th>
                      <th className="p-4">Settlement Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payments.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60">
                        <td className="p-4 align-top font-mono">
                          <span className="text-[10px] text-slate-400 block">DB_ID: {p.id.toUpperCase()}</span>
                          <span className="font-bold text-slate-800 font-mono text-xs">{p.razorpayPaymentId}</span>
                        </td>
                        <td className="p-4 align-top font-bold text-slate-800">{p.customerName}</td>
                        <td className="p-4 align-top">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border tracking-wider ${
                            p.type === 'subscription' ? 'bg-amber-50 text-amber-700 border-amber-100' : p.type === 'order' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-purple-50 text-purple-700 border-purple-100'
                          }`}>
                            {p.type}
                          </span>
                        </td>
                        <td className="p-4 align-top text-xs text-slate-600 font-medium">{p.method} <span className="text-[10px] bg-slate-100 text-slate-400 px-1 rounded ml-1 border font-normal">Razorpay-Core</span></td>
                        <td className="p-4 align-top font-extrabold text-slate-900 text-base">₹{p.amount.toFixed(1)}</td>
                        <td className="p-4 align-top text-xs text-slate-400">{new Date(p.createdAt).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =========================================
              VIEW: INVENTORY MANAGEMENT
              ========================================= */}
          {activeTab === 'inventory' && (
            <div className="bg-white rounded-xl shadow-sm border p-6 animate-fade-in">
              <div className="pb-4 border-b mb-6">
                <h2 className="font-serif font-bold text-2xl text-slate-800">Inventory & Stock Controls</h2>
                <p className="text-slate-400 text-xs mt-1">Review live stock counts, and manually inject new quantities directly to items.</p>
              </div>

              {/* Low stock notice */}
              {analytics && analytics.lowStockProducts.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start space-x-3 text-sm text-amber-800 mb-6">
                  <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0 animate-pulse" />
                  <div>
                    <p className="font-bold">Critical Stock Action Required!</p>
                    <p className="text-xs text-amber-700 leading-tight">We have {analytics.lowStockProducts.length} dairy item(s) running below safe quotas (50 units). Please replenish stock counts to prevent e-commerce checkout blockages.</p>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto text-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b text-slate-500 font-bold text-xs uppercase tracking-wider">
                      <th className="p-4">SKU Code</th>
                      <th className="p-4">Product Name</th>
                      <th className="p-4">Current Stock</th>
                      <th className="p-4">Safety Quota</th>
                      <th className="p-4">Status Alert</th>
                      <th className="p-4 text-center">Increment Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60">
                        <td className="p-4 font-mono font-bold text-slate-400 text-xs uppercase">{p.id}</td>
                        <td className="p-4">
                          <p className="font-bold text-slate-800">{p.name}</p>
                          <p className="text-[11px] text-slate-400">{p.category} • {p.unit}</p>
                        </td>
                        <td className="p-4 font-extrabold text-slate-900 text-base">{p.stock}</td>
                        <td className="p-4 text-slate-400 font-medium">50 Units</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                            p.stock > 100 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : p.stock >= 50 ? 'bg-blue-50 text-blue-700 border-blue-100' : p.stock > 0 ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-red-50 text-red-700 border-red-100'
                          }`}>
                            {p.stock > 100 ? 'Optimal' : p.stock >= 50 ? 'Satisfactory' : p.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-1 max-w-[150px] mx-auto">
                            <button
                              onClick={() => handleQuickStockUpdate(p.id, '50')}
                              className="text-[11px] bg-slate-100 hover:bg-emerald-800 hover:text-white border p-1 rounded font-bold transition flex-1"
                            >
                              +50
                            </button>
                            <button
                              onClick={() => handleQuickStockUpdate(p.id, '100')}
                              className="text-[11px] bg-slate-100 hover:bg-emerald-800 hover:text-white border p-1 rounded font-bold transition flex-1"
                            >
                              +100
                            </button>
                            <button
                              onClick={() => {
                                const custom = prompt(`Enter custom stock adjustment for ${p.name} (e.g. 200 or -50):`);
                                if (custom) handleQuickStockUpdate(p.id, custom);
                              }}
                              className="text-[11px] bg-slate-200 hover:bg-slate-800 hover:text-white border p-1 px-1.5 rounded font-bold transition"
                            >
                              Custom
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* =========================================
          PRODUCT CRUD MODAL (Floating)
          ========================================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full my-8 animate-scale-in">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-4 px-6 flex justify-between items-center rounded-t-xl border-b border-slate-800">
              <h3 className="font-serif font-bold text-lg flex items-center space-x-2">
                <Box className="h-5 w-5 text-emerald-400" />
                <span>{editingProduct ? `Edit Product: ${editingProduct.name}` : 'Create New Product'}</span>
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveProduct} className="p-6 text-slate-700 text-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Product Title</label>
                  <input
                    type="text" required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                    placeholder="e.g. A2 Desi Cow Milk"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  >
                    <option value="Milk">Milk</option>
                    <option value="Ghee">Ghee</option>
                    <option value="Curd">Curd</option>
                    <option value="Paneer">Paneer</option>
                    <option value="Butter">Butter</option>
                    <option value="Sweets">Sweets</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Short Description</label>
                <textarea
                  required rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  placeholder="Summarized card description..."
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Price (₹)</label>
                  <input
                    type="number" required min="1"
                    value={productForm.price || ''}
                    onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Unit Description</label>
                  <input
                    type="text" required
                    value={productForm.unit}
                    onChange={(e) => setProductForm({ ...productForm, unit: e.target.value })}
                    className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                    placeholder="e.g. 1 Litre, 500g Tub"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Stock Count</label>
                  <input
                    type="number" required min="0"
                    value={productForm.stock || ''}
                    onChange={(e) => setProductForm({ ...productForm, stock: parseInt(e.target.value) || 0 })}
                    className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  />
                </div>
                <div className="flex items-center h-full pt-5">
                  <label className="flex items-center space-x-2 font-bold text-slate-700 select-none cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.featured}
                      onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                      className="h-4 w-4 text-emerald-800 focus:ring-emerald-800 border-slate-300 rounded cursor-pointer"
                    />
                    <span>Featured Item</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Product Image URL</label>
                <input
                  type="url" required
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="w-full border p-2 rounded bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              {/* Nutrition Inputs */}
              <div className="border p-4 rounded-lg bg-slate-50">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider border-b pb-1.5 mb-3">Nutritional Profile (per 100g approx)</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Energy</label>
                    <input
                      type="text" required
                      value={productForm.nutrition?.energy}
                      onChange={(e) => setProductForm({ ...productForm, nutrition: { ...productForm.nutrition!, energy: e.target.value } })}
                      className="w-full border p-1 text-xs rounded"
                      placeholder="e.g. 60 kcal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Protein</label>
                    <input
                      type="text" required
                      value={productForm.nutrition?.protein}
                      onChange={(e) => setProductForm({ ...productForm, nutrition: { ...productForm.nutrition!, protein: e.target.value } })}
                      className="w-full border p-1 text-xs rounded"
                      placeholder="e.g. 3.4g"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Fats</label>
                    <input
                      type="text" required
                      value={productForm.nutrition?.fat}
                      onChange={(e) => setProductForm({ ...productForm, nutrition: { ...productForm.nutrition!, fat: e.target.value } })}
                      className="w-full border p-1 text-xs rounded"
                      placeholder="e.g. 4.1g"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Carbs</label>
                    <input
                      type="text" required
                      value={productForm.nutrition?.carbs}
                      onChange={(e) => setProductForm({ ...productForm, nutrition: { ...productForm.nutrition!, carbs: e.target.value } })}
                      className="w-full border p-1 text-xs rounded"
                      placeholder="e.g. 4.7g"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Calcium</label>
                    <input
                      type="text" required
                      value={productForm.nutrition?.calcium}
                      onChange={(e) => setProductForm({ ...productForm, nutrition: { ...productForm.nutrition!, calcium: e.target.value } })}
                      className="w-full border p-1 text-xs rounded"
                      placeholder="e.g. 120mg"
                    />
                  </div>
                </div>
              </div>

              {/* Form Footer Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button" onClick={() => setIsProductModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2 px-4 rounded border transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2 px-4 rounded shadow transition"
                >
                  {editingProduct ? 'Save Changes' : 'Add Product'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
