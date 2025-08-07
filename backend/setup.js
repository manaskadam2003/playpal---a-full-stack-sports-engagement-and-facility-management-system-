/**
 * Backend Setup Script
 * This script helps set up and initialize the backend with sample data
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Venue = require('./models/Venue');
const Gear = require('./models/Gear');

// Load env vars
dotenv.config();

// MongoDB Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/playpal', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Create admin user
const createAdminUser = async () => {
  try {
    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    
    if (adminExists) {
      console.log('Admin user already exists');
      return adminExists;
    }
    
    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    
    console.log('Admin user created:', admin.email);
    return admin;
  } catch (error) {
    console.error('Error creating admin user:', error.message);
    throw error;
  }
};

// Create sample venues
const createSampleVenues = async (ownerId) => {
  try {
    // Check if venues exist
    const venuesExist = await Venue.countDocuments();
    
    if (venuesExist > 0) {
      console.log(`${venuesExist} venues already exist`);
      return;
    }

    const venues = [
      {
        name: 'Downtown Basketball Court',
        address: '123 Main St, Cityville',
        description: 'Professional basketball court with seating for spectators.',
        image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
        price: 35,
        sports: ['Basketball', 'Volleyball'],
        availableTimes: ['09:00-10:00', '10:00-11:00', '11:00-12:00', '13:00-14:00', '14:00-15:00'],
        rating: 4.5,
        owner: ownerId
      },
      {
        name: 'Riverside Tennis Club',
        address: '456 River Rd, Sportstown',
        description: 'Premium tennis courts with professional surfaces.',
        image: 'https://images.unsplash.com/photo-1622279457486-62c82e62ae2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
        price: 40,
        sports: ['Tennis'],
        availableTimes: ['08:00-09:00', '09:00-10:00', '15:00-16:00', '16:00-17:00', '17:00-18:00'],
        rating: 4.8,
        owner: ownerId
      },
      {
        name: 'City Soccer Field',
        address: '789 Sports Blvd, Athletica',
        description: 'Full-size soccer field with floodlights for evening games.',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
        price: 50,
        sports: ['Soccer', 'Football'],
        availableTimes: ['10:00-11:30', '12:00-13:30', '14:00-15:30', '16:00-17:30', '18:00-19:30'],
        rating: 4.3,
        owner: ownerId
      }
    ];

    const createdVenues = await Venue.insertMany(venues);
    console.log(`${createdVenues.length} sample venues created`);
  } catch (error) {
    console.error('Error creating sample venues:', error.message);
    throw error;
  }
};

// Create sample gear
const createSampleGear = async (ownerId) => {
  try {
    // Check if gear exists
    const gearExists = await Gear.countDocuments();
    
    if (gearExists > 0) {
      console.log(`${gearExists} gear items already exist`);
      return;
    }

    const gearItems = [
      {
        name: 'Professional Basketball',
        description: 'Official size and weight basketball for indoor or outdoor play.',
        image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        price: 15,
        sport: 'Basketball',
        stock: 10,
        available: true,
        rating: 4.6,
        owner: ownerId
      },
      {
        name: 'Tennis Racket Set',
        description: 'Professional tennis racket with balls and carrying case.',
        image: 'https://images.unsplash.com/photo-1595435934349-5c8a5e243c74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        price: 25,
        sport: 'Tennis',
        stock: 5,
        available: true,
        rating: 4.8,
        owner: ownerId
      },
      {
        name: 'Soccer Ball',
        description: 'Standard size soccer ball for practice or competitive play.',
        image: 'https://images.unsplash.com/photo-1614632537190-23e4146777db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        price: 18,
        sport: 'Soccer',
        stock: 8,
        available: true,
        rating: 4.5,
        owner: ownerId
      },
      {
        name: 'Volleyball',
        description: 'Official volleyball for indoor and beach play.',
        image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
        price: 20,
        sport: 'Volleyball',
        stock: 6,
        available: true,
        rating: 4.7,
        owner: ownerId
      }
    ];

    const createdGear = await Gear.insertMany(gearItems);
    console.log(`${createdGear.length} sample gear items created`);
  } catch (error) {
    console.error('Error creating sample gear:', error.message);
    throw error;
  }
};

// Main setup function
const setupDatabase = async () => {
  try {
    const conn = await connectDB();
    
    console.log('Setting up database...');
    
    // Create admin user
    const admin = await createAdminUser();
    
    // Create sample data
    await createSampleVenues(admin._id);
    await createSampleGear(admin._id);
    
    console.log('Database setup complete!');
    
    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    
    process.exit(0);
  } catch (error) {
    console.error('Database setup failed:', error);
    process.exit(1);
  }
};

// Run setup
setupDatabase(); 