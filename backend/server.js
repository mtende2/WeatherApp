// server.js

const path = require('path');
const dotenvPath = path.resolve(process.cwd(), '.env');
console.log('Loading .env from:', dotenvPath);
require('dotenv').config({ path: dotenvPath });
const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/weatherApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.error('Please make sure MongoDB is running and your connection string is correct');
  });

// Weather Schema
const weatherSchema = new mongoose.Schema({
  location: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  temperature: {
    type: Number,
    required: true
  },
  humidity: {
    type: Number,
    required: true
  },
  condition: {
    type: String,
    required: true
  },
  predictedEvent: {
    type: String,
    default: null
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const Weather = mongoose.model('Weather', weatherSchema);

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
  });

// Routes
app.get('/api/weather', async (req, res) => {
    try {
      const { location } = req.query;
      
      console.log(`Searching for location: "${location}"`);
      
      if (!location) {
        console.log('No location provided');
        return res.status(400).json({ error: 'Location parameter is required' });
      }
      
      // Case-insensitive search for location
      const searchRegex = new RegExp('^' + location + '$', 'i');
      console.log(`Using regex: ${searchRegex}`);
      
      const weatherData = await Weather.findOne({
        location: { $regex: searchRegex }
      });
      
      console.log('Search result:', weatherData ? 'Found' : 'Not found');
      
      if (!weatherData) {
        return res.status(404).json({ error: 'Location not found in database' });
      }
      
      console.log('Returning data for:', weatherData.location);
      res.json(weatherData);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      res.status(500).json({ error: 'Server error' });
    }
  });

// CRUD operations for managing weather data (for admin purposes)
app.post('/api/weather', async (req, res) => {
  try {
    const { location, temperature, humidity, condition, predictedEvent } = req.body;
    
    // Validate required fields
    if (!location || temperature === undefined || humidity === undefined || !condition) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Create new weather entry
    const newWeather = new Weather({
      location,
      temperature,
      humidity,
      condition,
      predictedEvent: predictedEvent || null,
      updatedAt: new Date()
    });
    
    const savedWeather = await newWeather.save();
    res.status(201).json(savedWeather);
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error
      return res.status(400).json({ error: 'Location already exists in database' });
    }
    console.error('Error creating weather data:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update weather data for a location
app.put('/api/weather/:location', async (req, res) => {
  try {
    const locationParam = req.params.location;
    const updates = req.body;
    
    updates.updatedAt = new Date();
    
    const updatedWeather = await Weather.findOneAndUpdate(
      { location: { $regex: new RegExp('^' + locationParam + '$', 'i') } },
      updates,
      { new: true, runValidators: true }
    );
    
    if (!updatedWeather) {
      return res.status(404).json({ error: 'Location not found' });
    }
    
    res.json(updatedWeather);
  } catch (error) {
    console.error('Error updating weather data:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete weather data for a location
app.delete('/api/weather/:location', async (req, res) => {
  try {
    const locationParam = req.params.location;
    
    const result = await Weather.findOneAndDelete(
      { location: { $regex: new RegExp('^' + locationParam + '$', 'i') } }
    );
    
    if (!result) {
      return res.status(404).json({ error: 'Location not found' });
    }
    
    res.json({ message: 'Weather data deleted successfully' });
  } catch (error) {
    console.error('Error deleting weather data:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Seed script to populate database with sample data
const seedDatabase = async () => {
  try {
    // Check if database already has data
    const count = await Weather.countDocuments();
    
    if (count === 0) {
      console.log('Seeding database with sample weather data...');
      
      const sampleData = [
        {
          location: 'New York',
          temperature: 22,
          humidity: 65,
          condition: 'Rainy',
          predictedEvent: 'Flood warning'
        },
        {
          location: 'London',
          temperature: 18,
          humidity: 70,
          condition: 'Cloudy',
          predictedEvent: null
        },
        {
          location: 'Tokyo',
          temperature: 27,
          humidity: 55,
          condition: 'Sunny',
          predictedEvent: 'Heat wave'
        },
        {
          location: 'Sydney',
          temperature: 25,
          humidity: 60,
          condition: 'Partly Cloudy',
          predictedEvent: null
        },
        {
          location: 'Moscow',
          temperature: 5,
          humidity: 80,
          condition: 'Snowy',
          predictedEvent: 'Blizzard warning'
        }
      ];
      
      await Weather.insertMany(sampleData);
      console.log('Database seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Start server and seed database
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await seedDatabase();
});

app.use(cors({
    origin: 'http://localhost:5173/', // Your React app's URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Accept']
  }));