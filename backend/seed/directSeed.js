const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { MongoClient, ObjectId } = require('mongodb');

// Load environment variables
dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/playpal';

async function seedDatabase() {
  let client;
  try {
    // Connect directly to MongoDB
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    console.log('Connected to MongoDB directly');
    
    // Get database reference
    const db = client.db();
    
    // List all collections
    const collections = await db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name));
    
    // Create admin user if it doesn't exist
    const adminUser = await db.collection('users').findOne({ email: 'admin@example.com' });
    let adminId;
    
    if (!adminUser) {
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      const result = await db.collection('users').insertOne({
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
        skillLevel: 'Professional',
        favoriteSports: ['Basketball', 'Tennis', 'Soccer'],
        avatar: 'https://ui-avatars.com/api/?name=Admin+User',
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      adminId = result.insertedId;
      console.log('Created admin user with ID:', adminId);
    } else {
      adminId = adminUser._id;
      console.log('Using existing admin user with ID:', adminId);
    }
    
    // Delete all existing venues
    await db.collection('venues').deleteMany({});
    console.log('Deleted all existing venues');
    
    // Create venues with specific ObjectIds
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
        available: true,
        createdAt: new Date(),
        updatedAt: new Date()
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
        available: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    // Insert venues
    await db.collection('venues').insertMany(venues);
    console.log('Inserted venues with specific IDs');
    
    // Delete all existing gear
    await db.collection('gears').deleteMany({});
    console.log('Deleted all existing gear');
    
    // Create gear with specific ObjectIds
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
        available: true,
        createdAt: new Date(),
        updatedAt: new Date()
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
        available: true,
        createdAt: new Date(),
        updatedAt: new Date()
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
        available: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    // Insert gear
    await db.collection('gears').insertMany(gear);
    console.log('Inserted gear with specific IDs');
    
    // Verify venues were inserted
    const venueCount = await db.collection('venues').countDocuments();
    console.log(`Venue count: ${venueCount}`);
    const venue1 = await db.collection('venues').findOne({ _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a1') });
    console.log('Venue 1 exists:', !!venue1);
    
    // Verify gear was inserted
    const gearCount = await db.collection('gears').countDocuments();
    console.log(`Gear count: ${gearCount}`);
    const gear2 = await db.collection('gears').findOne({ _id: new ObjectId('65f2a6c2b5cdd7f1b8b0e6a4') });
    console.log('Gear 2 exists:', !!gear2);
    
    console.log('Database seed completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    if (client) {
      await client.close();
      console.log('MongoDB connection closed');
    }
    process.exit(0);
  }
}

// Run the seeding function
seedDatabase(); 