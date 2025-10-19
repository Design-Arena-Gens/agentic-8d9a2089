'use client';

import { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, User, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Silk Evening Gown',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80',
    category: 'Evening Wear',
    description: 'Luxurious silk evening gown with intricate beading'
  },
  {
    id: 2,
    name: 'Cashmere Wrap Dress',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    category: 'Dresses',
    description: 'Premium cashmere wrap dress in elegant design'
  },
  {
    id: 3,
    name: 'Designer Cocktail Dress',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80',
    category: 'Cocktail',
    description: 'Stunning cocktail dress with modern silhouette'
  },
  {
    id: 4,
    name: 'Velvet Maxi Dress',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
    category: 'Evening Wear',
    description: 'Rich velvet maxi dress for special occasions'
  },
  {
    id: 5,
    name: 'Satin Slip Dress',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
    category: 'Dresses',
    description: 'Elegant satin slip dress with delicate straps'
  },
  {
    id: 6,
    name: 'Embroidered Gown',
    price: 4299,
    image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80',
    category: 'Evening Wear',
    description: 'Hand-embroidered gown with exquisite detailing'
  },
  {
    id: 7,
    name: 'Lace Midi Dress',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=80',
    category: 'Dresses',
    description: 'Delicate lace midi dress in timeless style'
  },
  {
    id: 8,
    name: 'Chiffon Evening Dress',
    price: 2899,
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=80',
    category: 'Evening Wear',
    description: 'Flowing chiffon dress with elegant draping'
  }
];

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  const categories = ['All', 'Evening Wear', 'Dresses', 'Cocktail'];

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className="flex items-center space-x-2">
              <ShoppingBag className="text-neutral-900" size={28} />
              <h1 className="text-2xl font-serif text-neutral-900">LUXE</h1>
            </div>

            <nav className="hidden lg:flex space-x-8">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-sm tracking-wider transition-colors ${
                    selectedCategory === category
                      ? 'text-neutral-900 font-medium'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {category.toUpperCase()}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <button className="text-neutral-700 hover:text-neutral-900 transition-colors">
                <Search size={20} />
              </button>
              <button className="text-neutral-700 hover:text-neutral-900 transition-colors">
                <User size={20} />
              </button>
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative text-neutral-700 hover:text-neutral-900 transition-colors"
              >
                <ShoppingCart size={20} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-neutral-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 py-4">
            <nav className="flex flex-col space-y-2 px-4">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left text-sm tracking-wider py-2 transition-colors ${
                    selectedCategory === category
                      ? 'text-neutral-900 font-medium'
                      : 'text-neutral-600'
                  }`}
                >
                  {category.toUpperCase()}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-neutral-900 mb-4">
            Timeless Elegance
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Discover our curated collection of luxury garments, crafted with the finest materials
            and attention to detail
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow"
                >
                  <Heart
                    size={18}
                    className={favorites.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-neutral-600'}
                  />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-neutral-500 tracking-wider mb-1">
                  {product.category.toUpperCase()}
                </p>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-neutral-600 mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-medium text-neutral-900">
                    ${product.price.toLocaleString()}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-neutral-900 text-white px-4 py-2 rounded-md text-sm hover:bg-neutral-800 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setIsCartOpen(false)}>
          <div
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-neutral-200">
                <h2 className="text-xl font-medium text-neutral-900">Shopping Cart</h2>
                <button onClick={() => setIsCartOpen(false)}>
                  <X size={24} className="text-neutral-600" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart size={48} className="mx-auto text-neutral-300 mb-4" />
                    <p className="text-neutral-600">Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4 border-b border-neutral-200 pb-4">
                        <div className="relative w-24 h-32 bg-neutral-100 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-neutral-900 mb-1">{item.name}</h3>
                          <p className="text-sm text-neutral-600 mb-2">
                            ${item.price.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 border border-neutral-300 rounded-md flex items-center justify-center hover:bg-neutral-100"
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 border border-neutral-300 rounded-md flex items-center justify-center hover:bg-neutral-100"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-neutral-600"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-neutral-200 p-6">
                  <div className="flex justify-between mb-4">
                    <span className="text-lg font-medium text-neutral-900">Total</span>
                    <span className="text-lg font-medium text-neutral-900">
                      ${cartTotal.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setShowCheckout(true);
                      setIsCartOpen(false);
                    }}
                    className="w-full bg-neutral-900 text-white py-3 rounded-md hover:bg-neutral-800 transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowCheckout(false)}>
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6 border-b border-neutral-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-medium text-neutral-900">Checkout</h2>
                <button onClick={() => setShowCheckout(false)}>
                  <X size={24} className="text-neutral-600" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-8">
                <h3 className="text-lg font-medium text-neutral-900 mb-4">Order Summary</h3>
                <div className="space-y-3">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-neutral-600">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="text-neutral-900">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-neutral-200 pt-3 flex justify-between font-medium">
                    <span className="text-neutral-900">Total</span>
                    <span className="text-neutral-900">${cartTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <form className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-neutral-900 mb-4">Shipping Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">First Name</label>
                      <input
                        type="text"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm text-neutral-700 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm text-neutral-700 mb-2">Address</label>
                    <input
                      type="text"
                      className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">City</label>
                      <input
                        type="text"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">State</label>
                      <input
                        type="text"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">ZIP</label>
                      <input
                        type="text"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-neutral-900 mb-4">Payment Information</h3>
                  <div>
                    <label className="block text-sm text-neutral-700 mb-2">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-neutral-700 mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full border border-neutral-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    alert('Order placed successfully! Thank you for your purchase.');
                    setCart([]);
                    setShowCheckout(false);
                  }}
                  className="w-full bg-neutral-900 text-white py-3 rounded-md hover:bg-neutral-800 transition-colors"
                >
                  Place Order - ${cartTotal.toLocaleString()}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-neutral-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ShoppingBag size={24} />
                <h3 className="text-xl font-serif">LUXE</h3>
              </div>
              <p className="text-neutral-400 text-sm">
                Timeless elegance and luxury fashion for the modern woman
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>Evening Wear</li>
                <li>Dresses</li>
                <li>Cocktail</li>
                <li>New Arrivals</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns</li>
                <li>Size Guide</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">About</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>Our Story</li>
                <li>Sustainability</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-sm text-neutral-400">
            <p>&copy; 2025 LUXE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
