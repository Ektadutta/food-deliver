import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  // Mock data for demonstration
  const restaurants = [
    {
      id: 1,
      name: 'The Burger Club',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80',
      rating: 4.5,
      deliveryTime: '20-30 min',
      cuisines: ['Burgers', 'American', 'Fast Food'],
      discount: '50% OFF up to $100'
    },
    {
      id: 2,
      name: 'Pasta Fresca',
      image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80',
      rating: 4.2,
      deliveryTime: '30-40 min',
      cuisines: ['Italian', 'Pasta', 'Salads'],
    },
    {
      id: 3,
      name: 'Sushi Zen',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      deliveryTime: '25-35 min',
      cuisines: ['Japanese', 'Sushi', 'Asian'],
      discount: 'Free Delivery'
    },
    {
      id: 4,
      name: 'Taco Haven',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
      rating: 4.0,
      deliveryTime: '15-25 min',
      cuisines: ['Mexican', 'Tacos', 'Street Food'],
    }
  ];

  const categories = ['All', 'Fast Food', 'Italian', 'Healthy', 'Japanese', 'Desserts'];

  return (
    <div className="container mx-auto px-4 pt-8 pb-12">
      {/* Hero Section */}
      <section className="mb-12 relative rounded-3xl overflow-hidden h-[400px]">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80" 
          alt="Delicious Food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-transparent flex flex-col justify-center px-12">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight"
          >
            Craving for <br /> <span className="text-primary-400">Deliciousness?</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-200 text-lg mb-8 max-w-md"
          >
            Order from the best restaurants in town and get it delivered to your doorstep in minutes.
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="btn-primary w-fit text-lg py-4 px-10"
          >
            Explore Restaurants
          </motion.button>
        </div>
      </section>

      {/* Categories / Filters */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Inspiration for your first order</h2>
          <div className="flex items-center text-primary-500 font-medium cursor-pointer group">
            See All <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                activeFilter === cat 
                ? 'bg-primary-500 text-white shadow-lg' 
                : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Restaurant Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-secondary">Top Restaurants Near You</h2>
          <button className="flex items-center space-x-2 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter size={18} />
            <span className="font-medium">Filter</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {restaurants.map((res, index) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/restaurant/${res.id}`}>
                <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[4/3]">
                  <img 
                    src={res.image} 
                    alt={res.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {res.discount && (
                    <div className="absolute top-4 left-4 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-lg">
                      {res.discount}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-secondary truncate">{res.name}</h3>
                  <div className="flex items-center bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-xs font-bold">
                    <Star size={12} className="fill-current mr-1" />
                    {res.rating}
                  </div>
                </div>
                
                <p className="text-gray-500 text-sm mb-2 truncate">
                  {res.cuisines.join(', ')}
                </p>
                
                <div className="flex items-center text-gray-500 text-xs font-medium space-x-2">
                  <Clock size={14} className="text-primary-500" />
                  <span>{res.deliveryTime}</span>
                  <span className="text-gray-300">•</span>
                  <span>Free Delivery</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
