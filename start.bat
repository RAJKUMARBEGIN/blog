@echo off
echo Starting MicroBlog Application...
echo.

echo Installing backend dependencies...
cd backend
call npm install
echo.

echo Starting backend server...
start "Backend Server" cmd /k "npm run dev"
echo Backend server started on http://localhost:5002
echo.

cd ..

echo Installing frontend dependencies...
cd frontend
call npm install
echo.

echo Starting frontend development server...
start "Frontend Server" cmd /k "npm start"
echo Frontend server will start on http://localhost:3000
echo.

echo Both servers are starting...
echo Backend API: http://localhost:5002
echo Frontend App: http://localhost:3000
echo.
echo Make sure MongoDB is running on your system!
echo.
echo Features:
echo - User registration and login
echo - Post creation (280 chars max)
echo - Follow/unfollow users
echo - Personal feed and public timeline
echo - User search functionality
echo - Like posts
echo.
pause