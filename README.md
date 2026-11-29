
# NextENT College Management Backend API

## Project Overview
A REST API for managing college activities, including students, faculty, departments, subjects, and attendance.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Postman

## Main Features
- User login and authentication
- Password hashing
- Role-based access control
- Admin user management
- Department management
- Subject management
- Faculty subject management
- Attendance marking and viewing
- Student profile and attendance viewing

## API Endpoints

### Authentication
- POST `/api/auth/login`

### Admin
- POST `/api/admin/users`
- GET `/api/admin/users`
- PUT `/api/admin/users/:id`
- PATCH `/api/admin/users/:id/role`
- DELETE `/api/admin/users/:id`
- POST `/api/admin/departments`
- GET `/api/admin/departments`
- POST `/api/admin/subjects`
- GET `/api/admin/subjects`

### Faculty
- GET `/api/faculty/subjects`
- GET `/api/faculty/subjects/:subjectId/students`
- POST `/api/faculty/attendance`
- GET `/api/faculty/attendance/:subjectId`

### Student
- GET `/api/student/profile`
- GET `/api/student/subjects`
- GET `/api/student/attendance`

## Installation

1. Install Node.js and MongoDB.
2. Open the project folder in VS Code.
3. Run:

`npm install`

4. Configure the `.env` file.
5. Start the server:

`npm run dev`

## Server
`http://localhost:5000`

## Testing
All API endpoints can be tested using Postman with the appropriate Bearer Token.

## Database
MongoDB database: `nextent_college`

