const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

// Create a simple Express app for testing
const express = require('express');
const cors = require('cors');
const CourseModule = require('./models/CourseModule');

const app = express();
app.use(cors());
app.use(express.json());

// Simple routes for testing
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await CourseModule.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/courses', async (req, res) => {
  try {
    const course = new CourseModule(req.body);
    await course.save();
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/courses/:id/enroll', async (req, res) => {
  try {
    const course = await CourseModule.findById(req.params.id);
    if (!course.enrolledStudents.includes(req.query.student)) {
      course.enrolledStudents.push(req.query.student);
      await course.save();
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/courses/:id/progress', async (req, res) => {
  try {
    const course = await CourseModule.findById(req.params.id);
    course.progress.set(req.query.student, parseInt(req.query.progress));
    await course.save();
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/courses/:id/quiz', async (req, res) => {
  try {
    const course = await CourseModule.findById(req.params.id);
    res.json(course.quizQuestions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/courses/:id/quiz', async (req, res) => {
  try {
    const course = await CourseModule.findById(req.params.id);
    course.scores.set(req.query.student, parseInt(req.query.score));
    await course.save();
    res.json('Score submitted!');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

describe('Learning Management API Tests', () => {
  let courseId;
  let mongoServer;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  beforeEach(async () => {
    await CourseModule.deleteMany({});
    const course = new CourseModule({
      title: 'Java Basics',
      description: 'Intro to Java',
      quizQuestions: ['What is JVM?*Java Virtual Machine', 'What is OOP?*Object Oriented Programming']
    });
    const savedCourse = await course.save();
    courseId = savedCourse._id;
  });

  afterAll(async () => {
    await mongoose.connection.close();
    await mongoServer.stop();
  });

  test('should add a new course', async () => {
    const courseData = { title: 'Python', description: 'Intro to Python' };
    const response = await request(app).post('/api/courses').send(courseData).expect(200);
    expect(response.body.title).toBe('Python');
  });

  test('should get all courses', async () => {
    const response = await request(app).get('/api/courses').expect(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0].title).toBe('Java Basics');
  });

  test('should enroll student in course', async () => {
    const response = await request(app).put(`/api/courses/${courseId}/enroll?student=john_doe`).expect(200);
    expect(response.body.enrolledStudents).toContain('john_doe');
  });

  test('should update student progress', async () => {
    const response = await request(app).put(`/api/courses/${courseId}/progress?student=john_doe&progress=60`).expect(200);
    expect(response.body.progress.john_doe).toBe(60);
  });

  test('should get quiz questions', async () => {
    const response = await request(app).get(`/api/courses/${courseId}/quiz`).expect(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toBe('What is JVM?*Java Virtual Machine');
  });

  test('should submit quiz score', async () => {
    const response = await request(app).post(`/api/courses/${courseId}/quiz?student=john_doe&score=80`).expect(200);
    expect(response.body).toBe('Score submitted!');
  });

  test('should not enroll same student twice', async () => {
    await request(app).put(`/api/courses/${courseId}/enroll?student=john_doe`);
    const response = await request(app).put(`/api/courses/${courseId}/enroll?student=john_doe`).expect(200);
    expect(response.body.enrolledStudents.length).toBe(1);
  });

  test('should return empty array when no courses exist', async () => {
    await CourseModule.deleteMany({});
    const response = await request(app).get('/api/courses').expect(200);
    expect(response.body).toEqual([]);
  });

  test('should return correct number of quiz questions', async () => {
    const response = await request(app).get(`/api/courses/${courseId}/quiz`).expect(200);
    expect(response.body.length).toBe(2);
  });

  test('should override quiz score when submitted multiple times', async () => {
    await request(app).post(`/api/courses/${courseId}/quiz?student=john_doe&score=60`).expect(200);
    await request(app).post(`/api/courses/${courseId}/quiz?student=john_doe&score=90`).expect(200);
    const response = await request(app).get('/api/courses').expect(200);
    expect(response.body[0].scores.john_doe).toBe(90);
  });
});