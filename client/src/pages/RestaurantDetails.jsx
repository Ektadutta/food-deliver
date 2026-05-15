import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, Info, Plus, Minus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RestaurantDetails = () => {
  const { id } = useParams();
  const [cart, setCart] = useState([]);

  // Mock restaurant data
  const restaurant = {
    id: 1,
    name: 'The Burger Club',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1200&q=80',
    rating: 4.5,
    reviews: '10k+',
    deliveryTime: '20-30 min',
    cuisines: ['Burgers', 'American', 'Fast Food'],
    address: '24th Avenue, Manhattan, NY',
    menu: [
      {
        category: 'Best Sellers',
        items: [
          { id: 101, name: 'Double Cheese Burger', price: 12.99, description: 'Two juicy beef patties with extra melted cheese and secret sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
          { id: 102, name: 'Crispy Chicken Burger', price: 10.99, description: 'Crispy fried chicken breast with lettuce, mayo and pickles.', image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=80' },
        ]
      },
      {
        category: 'Sides',
        items: [
          { id: 201, name: 'Peri Peri Fries', price: 4.99, description: 'Golden fries tossed in spicy peri peri seasoning.', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=500&q=80' },
          { id: 202, name: 'Onion Rings', price: 5.99, description: 'Crunchy breaded onion rings served with dip.', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=500&q=80' },
        ]
      }
    ]
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const existing = prev.find(i => i.id === id);
      if (existing.quantity === 1) {
        return prev.filter(i => i.id !== id);
      }
      return prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-8 border-b border-gray-200">
        <div>
          <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-gray-500 mb-4">{restaurant.cuisines.join(', ')}</p>
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Star className="text-primary-500 fill-current mr-1" size={20} />
              <span className="font-bold">{restaurant.rating}</span>
              <span className="text-gray-400 text-sm ml-1">({restaurant.reviews} reviews)</span>
            </div>
            <div className="flex items-center text-gray-500">
              <Clock className="mr-1" size={18} />
              <span className="font-medium">{restaurant.deliveryTime}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col items-end">
          <div className="bg-primary-50 p-4 rounded-2xl border border-primary-100">
            <div className="text-primary-600 font-bold text-lg">Offers Available</div>
            <div className="text-primary-500 text-sm">50% OFF up to $100 | Use WELCOME50</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Menu Section */}
        <div className="flex-grow">
          <div className="sticky top-24 bg-white z-10 py-4 flex items-center justify-between mb-6 border-b border-gray-100">
            <h2 className="text-2xl font-bold">Menu</h2>
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-64">
              <Search size={18} className="text-gray-400" />
              <input type="text" placeholder="Search menu..." className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2" />
            </div>
          </div>

          {restaurant.menu.map((category) => (
            <div key={category.category} className="mb-12">
              <h3 className="text-xl font-bold mb-6 text-secondary">{category.category}</h3>
              <div className="space-y-8">
                {category.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center group pb-8 border-b border-gray-50 last:border-0">
                    <div className="flex-grow pr-8">
                      <h4 className="text-lg font-bold mb-1 group-hover:text-primary-500 transition-colors">{item.name}</h4>
                      <p className="text-gray-900 font-bold mb-2">${item.price}</p>
                      <p className="text-gray-500 text-sm max-w-md">{item.description}</p>
                    </div>
                    <div className="relative flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-2xl" />
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                        {cart.find(i => i.id === item.id) ? (
                          <div className="bg-white shadow-lg rounded-lg border border-gray-200 flex items-center overflow-hidden">
                            <button onClick={() => removeFromCart(item.id)} className="p-2 hover:bg-gray-50 text-primary-500">
                              <Minus size={16} />
                            </button>
                            <span className="px-3 font-bold text-primary-600">{cart.find(i => i.id === item.id).quantity}</span>
                            <button onClick={() => addToCart(item)} className="p-2 hover:bg-gray-50 text-primary-500">
                              <Plus size={16} />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => addToCart(item)}
                            className="bg-white shadow-lg border border-gray-200 text-primary-600 font-bold px-8 py-2 rounded-lg hover:bg-primary-50 transition-colors"
                          >
                            ADD
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cart Sidebar */}
        <div className="lg:w-[400px] flex-shrink-0">
          <div className="sticky top-28 glass-card p-6 rounded-3xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              Cart <span className="ml-2 text-sm font-normal text-gray-400">({cart.length} items)</span>
            </h2>
            
            <AnimatePresence mode="popLayout">
              {cart.length > 0 ? (
                <div className="space-y-6">
                  <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4">
                    {cart.map((item) => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex justify-between items-center"
                      >
                        <div className="flex-grow">
                          <p className="font-bold text-sm">{item.name}</p>
                          <p className="text-gray-500 text-xs">${item.price} x {item.quantity}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                           <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-primary-500 transition-colors">
                            <Minus size={14} />
                          </button>
                          <span className="font-bold">{item.quantity}</span>
                          <button onClick={() => addToCart(item)} className="text-gray-400 hover:text-primary-500 transition-colors">
                            <Plus size={14} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-100 pt-6 space-y-3">
                    <div className="flex justify-between text-gray-500 text-sm">
                      <span>Item Total</span>
                      <span>${totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500 text-sm">
                      <span>Delivery Fee</span>
                      <span className="text-green-500">FREE</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2">
                      <span>Grand Total</span>
                      <span className="text-primary-500">${totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button className="btn-primary w-full py-4 text-lg">
                    Checkout Now
                  </button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <img src="https://cdn-icons-png.flaticon.com/512/11329/11329073.png" alt="Empty Cart" className="w-24 h-24 mx-auto mb-4 opacity-20 grayscale" />
                  <p className="text-gray-400">Your cart is empty.<br />Add some delicious food!</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
