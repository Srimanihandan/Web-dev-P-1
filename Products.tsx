import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Star, Eye, ShoppingCart, Info, CheckCircle, X, ArrowLeft } from 'lucide-react';
import { dbService, Product } from '../../services/db';
import { useCart } from '../../context/CartContext';

export const Products: React.FC = () => {
  const { addToCart } = useCart();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  
  const products = dbService.getProducts();
  const categories = ['All', 'Milk', 'Ghee', 'Curd', 'Paneer', 'Butter', 'Sweets'];

  // Handle direct product linking via query param (e.g. ?id=p1)
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const productId = searchParams.get('id');
    if (productId) {
      const p = dbService.getProductById(productId);
      if (p) {
        setSelectedProduct(p);
        setQuantity(1);
      }
    }
  }, [location.search]);

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleOpenQuickView = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };

  const handleAddToCartFromModal = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, quantity);
      // Optional: Add a visual feedback
      setSelectedProduct(null);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">
            Our Organic Dairy Collection
          </h1>
          <p className="text-stone-600 mt-2 max-w-xl mx-auto text-sm md:text-base">
            Pure, hormone-free, and farm-fresh dairy crafted with care. Delivered directly from our pastures to your dining table.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition shadow-sm ${
                selectedCategory === category
                  ? 'bg-emerald-800 text-white shadow-emerald-200'
                  : 'bg-white text-stone-600 hover:bg-emerald-50 border border-stone-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product: Product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-stone-200/60 overflow-hidden hover:shadow-lg transition flex flex-col group h-full">
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-emerald-800 text-xs font-bold px-2.5 py-1 rounded shadow-sm">
                  {product.category}
                </span>
                {product.stock < 40 && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm animate-pulse">
                    Low Stock ({product.stock})
                  </span>
                )}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <button 
                    onClick={() => handleOpenQuickView(product)}
                    className="bg-white hover:bg-emerald-50 text-emerald-900 font-bold px-4 py-2 rounded-md shadow-lg transition flex items-center space-x-1.5"
                  >
                    <Eye className="h-4 w-4" /> <span>Quick View</span>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center mb-1.5">
                  <div className="flex text-amber-400 mr-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-stone-200'}`} />
                    ))}
                  </div>
                  <span className="text-xs text-stone-400">({product.reviewsCount} reviews)</span>
                </div>
                
                <h3 className="font-serif font-bold text-xl text-stone-900 leading-tight mb-2 hover:text-emerald-800 transition cursor-pointer" onClick={() => handleOpenQuickView(product)}>
                  {product.name}
                </h3>
                <p className="text-stone-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                {/* Price and Cart */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-100">
                  <div>
                    <span className="text-2xl font-extrabold text-stone-900">₹{product.price}</span>
                    <span className="text-xs text-stone-400 ml-1">/ {product.unit}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product, 1)}
                    disabled={product.stock <= 0}
                    className={`text-sm font-bold px-4 py-2.5 rounded-lg transition shadow-sm flex items-center space-x-1 border ${
                      product.stock > 0 
                        ? 'bg-emerald-800 hover:bg-emerald-900 text-white border-emerald-800' 
                        : 'bg-stone-200 text-stone-400 border-stone-200 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>{product.stock > 0 ? 'Add' : 'Out of Stock'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center bg-white rounded-lg p-12 border border-dashed border-stone-300 max-w-md mx-auto">
            <p className="text-stone-400 text-lg mb-2">No products found</p>
            <p className="text-stone-500 text-sm mb-4">We do not have any products under the category "{selectedCategory}" currently.</p>
            <button onClick={() => setSelectedCategory('All')} className="bg-emerald-800 text-white font-bold py-2 px-4 rounded">
              View All Products
            </button>
          </div>
        )}

        {/* Product Quick View Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/60 z-[1000] flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden relative animate-scale-in my-8">
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-1.5 rounded-full text-stone-500 hover:text-stone-800 border shadow-sm z-10 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Product Image & Nutrition */}
                <div className="bg-stone-50">
                  <div className="aspect-[4/3] bg-stone-200 relative">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.name} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-4 left-4 bg-emerald-900 text-white text-xs font-bold px-2.5 py-1.5 rounded-md shadow">
                      {selectedProduct.category}
                    </span>
                  </div>

                  {/* Nutrition Facts */}
                  <div className="p-6">
                    <h4 className="font-serif font-bold text-stone-900 text-base border-b pb-2 mb-4 flex items-center space-x-1.5">
                      <Info className="h-4 w-4 text-emerald-700" />
                      <span>Nutritional Facts (per 100g approx.)</span>
                    </h4>
                    <div className="grid grid-cols-5 gap-2 text-center">
                      <div className="bg-white border rounded-lg p-2 shadow-sm">
                        <p className="text-xs text-stone-400">Energy</p>
                        <p className="text-xs font-bold text-stone-800 mt-1">{selectedProduct.nutrition.energy.split(' ')[0]}</p>
                        <p className="text-[10px] text-stone-400">{selectedProduct.nutrition.energy.split(' ')[1]}</p>
                      </div>
                      <div className="bg-white border rounded-lg p-2 shadow-sm">
                        <p className="text-xs text-stone-400">Protein</p>
                        <p className="text-xs font-bold text-stone-800 mt-1">{selectedProduct.nutrition.protein}</p>
                      </div>
                      <div className="bg-white border rounded-lg p-2 shadow-sm">
                        <p className="text-xs text-stone-400">Fats</p>
                        <p className="text-xs font-bold text-stone-800 mt-1">{selectedProduct.nutrition.fat}</p>
                      </div>
                      <div className="bg-white border rounded-lg p-2 shadow-sm">
                        <p className="text-xs text-stone-400">Carbs</p>
                        <p className="text-xs font-bold text-stone-800 mt-1">{selectedProduct.nutrition.carbs}</p>
                      </div>
                      <div className="bg-white border rounded-lg p-2 shadow-sm border-emerald-100 bg-emerald-50/20">
                        <p className="text-xs text-emerald-800 font-medium">Calcium</p>
                        <p className="text-xs font-bold text-emerald-900 mt-1">{selectedProduct.nutrition.calcium}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product details */}
                <div className="p-6 md:p-8 flex flex-col h-full border-l">
                  <div className="flex items-center mb-1">
                    <div className="flex text-amber-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(selectedProduct.rating) ? 'fill-amber-400' : 'text-stone-200'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-stone-400 font-medium">{selectedProduct.rating} ({selectedProduct.reviewsCount} verified customer reviews)</span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-2">
                    {selectedProduct.name}
                  </h2>
                  
                  <div className="mb-4">
                    <span className="text-3xl font-extrabold text-stone-900">₹{selectedProduct.price}</span>
                    <span className="text-sm text-stone-500 ml-1">/ {selectedProduct.unit}</span>
                  </div>

                  <div className="prose prose-sm text-stone-600 mb-6 flex-grow leading-relaxed">
                    <p className="font-semibold text-stone-800 mb-1">Product Description:</p>
                    <p>{selectedProduct.longDescription || selectedProduct.description}</p>
                    
                    <ul className="mt-4 space-y-1.5 text-stone-600 text-xs sm:text-sm">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-emerald-600" /> <span>100% natural and preservative-free</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-emerald-600" /> <span>Hygienically vacuum packed or bottle sealed</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-emerald-600" /> <span>Sourced ethically from organic pastures</span>
                      </li>
                    </ul>
                  </div>

                  {/* Stock Availability */}
                  <div className="text-sm mb-4 border-t pt-4">
                    <span className="text-stone-500">Availability: </span>
                    {selectedProduct.stock > 0 ? (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        In Stock ({selectedProduct.stock} units left)
                      </span>
                    ) : (
                      <span className="text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-100">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Add to Cart Actions */}
                  {selectedProduct.stock > 0 && (
                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto border-t pt-4">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                        <button 
                          onClick={() => setQuantity(q => Math.max(1, q - 1))}
                          className="px-4 py-2.5 hover:bg-stone-50 font-bold text-stone-600 border-r"
                        >
                          -
                        </button>
                        <span className="px-6 font-bold text-stone-800 w-12 text-center">{quantity}</span>
                        <button 
                          onClick={() => setQuantity(q => q + 1)}
                          className="px-4 py-2.5 hover:bg-stone-50 font-bold text-stone-600 border-l"
                        >
                          +
                        </button>
                      </div>

                      {/* Add Button */}
                      <button 
                        onClick={handleAddToCartFromModal}
                        className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-6 rounded-lg shadow transition flex items-center justify-center space-x-2"
                      >
                        <ShoppingCart className="h-5 w-5" />
                        <span>Add {quantity} to Cart (₹{(selectedProduct.price * quantity).toFixed(2)})</span>
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
