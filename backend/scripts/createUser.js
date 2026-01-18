const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const createUser = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/booking-app');
    console.log('Connected to MongoDB successfully!');
    
    // Get user details from command line arguments or use defaults
    const userEmail = process.argv[2] || 'user@example.com';
    const userPassword = process.argv[3] || 'user123';
    const userName = process.argv[4] || 'Test User';
    const userPhone = process.argv[5] || '';
    const userRole = process.argv[6] || 'USER'; // USER or ADMIN

    console.log('\n=== Creating User ===');
    console.log(`Email: ${userEmail}`);
    console.log(`Name: ${userName}`);
    console.log(`Password: ${userPassword}`);
    console.log(`Role: ${userRole}`);
    console.log('');

    // Check if user already exists
    const existingUser = await User.findOne({ email: userEmail });
    if (existingUser) {
      console.log('⚠️  User already exists with this email!');
      console.log(`   Email: ${existingUser.email}`);
      console.log(`   Role: ${existingUser.role}`);
      console.log(`   Status: ${existingUser.isActive ? 'Active' : 'Inactive'}`);
      
      await mongoose.connection.close();
      process.exit(0);
    }

    // Create user
    const user = new User({
      name: userName,
      email: userEmail,
      password: userPassword,
      phone: userPhone,
      role: userRole,
      isActive: true
    });

    await user.save();
    
    console.log('✅ User created successfully!');
    console.log('\n=== User Credentials ===');
    console.log(`Email: ${userEmail}`);
    console.log(`Password: ${userPassword}`);
    console.log(`Role: ${userRole}`);
    
    if (userRole === 'ADMIN') {
      console.log('\nLogin at: http://localhost:3000/admin/login');
    } else {
      console.log('\nLogin at: http://localhost:3000/login');
    }
    console.log('================================\n');
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating user:', error.message);
    if (error.code === 11000) {
      console.error('   Duplicate email detected. User already exists.');
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

createUser();

