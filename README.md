# MicroBlog - Simple Micro-blogging Application

A Twitter-like micro-blogging application built with the MERN stack (MongoDB, Express.js, React, Node.js) where users can post short messages, follow other users, and view feeds.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Post Management**: Create, view, and delete posts (280 character limit)
- **Social Features**: Follow/unfollow users, view personalized feed
- **User Search**: Find and follow other users
- **Dual Timeline**: Personal feed and public timeline
- **Like System**: Like and unlike posts
- **Real-time Updates**: Dynamic post feeds and statistics
- **Simple UI**: Clean, Twitter-inspired interface

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with your configuration:
   ```
   MONGODB_URI=mongodb://localhost:27017/microblog
   JWT_SECRET=your_jwt_secret_key_for_microblog
   PORT=5002
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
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

## Usage

1. Open your browser and go to `http://localhost:3000`
2. Register a new account with username, email, and password
3. Login with your credentials
4. Start posting your thoughts (max 280 characters)
5. Search for other users and follow them
6. Switch between "My Feed" (posts from people you follow) and "Public Timeline" (all posts)
7. Like posts and interact with the community

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Posts
- `GET /api/posts/feed` - Get personalized feed (protected)
- `GET /api/posts/public` - Get public timeline
- `GET /api/posts/user/:userId` - Get user's posts
- `POST /api/posts` - Create a new post (protected)
- `DELETE /api/posts/:id` - Delete a post (protected)
- `POST /api/posts/:id/like` - Like/unlike a post (protected)

### Users & Following
- `GET /api/users/search` - Search users by username/name
- `GET /api/users/:username` - Get user profile
- `POST /api/users/:userId/follow` - Follow a user (protected)
- `POST /api/users/:userId/unfollow` - Unfollow a user (protected)
- `GET /api/users/:userId/following-status` - Check if following user (protected)
- `GET /api/users/:userId/followers` - Get user's followers
- `GET /api/users/:userId/following` - Get user's following list

## Technology Stack

- **Frontend**: React, Axios, Context API
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Styling**: Simple CSS (Twitter-inspired)

## Project Structure

```
blog/
├── backend/
│   ├── models/
│   │   ├── User.js (with followers/following)
│   │   └── Post.js (with likes)
│   ├── routes/
│   │   ├── auth.js (authentication)
│   │   ├── posts.js (post management)
│   │   └── users.js (following system)
│   ├── middleware/
│   │   └── auth.js (JWT verification)
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Navbar.js
    │   │   ├── PostForm.js
    │   │   ├── Post.js
    │   │   ├── Feed.js
    │   │   └── UserSearch.js
    │   ├── contexts/
    │   │   └── AuthContext.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Key Features Explained

### Following System
- Users can search for other users by username or name
- Follow/unfollow functionality with real-time updates
- Personalized feed shows posts only from followed users
- Public timeline shows all posts from all users

### Post Management
- 280 character limit (like Twitter)
- Real-time character counter with warnings
- Users can only delete their own posts
- Posts show author info and timestamps

### Authentication
- Secure JWT-based authentication
- Username and email validation
- Password hashing with bcryptjs
- Protected routes for authenticated features

## Future Enhancements

- User profiles with bio editing
- Image uploads for posts
- Repost/retweet functionality
- Hashtag support
- Direct messaging
- Email notifications
- User verification system