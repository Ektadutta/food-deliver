import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '' });

  return (
    <div className="container mx-auto px-4 min-h-[80vh] flex items-center justify-center py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md p-8 rounded-3xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">Join Foodie</h1>
          <p className="text-gray-500">Create an account and start ordering.</p>
        </div>

        <form className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600 ml-1">Full Name</label>
            <div className="relative flex items-center bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary-500 transition-colors">
              <User size={20} className="ml-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full bg-transparent border-none focus:ring-0 py-4 px-3"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600 ml-1">Email Address</label>
            <div className="relative flex items-center bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary-500 transition-colors">
              <Mail size={20} className="ml-4 text-gray-400" />
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full bg-transparent border-none focus:ring-0 py-4 px-3"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600 ml-1">Password</label>
            <div className="relative flex items-center bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary-500 transition-colors">
              <Lock size={20} className="ml-4 text-gray-400" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-transparent border-none focus:ring-0 py-4 px-3"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-600 ml-1">Delivery Address</label>
            <div className="relative flex items-center bg-gray-50 rounded-2xl border border-gray-100 focus-within:border-primary-500 transition-colors">
              <MapPin size={20} className="ml-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Street name, City, State"
                className="w-full bg-transparent border-none focus:ring-0 py-4 px-3"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </div>

          <button className="btn-primary w-full py-4 text-lg flex items-center justify-center group mt-4">
            Sign Up
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500">
          Already have an account? <Link to="/login" className="text-primary-500 font-bold hover:underline">Log In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
