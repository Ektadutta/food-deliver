import { useState } from 'react';
import { LayoutDashboard, Store, Utensils, ClipboardList, Plus, Edit, Trash2, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('Orders');

  const stats = [
    { label: 'Total Orders', value: '1,284', change: '+12%', icon: ClipboardList, color: 'bg-blue-500' },
    { label: 'Total Revenue', value: '$12,840', change: '+18%', icon: LayoutDashboard, color: 'bg-green-500' },
    { label: 'Restaurants', value: '42', change: '+2', icon: Store, color: 'bg-purple-500' },
  ];

  const orders = [
    { id: 'ORD-1234', customer: 'John Doe', restaurant: 'The Burger Club', amount: '$42.50', status: 'Preparing' },
    { id: 'ORD-1235', customer: 'Jane Smith', restaurant: 'Pasta Fresca', amount: '$28.90', status: 'Placed' },
    { id: 'ORD-1236', customer: 'Mike Ross', restaurant: 'Sushi Zen', amount: '$56.00', status: 'Out for Delivery' },
  ];

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-gray-50/50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden lg:block p-6">
        <div className="space-y-2">
          {['Dashboard', 'Restaurants', 'Food Items', 'Orders', 'Users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab ? 'bg-primary-500 text-white shadow-lg shadow-primary-100' : 'text-gray-500 hover:bg-gray-100'
              }`}
            >
              {tab === 'Dashboard' && <LayoutDashboard size={20} />}
              {tab === 'Restaurants' && <Store size={20} />}
              {tab === 'Food Items' && <Utensils size={20} />}
              {tab === 'Orders' && <ClipboardList size={20} />}
              <span className="font-semibold">{tab}</span>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-500">Manage your food delivery platform.</p>
          </div>
          <button className="btn-primary flex items-center space-x-2">
            <Plus size={20} />
            <span>Add Restaurant</span>
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-6 rounded-3xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-2xl text-white`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-green-500 font-bold text-sm bg-green-50 px-2 py-1 rounded-lg">{stat.change}</span>
              </div>
              <p className="text-gray-500 font-medium mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Table / List */}
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
            <h3 className="text-xl font-bold">Recent Orders</h3>
            <div className="flex items-center bg-gray-100 rounded-xl px-4 py-2 w-64">
              <Search size={18} className="text-gray-400" />
              <input type="text" placeholder="Search orders..." className="bg-transparent border-none focus:ring-0 text-sm ml-2" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">Order ID</th>
                  <th className="px-6 py-4 font-bold">Customer</th>
                  <th className="px-6 py-4 font-bold">Restaurant</th>
                  <th className="px-6 py-4 font-bold">Amount</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary-500">{order.id}</td>
                    <td className="px-6 py-4 font-medium">{order.customer}</td>
                    <td className="px-6 py-4 text-gray-500">{order.restaurant}</td>
                    <td className="px-6 py-4 font-bold">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Preparing' ? 'bg-orange-100 text-orange-600' :
                        order.status === 'Out for Delivery' ? 'bg-blue-100 text-blue-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-3 text-gray-400">
                        <button className="hover:text-primary-500"><Edit size={18} /></button>
                        <button className="hover:text-red-500"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
