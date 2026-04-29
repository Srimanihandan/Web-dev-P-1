// FarmFresh Dairy - Mock Database Service using LocalStorage
// This simulates a MongoDB backend, API responses, and database transactions

export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  category: 'Milk' | 'Ghee' | 'Curd' | 'Paneer' | 'Butter' | 'Sweets';
  price: number;
  unit: string; // e.g., '1 Litre', '500 ml', '500g', '1kg'
  stock: number;
  image: string;
  featured: boolean;
  nutrition: {
    fat: string;
    protein: string;
    carbs: string;
    calcium: string;
    energy: string;
  };
  rating: number;
  reviewsCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    pincode: string;
    state: string;
  };
  role: 'customer' | 'admin';
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  unit: string;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  deliveryCharge: number;
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'failed';
  paymentMethod: string;
  paymentId: string;
  address: {
    street: string;
    city: string;
    pincode: string;
    phone: string;
  };
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  productId: string;
  productName: string;
  quantity: number; // e.g. 2 bottles
  unit: string;
  frequency: 'daily' | 'alternate' | 'weekly' | 'weekdays';
  deliveryTime: 'morning' | 'evening';
  status: 'active' | 'paused' | 'cancelled';
  startDate: string;
  nextBillingDate: string;
  pricePerDelivery: number;
  totalPaid: number;
  createdAt: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string; // or subscriptionId
  type: 'order' | 'subscription' | 'booking';
  customerName: string;
  amount: number;
  method: 'UPI' | 'Card' | 'Netbanking' | 'Wallet';
  status: 'success' | 'failed' | 'refunded';
  razorpayPaymentId: string;
  createdAt: string;
}

// Initial Data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'A2 Desi Cow Milk',
    description: '100% pure, unadulterated fresh A2 milk from grass-fed Gir cows. Delivered within 12 hours of milking.',
    longDescription: 'Our A2 Desi Cow Milk comes from indigenous Gir cows, known for producing milk rich in A2 beta-casein protein. We follow strict zero-contact milking processes, ensuring that the milk is chilled immediately to 4°C to retain its freshness. No hormones, no antibiotics, no preservatives - just pure, organic goodness as nature intended.',
    category: 'Milk',
    price: 85,
    unit: '1 Litre Glass Bottle',
    stock: 120,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=600',
    featured: true,
    nutrition: { fat: '4.2g', protein: '3.4g', carbs: '4.7g', calcium: '120mg', energy: '68 kcal' },
    rating: 4.9,
    reviewsCount: 342
  },
  {
    id: 'p2',
    name: 'Pure Vedic Bilona Ghee',
    description: 'Traditional hand-churned ghee made from A2 curd. Immense health benefits and rich aroma.',
    longDescription: 'Our Vedic Bilona Ghee is prepared using the traditional ancient method. A2 milk is boiled, converted to curd, and then the curd is hand-churned to obtain makkhan (butter). This makkhan is then slow-cooked in earthen pots over firewood to produce golden, aromatic, granular ghee. It takes 25-30 litres of A2 milk to make just 1 litre of our Bilona Ghee.',
    category: 'Ghee',
    price: 1850,
    unit: '1 Kg Glass Jar',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1622484211148-71337482458a?auto=format&fit=crop&q=80&w=600',
    featured: true,
    nutrition: { fat: '99.8g', protein: '0g', carbs: '0g', calcium: '0mg', energy: '898 kcal' },
    rating: 4.8,
    reviewsCount: 189
  },
  {
    id: 'p3',
    name: 'Fresh Organic Paneer',
    description: 'Soft, creamy, melt-in-the-mouth paneer made from fresh A2 cow milk. Low fat, high protein.',
    longDescription: 'Handcrafted daily using only pure lemon juice to curdle fresh, hot A2 cow milk. Our cottage cheese is pressed traditionally in muslin cloth. It contains no starch, no chemicals, and no preservatives, giving you the softest, most delicious paneer you have ever tasted. Packed with high-quality whey protein.',
    category: 'Paneer',
    price: 140,
    unit: '200g Vacuum Pack',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1549446303-34e8574c802e?auto=format&fit=crop&q=80&w=600',
    featured: true,
    nutrition: { fat: '21g', protein: '18.5g', carbs: '2.4g', calcium: '320mg', energy: '275 kcal' },
    rating: 4.7,
    reviewsCount: 220
  },
  {
    id: 'p4',
    name: 'Thick Farm Fresh Curd',
    description: 'Naturally fermented, thick set curd made with A2 cow milk. Rich in gut-friendly probiotics.',
    longDescription: 'Our curd is set naturally from fresh A2 milk, creating a perfectly thick, creamy texture and mildly sour, pleasing taste. It is packed with live probiotic cultures that aid digestion and boost gut health. Absolutely no gelatin, thickeners, or artificial additives are used.',
    category: 'Curd',
    price: 60,
    unit: '500g Tub',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1488477126128-53f7a15633a2?auto=format&fit=crop&q=80&w=600',
    featured: true,
    nutrition: { fat: '3.8g', protein: '3.5g', carbs: '4.5g', calcium: '140mg', energy: '62 kcal' },
    rating: 4.6,
    reviewsCount: 145
  },
  {
    id: 'p5',
    name: 'Salted Golden Butter',
    description: 'Creamy, hand-churned butter with a pinch of natural sea salt. Fresh from the farm.',
    longDescription: 'Our farm butter is churned directly from fresh, sweet cream. It has a rich, deep yellow color due to the natural beta-carotene in the grass fed to our cows. Hand-kneaded with high-quality sea salt for that perfect savoury bite. Excellent for baking, cooking, or spreading on warm sourdough toast.',
    category: 'Butter',
    price: 110,
    unit: '200g Pack',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=600',
    featured: false,
    nutrition: { fat: '81g', protein: '0.8g', carbs: '0.1g', calcium: '24mg', energy: '717 kcal' },
    rating: 4.8,
    reviewsCount: 96
  },
  {
    id: 'p6',
    name: 'Kesar Peda (Sweets)',
    description: 'Traditional Indian sweet made by condensing pure A2 milk and infused with premium saffron.',
    longDescription: 'A classic Indian delicacy handcrafted by slow-condensing A2 milk for hours into mawa (khoya), sweetening it subtly, and flavoring it with authentic Kashmiri Kesar (saffron) and green cardamom. It is a melt-in-the-mouth, rich, fudgy sweet that brings back the nostalgia of traditional festive celebrations.',
    category: 'Sweets',
    price: 260,
    unit: '250g Box',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1605197509747-62dc1f3aa7f6?auto=format&fit=crop&q=80&w=600',
    featured: false,
    nutrition: { fat: '14.5g', protein: '9.2g', carbs: '51.5g', calcium: '210mg', energy: '382 kcal' },
    rating: 4.9,
    reviewsCount: 112
  }
];

const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'System Admin',
    email: 'admin@farmfresh.com',
    phone: '9876543210',
    role: 'admin',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'u2',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '9988776655',
    address: {
      street: '102, Green Valley Apartments, MG Road',
      city: 'Bangalore',
      pincode: '560001',
      state: 'Karnataka'
    },
    role: 'customer',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'u3',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '9822114433',
    address: {
      street: 'B-405, Rosewood Residency, HSR Layout',
      city: 'Bangalore',
      pincode: '560102',
      state: 'Karnataka'
    },
    role: 'customer',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    userId: 'u2',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul@example.com',
    customerPhone: '9988776655',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '10:00 AM',
    guests: 4,
    status: 'confirmed',
    notes: 'Family visit with kids. Interested in milking experience.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'b2',
    userId: 'u3',
    customerName: 'Priya Patel',
    customerEmail: 'priya@example.com',
    customerPhone: '9822114433',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    time: '03:00 PM',
    guests: 2,
    status: 'pending',
    notes: 'Anniversary celebration outing.',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
  }
];

const INITIAL_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 's1',
    userId: 'u2',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul@example.com',
    productId: 'p1',
    productName: 'A2 Desi Cow Milk',
    quantity: 2,
    unit: '1 Litre Glass Bottle',
    frequency: 'daily',
    deliveryTime: 'morning',
    status: 'active',
    startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    nextBillingDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    pricePerDelivery: 170, // 85 * 2
    totalPaid: 5100, // 30 days upfront
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 's2',
    userId: 'u3',
    customerName: 'Priya Patel',
    customerEmail: 'priya@example.com',
    productId: 'p1',
    productName: 'A2 Desi Cow Milk',
    quantity: 1,
    unit: '1 Litre Glass Bottle',
    frequency: 'alternate',
    deliveryTime: 'morning',
    status: 'paused',
    startDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    nextBillingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    pricePerDelivery: 85,
    totalPaid: 1275, // 15 days of milk
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'o1',
    userId: 'u2',
    customerName: 'Rahul Sharma',
    customerEmail: 'rahul@example.com',
    items: [
      { productId: 'p2', productName: 'Pure Vedic Bilona Ghee', price: 1850, quantity: 1, unit: '1 Kg Glass Jar', image: 'https://images.unsplash.com/photo-1622484211148-71337482458a?auto=format&fit=crop&q=80&w=600' },
      { productId: 'p3', productName: 'Fresh Organic Paneer', price: 140, quantity: 2, unit: '200g Vacuum Pack', image: 'https://images.unsplash.com/photo-1549446303-34e8574c802e?auto=format&fit=crop&q=80&w=600' }
    ],
    subtotal: 2130,
    tax: 106.5,
    deliveryCharge: 0,
    totalAmount: 2236.5,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'UPI',
    paymentId: 'pay_mock_123456',
    address: {
      street: '102, Green Valley Apartments, MG Road',
      city: 'Bangalore',
      pincode: '560001',
      phone: '9988776655'
    },
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'o2',
    userId: 'u3',
    customerName: 'Priya Patel',
    customerEmail: 'priya@example.com',
    items: [
      { productId: 'p4', productName: 'Thick Farm Fresh Curd', price: 60, quantity: 3, unit: '500g Tub', image: 'https://images.unsplash.com/photo-1488477126128-53f7a15633a2?auto=format&fit=crop&q=80&w=600' },
      { productId: 'p5', productName: 'Salted Golden Butter', price: 110, quantity: 1, unit: '200g Pack', image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=600' }
    ],
    subtotal: 290,
    tax: 14.5,
    deliveryCharge: 30,
    totalAmount: 334.5,
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'Card',
    paymentId: 'pay_mock_654321',
    address: {
      street: 'B-405, Rosewood Residency, HSR Layout',
      city: 'Bangalore',
      pincode: '560102',
      phone: '9822114433'
    },
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay_o1',
    orderId: 'o1',
    type: 'order',
    customerName: 'Rahul Sharma',
    amount: 2236.5,
    method: 'UPI',
    status: 'success',
    razorpayPaymentId: 'pay_mock_123456',
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'pay_s1',
    orderId: 's1',
    type: 'subscription',
    customerName: 'Rahul Sharma',
    amount: 5100,
    method: 'Netbanking',
    status: 'success',
    razorpayPaymentId: 'pay_mock_sub111',
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'pay_o2',
    orderId: 'o2',
    type: 'order',
    customerName: 'Priya Patel',
    amount: 334.5,
    method: 'Card',
    status: 'success',
    razorpayPaymentId: 'pay_mock_654321',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'pay_s2',
    orderId: 's2',
    type: 'subscription',
    customerName: 'Priya Patel',
    amount: 1275,
    method: 'UPI',
    status: 'success',
    razorpayPaymentId: 'pay_mock_sub222',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  }
];

class DBService {
  private getStorage<T>(key: string, initialData: T[]): T[] {
    const data = localStorage.getItem(`farmfresh_${key}`);
    if (!data) {
      localStorage.setItem(`farmfresh_${key}`, JSON.stringify(initialData));
      return initialData;
    }
    return JSON.parse(data);
  }

  private setStorage<T>(key: string, data: T[]): void {
    localStorage.setItem(`farmfresh_${key}`, JSON.stringify(data));
  }

  // Products
  getProducts(): Product[] {
    return this.getStorage<Product>('products', INITIAL_PRODUCTS);
  }

  getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  }

  saveProduct(product: Product): void {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    this.setStorage('products', products);
  }

  deleteProduct(id: string): void {
    const products = this.getProducts().filter(p => p.id !== id);
    this.setStorage('products', products);
  }

  // Users
  getUsers(): User[] {
    return this.getStorage<User>('users', INITIAL_USERS);
  }

  getUserById(id: string): User | undefined {
    return this.getUsers().find(u => u.id === id);
  }

  saveUser(user: User): void {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      users[index] = user;
    } else {
      users.push(user);
    }
    this.setStorage('users', users);
  }

  // Orders
  getOrders(): Order[] {
    return this.getStorage<Order>('orders', INITIAL_ORDERS).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getOrdersByUserId(userId: string): Order[] {
    return this.getOrders().filter(o => o.userId === userId);
  }

  saveOrder(order: Order): void {
    const orders = this.getOrders();
    const index = orders.findIndex(o => o.id === order.id);
    if (index >= 0) {
      orders[index] = order;
    } else {
      orders.unshift(order);
    }
    this.setStorage('orders', orders);

    // Update product stock
    if (index === -1 && order.paymentStatus === 'paid') {
      const products = this.getProducts();
      order.items.forEach(item => {
        const p = products.find(prod => prod.id === item.productId);
        if (p) {
          p.stock = Math.max(0, p.stock - item.quantity);
          this.saveProduct(p);
        }
      });
    }
  }

  // Bookings
  getBookings(): Booking[] {
    return this.getStorage<Booking>('bookings', INITIAL_BOOKINGS).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  getBookingsByUserId(userId: string): Booking[] {
    return this.getBookings().filter(b => b.userId === userId);
  }

  saveBooking(booking: Booking): void {
    const bookings = this.getBookings();
    const index = bookings.findIndex(b => b.id === booking.id);
    if (index >= 0) {
      bookings[index] = booking;
    } else {
      bookings.unshift(booking);
    }
    this.setStorage('bookings', bookings);
  }

  // Subscriptions
  getSubscriptions(): Subscription[] {
    return this.getStorage<Subscription>('subscriptions', INITIAL_SUBSCRIPTIONS).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getSubscriptionsByUserId(userId: string): Subscription[] {
    return this.getSubscriptions().filter(s => s.userId === userId);
  }

  saveSubscription(sub: Subscription): void {
    const subs = this.getSubscriptions();
    const index = subs.findIndex(s => s.id === sub.id);
    if (index >= 0) {
      subs[index] = sub;
    } else {
      subs.unshift(sub);
    }
    this.setStorage('subscriptions', subs);
  }

  // Payments
  getPayments(): PaymentRecord[] {
    return this.getStorage<PaymentRecord>('payments', INITIAL_PAYMENTS).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  savePayment(pay: PaymentRecord): void {
    const payments = this.getPayments();
    payments.unshift(pay);
    this.setStorage('payments', payments);
  }

  // Auth Operations
  register(name: string, email: string, password: string, phone?: string): { user?: User; error?: string } {
    const users = this.getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { error: 'Email already registered.' };
    }
    const newUser: User = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      role: 'customer',
      createdAt: new Date().toISOString()
    };
    // In a real app we would hash the password here
    console.log(`Mock registration for ${email} with password length ${password.length}`);
    users.push(newUser);
    this.setStorage('users', users);
    return { user: newUser };
  }

  login(email: string, password: string): { user?: User; token?: string; error?: string } {
    // Basic mock authentication
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      return { error: 'Invalid email or password.' };
    }

    // Standard passwords for demo: 'admin123' for admin, 'user123' for others
    if (user.role === 'admin' && password !== 'admin123') {
      return { error: 'Invalid admin credentials.' };
    }
    if (user.role === 'customer' && password !== 'user123') {
      return { error: 'Invalid password. Hint: use user123 for demo.' };
    }

    const token = 'jwt_mock_' + Math.random().toString(36).substr(2, 9);
    return { user, token };
  }

  // Analytics Helpers
  getAnalytics() {
    const orders = this.getOrders().filter(o => o.paymentStatus === 'paid');
    const subs = this.getSubscriptions().filter(s => s.status === 'active');
    const bookings = this.getBookings();
    const payments = this.getPayments().filter(p => p.status === 'success');

    const totalSales = orders.reduce((acc, o) => acc + o.totalAmount, 0);
    const totalSubscriptions = subs.reduce((acc, s) => acc + s.totalPaid, 0); // Active subscription revenue
    const totalRevenue = payments.reduce((acc, p) => acc + p.amount, 0);
    
    // Log for analytics or bypass TS unused check
    console.log(`Analytics compiled. Sales: ${totalSales}, Subscriptions: ${totalSubscriptions}`);

    const monthlySales: { [key: string]: number } = {};
    const categorySales: { [key: string]: number } = {};

    payments.forEach(p => {
      const date = new Date(p.createdAt);
      const monthStr = date.toLocaleString('default', { month: 'short' });
      monthlySales[monthStr] = (monthlySales[monthStr] || 0) + p.amount;
    });

    // Let's create proper months in order for charts
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonthIdx = new Date().getMonth();
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const idx = (currentMonthIdx - i + 12) % 12;
      last6Months.push(months[idx]);
    }

    const salesTrend = last6Months.map(m => ({
      name: m,
      sales: Math.round((monthlySales[m] || 0) + Math.random() * 5000 + 15000), // Adding seed data for graph
      subscriptions: Math.round((monthlySales[m] || 0) * 0.4 + Math.random() * 3000 + 8000),
      orders: Math.round((monthlySales[m] || 0) * 0.6 + Math.random() * 2000 + 7000),
    }));

    // Category Sales
    orders.forEach(o => {
      o.items.forEach(item => {
        const prod = this.getProductById(item.productId);
        const cat = prod?.category || 'Other';
        categorySales[cat] = (categorySales[cat] || 0) + (item.price * item.quantity);
      });
    });

    const categoryData = Object.keys(categorySales).map(key => ({
      name: key,
      value: categorySales[key]
    }));

    // If categoryData is empty, use default data
    if (categoryData.length === 0) {
      categoryData.push(
        { name: 'Milk', value: 45000 },
        { name: 'Ghee', value: 35000 },
        { name: 'Paneer', value: 15000 },
        { name: 'Curd', value: 10000 },
        { name: 'Butter', value: 5000 }
      );
    }

    return {
      totalRevenue,
      totalOrders: orders.length,
      activeSubscriptions: subs.length,
      totalBookings: bookings.length,
      salesTrend,
      categoryData,
      lowStockProducts: this.getProducts().filter(p => p.stock < 50),
      recentOrders: orders.slice(0, 5),
      recentPayments: payments.slice(0, 5)
    };
  }
}

export const dbService = new DBService();
