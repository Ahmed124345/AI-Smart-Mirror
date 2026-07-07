// Seed script to populate initial data
// Run with: node seed.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// Models
const Friend = require('./models/Friend');
const Todo = require('./models/Todo');
const Budget = require('./models/Budget');
const Expense = require('./models/Expense');

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-assistant';

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Friend.deleteMany({});
    await Todo.deleteMany({});
    await Budget.deleteMany({});
    await Expense.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Seed Friends
    const friends = await Friend.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1 (555) 123-4567',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+1 (555) 234-5678',
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        phone: '+1 (555) 345-6789',
      },
      {
        name: 'Alice Williams',
        email: 'alice@example.com',
        phone: '+1 (555) 456-7890',
      },
    ]);
    console.log(`✅ Seeded ${friends.length} friends`);

    // Seed Todos
    const todos = await Todo.insertMany([
      {
        title: 'Complete project report',
        priority: 'High',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        completed: false,
      },
      {
        title: 'Call Dr. Smith for appointment',
        priority: 'Medium',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        completed: false,
      },
      {
        title: 'Grocery shopping',
        priority: 'Low',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        completed: false,
      },
      {
        title: 'Review team feedback',
        priority: 'High',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        completed: true,
      },
      {
        title: 'Exercise for 30 minutes',
        priority: 'Medium',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        completed: false,
      },
    ]);
    console.log(`✅ Seeded ${todos.length} todos`);

    // Seed Budget
    const now = new Date();
    const budget = await Budget.create({
      monthlyLimit: 5000,
      month: now.getMonth() + 1,
      year: now.getFullYear(),
    });
    console.log('✅ Seeded budget');

    // Seed Expenses
    const expenses = await Expense.insertMany([
      {
        amount: 45.5,
        category: 'Food',
        description: 'Lunch at cafe',
        date: new Date(),
      },
      {
        amount: 120,
        category: 'Travel',
        description: 'Uber ride to office',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        amount: 250,
        category: 'Shopping',
        description: 'New shoes',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        amount: 80,
        category: 'Entertainment',
        description: 'Movie tickets',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        amount: 150,
        category: 'Utilities',
        description: 'Internet bill',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        amount: 35,
        category: 'Food',
        description: 'Dinner with friends',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Seeded ${expenses.length} expenses`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nSample Data Summary:');
    console.log(`- Friends: ${friends.length}`);
    console.log(`- Todos: ${todos.length}`);
    console.log(`- Expenses: ${expenses.length}`);
    console.log(`- Monthly Budget: $${budget.monthlyLimit}`);
    console.log(`- Total Expenses: $${expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();
