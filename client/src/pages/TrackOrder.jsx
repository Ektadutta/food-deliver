import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Package, ChefHat, Bike, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const TrackOrder = () => {
  const { id } = useParams();
  const [status, setStatus] = useState('Preparing');

  const steps = [
    { label: 'Placed', icon: Package, description: 'Order confirmed at 12:30 PM' },
    { label: 'Preparing', icon: ChefHat, description: 'Chef is preparing your delicious meal' },
    { label: 'Out for Delivery', icon: Bike, description: 'Our partner is on the way' },
    { label: 'Delivered', icon: CheckCircle2, description: 'Enjoy your meal!' },
  ];

  const currentStepIndex = steps.findIndex(s => s.label === status);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <h1 className="text-3xl font-bold mb-2">Order Tracking</h1>
          <p className="text-gray-500 font-medium tracking-tight">Order ID: #{id || 'ORD-827364'}</p>
        </div>
        <div className="mt-4 md:mt-0 px-4 py-2 bg-green-100 text-green-700 rounded-full font-bold text-sm">
          ESTIMATED DELIVERY: 25 MIN
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Timeline */}
        <div className="lg:col-span-2 space-y-12 relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gray-100" />
          
          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const Icon = step.icon;

            return (
              <motion.div 
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="relative flex items-start space-x-6"
              >
                <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  isCompleted ? 'bg-green-500 text-white' : 
                  isCurrent ? 'bg-primary-500 text-white shadow-lg shadow-primary-200 scale-110' : 
                  'bg-white border border-gray-200 text-gray-400'
                }`}>
                  <Icon size={24} />
                </div>
                
                <div className="flex-grow pt-1">
                  <h3 className={`text-lg font-bold ${isCurrent ? 'text-primary-500' : 'text-secondary'}`}>
                    {step.label}
                  </h3>
                  <p className="text-gray-500 text-sm">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          {/* Delivery Partner */}
          <div className="glass-card p-6 rounded-3xl">
            <h4 className="font-bold mb-4">Delivery Partner</h4>
            <div className="flex items-center space-x-4 mb-6">
              <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Rider" className="w-16 h-16 rounded-2xl object-cover" />
              <div>
                <p className="font-bold">Alex Johnson</p>
                <p className="text-gray-500 text-xs">⭐ 4.9 (2k+ deliveries)</p>
              </div>
            </div>
            <button className="w-full flex items-center justify-center space-x-2 border border-primary-100 bg-primary-50 text-primary-500 py-3 rounded-2xl hover:bg-primary-100 transition-colors font-bold">
              <Phone size={18} />
              <span>Call Alex</span>
            </button>
          </div>

          {/* Delivery Address */}
          <div className="glass-card p-6 rounded-3xl">
            <h4 className="font-bold mb-4">Delivery Address</h4>
            <div className="flex items-start space-x-3 text-gray-500 text-sm">
              <MapPin size={18} className="text-primary-500 flex-shrink-0" />
              <p>24th Avenue, Manhattan, New York City, NY 10001</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
