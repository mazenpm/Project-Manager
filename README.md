# 🚀 Personal Project Manager - Online Edition

A modern, full-stack web application for managing personal projects with user authentication, cloud storage, and real-time synchronization.

## ✨ Features

- **🔐 User Authentication**: Secure login/registration with JWT tokens
- **☁️ Cloud Storage**: All data is saved to MongoDB and persists across sessions
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **🌙 Dark/Light Mode**: Toggle between themes for comfortable viewing
- **📊 Project Analytics**: Visual charts and progress tracking
- **📅 Task Management**: Kanban board, calendar view, and time tracking
- **🔄 Real-time Sync**: Data automatically syncs across all devices
- **🔒 Secure**: Password hashing, JWT authentication, and user isolation

## 🏗️ Architecture

- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite
- **Backend**: Node.js + Express.js + MongoDB + Mongoose
- **Authentication**: JWT tokens with bcrypt password hashing
- **Database**: MongoDB with user-specific data isolation
- **Real-time**: WebSocket support for live updates

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- MongoDB (local or cloud instance)

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd personal-project-manager
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Secret (Change this in production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/project-manager

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

**Or use MongoDB Atlas (cloud):**
- Sign up at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a cluster and get your connection string
- Update `MONGODB_URI` in `.env`

### 4. Start the Backend Server

```bash
# Development mode (with auto-restart)
npm run dev:server

# Production mode
npm run server
```

The backend will start on port 5000.

### 5. Start the Frontend

In a new terminal:

```bash
npm run dev
```

The frontend will start on port 3000.

### 6. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📁 Project Structure

```
personal-project-manager/
├── backend/
│   └── server.js              # Express.js backend server
├── src/
│   ├── components/            # React components
│   │   ├── AuthWrapper.tsx    # Authentication wrapper
│   │   ├── LoginModal.tsx     # Login form
│   │   ├── RegisterModal.tsx  # Registration form
│   │   └── ...                # Other components
│   ├── contexts/              # React contexts
│   │   ├── AuthContext.tsx    # Authentication state
│   │   ├── ProjectContext.tsx # Project management
│   │   └── ...                # Other contexts
│   ├── pages/                 # Page components
│   └── App.tsx               # Main application
├── .env                      # Environment variables
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## 🔧 Available Scripts

- `npm run dev` - Start frontend development server
- `npm run server` - Start backend server
- `npm run dev:server` - Start backend with auto-restart
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build

## 🌐 Deployment

### Frontend (Vercel/Netlify)

1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting platform

### Backend (Heroku/Railway)

1. Set environment variables in your hosting platform
2. Deploy the `backend` folder
3. Update `API_BASE_URL` in `AuthContext.tsx` to point to your deployed backend

### Database (MongoDB Atlas)

1. Create a MongoDB Atlas cluster
2. Get your connection string
3. Update `MONGODB_URI` in your backend environment

## 🔒 Security Features

- **Password Hashing**: Bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based authentication
- **User Isolation**: Each user can only access their own data
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured for production use

## 📱 Mobile Support

The application is fully responsive and works great on:
- 📱 Smartphones
- 📱 Tablets
- 💻 Desktop computers
- 🌐 All modern browsers

## 🚀 Future Enhancements

- [ ] Real-time collaboration
- [ ] File attachments
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] API rate limiting
- [ ] Multi-language support
- [ ] Mobile app (React Native)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check the console for error messages
2. Verify MongoDB is running
3. Check environment variables
4. Open an issue on GitHub

## 🎉 Getting Started

1. **Create an Account**: Click "Create Account" on the welcome screen
2. **Add Your First Project**: Use the "New Project" button
3. **Create Tasks**: Add tasks to your projects
4. **Track Progress**: Monitor your project analytics
5. **Stay Organized**: Use tags, priorities, and deadlines

Welcome to your new project management experience! 🎯
