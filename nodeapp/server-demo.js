const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8080;

// In-memory data store
let courses = [
  {
    _id: '1',
    title: 'Java Basics',
    description: 'Introduction to Java Programming',
    enrolledStudents: [],
    progress: {},
    quizQuestions: ['What is JVM?*Java Virtual Machine', 'What is OOP?*Object Oriented Programming'],
    scores: {}
  }
];
let nextId = 2;

app.use(cors({ origin: 'http://localhost:8081' }));
app.use(express.json());

// Get all courses
app.get('/api/courses', (req, res) => {
  res.json(courses);
});

// Add new course
app.post('/api/courses', (req, res) => {
  const course = {
    _id: String(nextId++),
    ...req.body,
    enrolledStudents: [],
    progress: {},
    scores: {}
  };
  courses.push(course);
  res.json(course);
});

// Enroll student
app.put('/api/courses/:id/enroll', (req, res) => {
  const course = courses.find(c => c._id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  
  const { student } = req.query;
  if (!course.enrolledStudents.includes(student)) {
    course.enrolledStudents.push(student);
  }
  res.json(course);
});

// Update progress
app.put('/api/courses/:id/progress', (req, res) => {
  const course = courses.find(c => c._id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  
  const { student, progress } = req.query;
  course.progress[student] = parseInt(progress);
  res.json(course);
});

// Get quiz
app.get('/api/courses/:id/quiz', (req, res) => {
  const course = courses.find(c => c._id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json(course.quizQuestions);
});

// Submit quiz
app.post('/api/courses/:id/quiz', (req, res) => {
  const course = courses.find(c => c._id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  
  const { student, score } = req.query;
  course.scores[student] = parseInt(score);
  res.json('Score submitted!');
});

app.listen(PORT, () => {
  console.log(`Demo server running on port ${PORT}`);
});