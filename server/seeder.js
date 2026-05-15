const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Restaurant = require('./models/Restaurant');

dotenv.config();

const restaurants = [
  {
    name: 'The Burger Club',
    description: 'Juicy burgers and crispy fries',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80',
    rating: 4.5,
    cuisines: ['Burgers', 'American'],
    deliveryTime: '20-30 min',
    menu: [
      { name: 'Double Cheese Burger', price: 12.99, description: 'Juicy beef patty', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
      { name: 'Peri Peri Fries', price: 4.99, description: 'Spicy fries', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=500&q=80' }
    ]
  },
  {
    name: 'Pasta Fresca',
    description: 'Authentic Italian pasta',
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80',
    rating: 4.2,
    cuisines: ['Italian', 'Pasta'],
    deliveryTime: '30-40 min',
    menu: [
      { name: 'Spaghetti Carbonara', price: 15.99, description: 'Creamy pasta', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=500&q=80' }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Restaurant.deleteMany();
    await Restaurant.insertMany(restaurants);
    console.log('Database Seeded!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
