import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, MapPin } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass-card py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-primary-500 tracking-tighter">
          Foodie<span className="text-secondary">.</span>
        </Link>

        {/* Location - Hidden on small screens */}
        <div className="hidden md:flex items-center space-x-2 text-sm font-medium text-gray-500">
          <MapPin size={18} className="text-primary-500" />
          <span>New York, NY</span>
        </div>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for restaurants, cuisines..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <Link to="/search" className="lg:hidden text-gray-600">
            <Search size={24} />
          </Link>
          
          <Link to="/cart" className="relative group text-gray-600">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-primary-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
              0
            </span>
          </Link>

          <Link to="/login" className="flex items-center space-x-2 btn-primary">
            <User size={18} />
            <span className="hidden sm:inline">Sign In</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
