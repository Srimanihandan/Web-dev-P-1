import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Award, Truck, Calendar, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { dbService, Product } from '../../services/db';
import { useCart } from '../../context/CartContext';

export const Home: React.FC = () => {
  const { addToCart } = useCart();
  const products = dbService.getProducts().filter(p => p.featured);

  return (
    <div className="font-sans bg-stone-50 text-stone-800">
      
      {/* Hero Section */}
      <section 
        className="relative min-h-[85vh] bg-cover bg-center flex items-center" 
        style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1500595044483-cd3c9063c292?auto=format&fit=crop&q=80&w=1400')" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl text-white">
            <div className="inline-flex items-center space-x-2 bg-emerald-600/90 text-amber-300 text-xs font-bold px-3 py-1 rounded-full mb-4">
              <Leaf className="h-3 w-3" /> <span>100% ORGANIC & FRESH</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-4 animate-fade-in">
              Pure Dairy Goodness, <span className="text-amber-400">Straight From the Farm</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-200 mb-8 leading-relaxed">
              Experience the richness of fresh A2 Desi Cow Milk, hand-churned Vedic Bilona Ghee, and organic dairy delivered to your door within 12 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/subscriptions" 
                className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-extrabold text-center py-3 px-8 rounded-md text-lg shadow-lg hover:shadow-xl transition flex items-center justify-center space-x-2"
              >
                <span>Subscribe to Milk</span> <ArrowRight className="h-5 w-5" />
              </Link>
              <Link 
                to="/products" 
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold text-center py-3 px-8 rounded-md border border-white/40 text-lg shadow-md hover:shadow-lg transition"
              >
                Shop Dairy
              </Link>
            </div>
          </div>
        </div>
        
        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-stone-50" style={{ clipPath: "ellipse(70% 50% at 50% 100%)" }}></div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="p-3 bg-emerald-50 rounded-full text-emerald-700 mb-2">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="font-bold font-serif text-stone-900">100% A2 Protein</h3>
              <p className="text-xs text-stone-500">From pure-bred Gir cows</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-3 bg-emerald-50 rounded-full text-emerald-700 mb-2">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-bold font-serif text-stone-900">No Additives</h3>
              <p className="text-xs text-stone-500">Zero hormones & chemicals</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-3 bg-emerald-50 rounded-full text-emerald-700 mb-2">
                <Truck className="h-6 w-6" />
              </div>
              <h3 className="font-bold font-serif text-stone-900">12-Hour Delivery</h3>
              <p className="text-xs text-stone-500">From milking to your doorstep</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-3 bg-emerald-50 rounded-full text-emerald-700 mb-2">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-bold font-serif text-stone-900">Farm Visits</h3>
              <p className="text-xs text-stone-500">Open transparent farming</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-emerald-700 font-bold tracking-wider text-sm bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            OUR BEST SELLERS
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mt-4">
            Fresh Organic Dairy Products
          </h2>
          <p className="text-stone-600 mt-2 max-w-2xl mx-auto">
            Grown in nature, packed with care. Taste the difference of completely natural, farm-fresh goodness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: Product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm border border-stone-200/60 overflow-hidden hover:shadow-md transition group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                />
                <span className="absolute top-2 right-2 bg-amber-400 text-emerald-950 text-xs font-bold px-2.5 py-1 rounded">
                  {product.category}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center mb-1">
                  <div className="flex text-amber-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-stone-300'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-stone-400">({product.reviewsCount} reviews)</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 leading-tight mb-1">
                  <Link to={`/products?id=${product.id}`} className="hover:text-emerald-700 transition">
                    {product.name}
                  </Link>
                </h3>
                <p className="text-stone-500 text-xs mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-xl font-extrabold text-stone-900">₹{product.price}</span>
                    <span className="text-xs text-stone-400 ml-1">/ {product.unit.split(' ')[0]} {product.unit.split(' ')[1]}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product, 1)}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold px-4 py-2 rounded-md transition shadow-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/products" 
            className="inline-flex items-center space-x-1 text-emerald-800 font-bold hover:text-emerald-600 border-b-2 border-emerald-800 pb-0.5"
          >
            <span>View All Products</span> <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Subscription Promo Banner */}
      <section className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-amber-400 font-bold tracking-widest text-sm">CONVENIENT & TIMELY</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2 mb-4 leading-tight">
              Start a Daily Milk Subscription & Get 15% Off Your First Month
            </h2>
            <p className="text-emerald-100 mb-6 leading-relaxed">
              Never run out of pure milk again. Set up a daily, alternate, or custom delivery schedule that fits your family's needs perfectly. No delivery charges, and pause anytime when on vacation!
            </p>
            <ul className="space-y-3 text-emerald-50 text-sm mb-8">
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-amber-400" /> <span>Free insulated glass bottle delivery by 7:30 AM every day</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-amber-400" /> <span>Modify or Pause subscription easily via your dashboard</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-amber-400" /> <span>Advanced eco-friendly glass bottles returned and sterilized</span>
              </li>
            </ul>
            <Link 
              to="/subscriptions" 
              className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-extrabold py-3 px-8 rounded-md text-base shadow-md inline-flex items-center space-x-2 transition"
            >
              <span>Explore Plans</span> <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=700" 
              alt="Fresh Milk in Glass Bottle" 
              className="rounded-lg shadow-2xl border-4 border-white/10"
            />
            <div className="absolute -bottom-6 -left-6 bg-white text-emerald-950 p-5 rounded-lg shadow-xl max-w-[200px] border">
              <span className="text-4xl font-extrabold text-emerald-800">5,000+</span>
              <p className="font-bold text-xs mt-1">Families Served Daily in Bangalore</p>
            </div>
          </div>
        </div>
      </section>

      {/* Farm Visit CTA */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 border border-stone-200">
          <div 
            className="md:col-span-5 min-h-[300px] bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516467500578-f23673239331?auto=format&fit=crop&q=80&w=600')" }}
          ></div>
          <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center">
            <span className="text-emerald-700 font-bold tracking-wider text-sm">TRANSPARENT & OPEN</span>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mt-2 mb-4">
              Come Visit Our Organic Farm!
            </h2>
            <p className="text-stone-600 mb-6 text-sm leading-relaxed">
              We believe in 100% transparency. Bring your family and kids for a weekend farm tour. Feed our calves, see how our cows graze on organic fodder, watch the automated hygienic milking process, and enjoy a traditional fresh breakfast prepared with our dairy products.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-stone-700 mb-8">
              <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded border">
                <span className="text-emerald-700 font-bold">✓</span> <span>Interactive Calf Feeding</span>
              </div>
              <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded border">
                <span className="text-emerald-700 font-bold">✓</span> <span>Ethical Milking Tour</span>
              </div>
              <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded border">
                <span className="text-emerald-700 font-bold">✓</span> <span>Traditional Farm Breakfast</span>
              </div>
              <div className="flex items-center space-x-2 bg-stone-50 p-2.5 rounded border">
                <span className="text-emerald-700 font-bold">✓</span> <span>Eco-Play Area for Kids</span>
              </div>
            </div>
            <div>
              <Link 
                to="/book-visit" 
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-6 rounded-md shadow inline-flex items-center space-x-2 transition"
              >
                <span>Book Guided Tour</span> <Calendar className="h-5 w-5 text-emerald-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
