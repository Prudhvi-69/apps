# Learning Management System - Node.js API

This is a Node.js/Express.js conversion of the Spring Boot Learning Management System API.

## Features

- Course management (CRUD operations)
- Student enrollment
- Progress tracking
- Quiz system with scoring
- RESTful API endpoints

## API Endpoints

- `GET /api/courses` - Get all courses
- `POST /api/courses` - Add new course
- `PUT /api/courses/:id/enroll?student=name` - Enroll student
- `PUT /api/courses/:id/progress?student=name&progress=value` - Update progress
- `GET /api/courses/:id/quiz` - Get quiz questions
- `POST /api/courses/:id/quiz?student=name&score=value` - Submit quiz score

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start MongoDB service

3. Run the application:
   ```bash
   npm start
   ```

4. Run tests:
   ```bash
   npm test
   ```

## Environment Variables

- `PORT` - Server port (default: 8080)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production/test)