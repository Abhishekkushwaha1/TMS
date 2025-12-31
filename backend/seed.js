const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Task = require('./models/Task');

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tms');
    console.log('📦 Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('password123', 12);
    const admin = new User({
      username: 'admin',
      email: 'admin@demo.com',
      password: adminPassword,
      role: 'admin'
    });
    await admin.save();
    console.log('👤 Created admin user');

    // Create regular users
    const userPassword = await bcrypt.hash('password123', 12);
    
    const user1 = new User({
      username: 'johndoe',
      email: 'john@demo.com',
      password: userPassword,
      role: 'user'
    });
    await user1.save();

    const user2 = new User({
      username: 'janesmith',
      email: 'jane@demo.com',
      password: userPassword,
      role: 'user'
    });
    await user2.save();

    const user3 = new User({
      username: 'bobwilson',
      email: 'bob@demo.com',
      password: userPassword,
      role: 'user'
    });
    await user3.save();

    console.log('👥 Created regular users');

    // Create sample tasks
    const tasks = [
      {
        title: 'Design System Architecture',
        description: 'Create a comprehensive system architecture document for the new project. Include database schema, API endpoints, and frontend component structure.',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        priority: 'high',
        status: 'in-progress',
        assignedTo: user1._id,
        createdBy: admin._id
      },
      {
        title: 'Implement User Authentication',
        description: 'Set up JWT-based authentication system with login, registration, and password reset functionality.',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        priority: 'high',
        status: 'pending',
        assignedTo: user2._id,
        createdBy: admin._id
      },
      {
        title: 'Create Task Management UI',
        description: 'Build responsive React components for task creation, editing, and viewing with proper validation and error handling.',
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        priority: 'medium',
        status: 'pending',
        assignedTo: user3._id,
        createdBy: admin._id
      },
      {
        title: 'Write Unit Tests',
        description: 'Create comprehensive unit tests for all API endpoints and React components. Achieve at least 80% code coverage.',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        priority: 'medium',
        status: 'pending',
        assignedTo: user1._id,
        createdBy: admin._id
      },
      {
        title: 'Setup CI/CD Pipeline',
        description: 'Configure GitHub Actions for automated testing, building, and deployment to staging and production environments.',
        dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        priority: 'low',
        status: 'pending',
        assignedTo: user2._id,
        createdBy: admin._id
      },
      {
        title: 'Database Optimization',
        description: 'Analyze and optimize database queries. Add proper indexing and implement caching strategies for better performance.',
        dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago (overdue)
        priority: 'high',
        status: 'pending',
        assignedTo: user3._id,
        createdBy: admin._id
      },
      {
        title: 'API Documentation',
        description: 'Create comprehensive API documentation using Swagger/OpenAPI specification. Include examples and error codes.',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        priority: 'medium',
        status: 'completed',
        assignedTo: user1._id,
        createdBy: admin._id,
        completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // completed yesterday
      },
      {
        title: 'Security Audit',
        description: 'Conduct a thorough security audit of the application. Check for vulnerabilities and implement security best practices.',
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        priority: 'high',
        status: 'pending',
        assignedTo: user2._id,
        createdBy: admin._id
      },
      {
        title: 'Performance Testing',
        description: 'Conduct load testing and performance optimization. Identify bottlenecks and implement improvements.',
        dueDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000), // 18 days from now
        priority: 'medium',
        status: 'in-progress',
        assignedTo: user3._id,
        createdBy: admin._id
      },
      {
        title: 'User Feedback Integration',
        description: 'Implement user feedback system with rating and comments. Create dashboard for feedback analysis.',
        dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
        priority: 'low',
        status: 'pending',
        assignedTo: user1._id,
        createdBy: admin._id
      }
    ];

    for (const taskData of tasks) {
      const task = new Task(taskData);
      await task.save();
    }

    console.log('📋 Created sample tasks');

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`👤 Users created: ${await User.countDocuments()}`);
    console.log(`📋 Tasks created: ${await Task.countDocuments()}`);
    console.log('\n🔐 Demo Credentials:');
    console.log('Admin: admin@demo.com / password123');
    console.log('User 1: john@demo.com / password123');
    console.log('User 2: jane@demo.com / password123');
    console.log('User 3: bob@demo.com / password123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📦 Database connection closed');
    process.exit(0);
  }
};

// Run the seeding
seedData();