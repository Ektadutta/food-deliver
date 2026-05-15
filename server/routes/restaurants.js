const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/restaurants
// @desc    Get all restaurants with search/filter
router.get('/', async (req, res) => {
  try {
    const { search, cuisine } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (cuisine && cuisine !== 'All') {
      query.cuisines = cuisine;
    }

    const restaurants = await Restaurant.find(query);
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/restaurants/:id
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (restaurant) res.json(restaurant);
    else res.status(404).json({ message: 'Restaurant not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/restaurants
// @desc    Add a restaurant (Admin only)
router.post('/', protect, admin, async (req, res) => {
  try {
    const restaurant = new Restaurant(req.body);
    const createdRestaurant = await restaurant.save();
    res.status(201).json(createdRestaurant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
