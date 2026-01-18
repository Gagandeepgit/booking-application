const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/booking-app');
    console.log('Connected to MongoDB successfully!');
    
    // Get admin details from command line arguments or use defaults
    const adminEmail = process.argv[2] || 'admin@example.com';
    const adminPassword = process.argv[3] || 'admin123';
    const adminName = process.argv[4] || 'Admin User';
    const adminPhone = process.argv[5] || '';

    console.log('\n=== Creating Admin User ===');
    console.log(`Email: ${adminEmail}`);
    console.log(`Name: ${adminName}`);
    console.log(`Password: ${adminPassword}`);
    console.log('');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists with this email!');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Role: ${existingAdmin.role}`);
      console.log(`   Status: ${existingAdmin.isActive ? 'Active' : 'Inactive'}`);
      
      // Ask if user wants to update
      if (existingAdmin.role !== 'ADMIN') {
        existingAdmin.role = 'ADMIN';
        existingAdmin.isActive = true;
        await existingAdmin.save();
        console.log('\n✅ User updated to ADMIN role!');
      }
      
      await mongoose.connection.close();
      process.exit(0);
    }

    // Create admin user
    const admin = new User({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      phone: adminPhone,
      role: 'ADMIN',
      isActive: true
    });

    await admin.save();
    
    console.log('✅ Admin user created successfully!');
    console.log('\n=== Admin Credentials ===');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    console.log(`Role: ADMIN`);
    console.log('\nYou can now login at: http://localhost:3000/admin/login');
    console.log('================================\n');
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    if (error.code === 11000) {
      console.error('   Duplicate email detected. User already exists.');
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

createAdmin();
