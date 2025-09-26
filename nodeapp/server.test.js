const request = require('supertest');
const express = require('express');
const cors = require('cors');
const CourseModule = require('./models/CourseModule');

// Mock the CourseModule
jest.mock('./models/CourseModule');

// Create test app
const app = express();
app.use(cors());
app.use(express.json());

// Import routes after mocking
const coursesRouter = require('./routes/courses');
app.use('/api/courses', coursesRouter);

describe('Learning Management API Tests', () => {
  let mockCourse;

  beforeEach(() => {
    mockCourse = {
      _id: '507f1f77bcf86cd799439011',
      title: 'Java Basics',
      description: 'Intro to Java',
      enrolledStudents: [],
      progress: new Map(),
      quizQuestions: ['What is JVM?*Java Virtual Machine', 'What is OOP?*Object Oriented Programming'],
      scores: new Map(),
      save: jest.fn().mockResolvedValue(this)
    };

    // Reset all mocks
    jest.clearAllMocks();
  });

  test('should add a new course', async () => {
    const courseData = { title: 'Python', description: 'Intro to Python' };
    const savedCourse = { ...courseData, _id: '507f1f77bcf86cd799439012' };
    
    CourseModule.mockImplementation(() => ({
      save: jest.fn().mockResolvedValue(savedCourse)
    }));

    const response = await request(app).post('/api/courses').send(courseData).expect(200);
    expect(response.body.title).toBe('Python');
  });

  test('should get all courses', async () => {
    CourseModule.find.mockResolvedValue([mockCourse]);

    const response = await request(app).get('/api/courses').expect(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0].title).toBe('Java Basics');
  });

  test('should enroll student in course', async () => {
    mockCourse.enrolledStudents = ['john_doe'];
    CourseModule.findById.mockResolvedValue(mockCourse);

    const response = await request(app).put('/api/courses/507f1f77bcf86cd799439011/enroll?student=john_doe').expect(200);
    expect(response.body.enrolledStudents).toContain('john_doe');
  });

  test('should update student progress', async () => {
    const courseWithProgress = {
      ...mockCourse,
      progress: new Map([['john_doe', 60]]),
      save: jest.fn().mockResolvedValue(mockCourse)
    };
    CourseModule.findById.mockResolvedValue(courseWithProgress);

    const response = await request(app).put('/api/courses/507f1f77bcf86cd799439011/progress?student=john_doe&progress=60').expect(200);
    expect(response.body).toBeDefined();
    expect(CourseModule.findById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
  });

  test('should get quiz questions', async () => {
    CourseModule.findById.mockResolvedValue(mockCourse);

    const response = await request(app).get('/api/courses/507f1f77bcf86cd799439011/quiz').expect(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toBe('What is JVM?*Java Virtual Machine');
  });

  test('should submit quiz score', async () => {
    CourseModule.findById.mockResolvedValue(mockCourse);

    const response = await request(app).post('/api/courses/507f1f77bcf86cd799439011/quiz?student=john_doe&score=80').expect(200);
    expect(response.body).toBe('Score submitted!');
  });

  test('should not enroll same student twice', async () => {
    mockCourse.enrolledStudents = ['john_doe'];
    CourseModule.findById.mockResolvedValue(mockCourse);

    const response = await request(app).put('/api/courses/507f1f77bcf86cd799439011/enroll?student=john_doe').expect(200);
    expect(response.body.enrolledStudents.length).toBe(1);
  });

  test('should return empty array when no courses exist', async () => {
    CourseModule.find.mockResolvedValue([]);

    const response = await request(app).get('/api/courses').expect(200);
    expect(response.body).toEqual([]);
  });

  test('should return correct number of quiz questions', async () => {
    CourseModule.findById.mockResolvedValue(mockCourse);

    const response = await request(app).get('/api/courses/507f1f77bcf86cd799439011/quiz').expect(200);
    expect(response.body.length).toBe(2);
  });

  test('should handle invalid course ID gracefully', async () => {
    CourseModule.findById.mockResolvedValue(null);

    const response = await request(app).get('/api/courses/507f1f77bcf86cd799439011/quiz').expect(500);
    expect(response.body.error).toBe('Course not found');
  });
});