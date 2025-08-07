const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Venue = require('../models/Venue');
const Gear = require('../models/Gear');
const User = require('../models/User');
const { ObjectId } = mongoose.Types;
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/playpal');
    console.log('MongoDB connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Seed admin user first
const seedAdmin = async () => {
  try {
    // Clear existing users (optional, comment out if you want to keep users)
    // await User.deleteMany({});
    
    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    if (adminExists) {
      console.log('Admin user already exists');
      return adminExists._id;
    }
    
    // Create hashed password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
      skillLevel: 'Professional',
      favoriteSports: ['Basketball', 'Tennis', 'Soccer'],
      avatar: 'https://ui-avatars.com/api/?name=Admin+User'
    });
    
    console.log('Admin user created:', admin.email);
    return admin._id;
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

// Seed venues with specific IDs
const seedVenues = async (adminId) => {
  try {
    // Clear existing venues
    await Venue.deleteMany({});
    
    // Create venues with specific IDs matching our conversion map
    const venues = [
      {
        _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a1'),
        name: 'Downtown Basketball Court',
        address: '123 Main St, Downtown',
        sports: ['Basketball'],
        price: 25,
        capacity: 20,
        availableTimes: ['9:00 AM - 11:00 AM', '1:00 PM - 3:00 PM', '5:00 PM - 7:00 PM'],
        image: 'https://images.unsplash.com/photo-1505666287802-931dc83d784f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        description: 'A modern basketball court in the heart of downtown.',
        amenities: ['Locker rooms', 'Showers', 'Water fountains'],
        owner: adminId,
        available: true
      },
      {
        _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a2'),
        name: 'Central Park Tennis Courts',
        address: '456 Park Ave, Central',
        sports: ['Tennis'],
        price: 30,
        capacity: 4,
        availableTimes: ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '2:00 PM - 4:00 PM', '4:00 PM - 6:00 PM'],
        image: 'https://images.unsplash.com/photo-1562491326-e4616a6b0f62?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        description: 'Well-maintained tennis courts in a beautiful park setting.',
        amenities: ['Pro shop', 'Equipment rental', 'Coaching available'],
        owner: adminId,
        available: true
      }
    ];
    
    await Venue.insertMany(venues);
    console.log('Venues seeded successfully!');
  } catch (error) {
    console.error('Error seeding venues:', error);
  }
};

// Seed gear with specific IDs
const seedGear = async (adminId) => {
  try {
    // Clear existing gear
    await Gear.deleteMany({});
    
    // Create gear with specific IDs matching our conversion map
    const gear = [
      {
        _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a3'),
        name: 'Basketball Set',
        sport: 'Basketball',
        price: 10,
        stock: 20,
        description: 'Professional basketball with pump and carrying case.',
        image: 'https://images.unsplash.com/photo-1594819047050-99defca82545?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        owner: adminId,
        available: true
      },
      {
        _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a4'),
        name: 'Tennis Racket',
        sport: 'Tennis',
        price: 15,
        stock: 15,
        description: 'Professional tennis racket with carrying case.',
        image: 'https://images.unsplash.com/photo-1595435742656-5d752968b8a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        owner: adminId,
        available: true
      },
      {
        _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a5'),
        name: 'Soccer Ball',
        sport: 'Soccer',
        price: 8,
        stock: 25,
        description: 'Professional soccer ball suitable for all playing surfaces.',
        image: 'https://images.unsplash.com/photo-1614632537423-2e4c7576f3fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
        owner: adminId,
        available: true
      }
    ];
    
    await Gear.insertMany(gear);
    console.log('Gear seeded successfully!');
  } catch (error) {
    console.error('Error seeding gear:', error);
  }
};

// Seed data function
const seedData = async () => {
  await connectDB();
  const adminId = await seedAdmin();
  await seedVenues(adminId);
  await seedGear(adminId);
  console.log('All data seeded successfully!');
  process.exit();
};

// Run the seed function
seedData(); 