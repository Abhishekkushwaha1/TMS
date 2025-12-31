#!/bin/bash

# Task Management System - Development Startup Script

echo "🚀 Starting Task Management System..."
echo "=================================="

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if Node.js is installed
if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check if MongoDB is running
if ! command_exists mongod && ! command_exists mongo; then
    echo "⚠️  MongoDB is not installed or not running."
    echo "Please install and start MongoDB:"
    echo "macOS: brew install mongodb-community && brew services start mongodb/brew/mongodb-community"
    echo "Ubuntu: sudo apt install mongodb && sudo systemctl start mongod"
    echo "Windows: Download from https://www.mongodb.com/try/download/community"
fi

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install backend dependencies"
        exit 1
    fi
else
    echo "✅ Backend dependencies already installed"
fi

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install frontend dependencies"
        exit 1
    fi
else
    echo "✅ Frontend dependencies already installed"
fi

# Go back to root directory
cd ..

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "⚙️  Creating environment configuration..."
    cp backend/.env backend/.env.example 2>/dev/null || echo "Environment file already exists"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🔧 Next steps:"
echo "1. Make sure MongoDB is running on your system"
echo "2. Update backend/.env with your MongoDB connection string if needed"
echo "3. Run the following commands in separate terminal windows:"
echo ""
echo "   Backend (API Server - Port 5000):"
echo "   cd backend && npm run dev"
echo ""
echo "   Frontend (React App - Port 3000):"
echo "   cd frontend && npm start"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Default admin credentials:"
echo "   Email: admin@demo.com"
echo "   Password: password123"
echo ""
echo "Happy coding! 🎉"