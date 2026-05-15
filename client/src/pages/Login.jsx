import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  return (
    <div className="container mx-auto px-4 min-h-[80vh] flex items-center justify-center py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8 rounded-3xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-gray-500">Delicious food is just a login away.</p>
        </div>

        <form className="space-y-6">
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
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-semibold text-gray-600">Password</label>
              <Link to="/forgot" className="text-xs font-bold text-primary-500 hover:underline">Forgot?</Link>
            </div>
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

          <button className="btn-primary w-full py-4 text-lg flex items-center justify-center group">
            Login
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="my-8 flex items-center justify-between text-gray-400">
          <div className="h-[1px] bg-gray-100 flex-grow"></div>
          <span className="px-4 text-xs font-bold uppercase tracking-widest">or continue with</span>
          <div className="h-[1px] bg-gray-100 flex-grow"></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center space-x-2 border border-gray-100 py-3 rounded-2xl hover:bg-gray-50 transition-colors font-semibold">
            <Chrome size={20} />
            <span>Google</span>
          </button>
          <button className="flex items-center justify-center space-x-2 border border-gray-100 py-3 rounded-2xl hover:bg-gray-50 transition-colors font-semibold">
            <Github size={20} />
            <span>Github</span>
          </button>
        </div>

        <p className="mt-8 text-center text-gray-500">
          Don't have an account? <Link to="/register" className="text-primary-500 font-bold hover:underline">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
