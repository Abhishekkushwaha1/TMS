# Task Management System

A full-stack Task Management System built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- **User Authentication**: Secure registration and login system
- **Task Management**: Create, read, update, and delete tasks
- **Priority System**: Organize tasks by priority levels with color coding
- **Task Assignment**: Admin users can assign tasks to specific users
- **Pagination**: Efficient task list display with AJAX pagination
- **User Management**: Admin functionality to add/remove users
- **Responsive Design**: Mobile-friendly interface using Bootstrap

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/tms
   JWT_SECRET=your_jwt_secret_here
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login

### Tasks
- GET `/api/tasks` - Get all tasks with pagination
- POST `/api/tasks` - Create a new task
- GET `/api/tasks/:id` - Get task details
- PUT `/api/tasks/:id` - Update a task
- DELETE `/api/tasks/:id` - Delete a task
- PATCH `/api/tasks/:id/status` - Update task status

### Users (Admin only)
- GET `/api/users` - Get all users
- POST `/api/users` - Add a new user
- DELETE `/api/users/:id` - Remove a user

## Task Priority Levels

- **High**: Red (#dc3545)
- **Medium**: Orange (#fd7e14)
- **Low**: Green (#198754)

## Technology Stack

- **Frontend**: React.js, Bootstrap, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Styling**: Bootstrap 5

## License

ISC