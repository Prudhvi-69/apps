const express = require('express');
const router = express.Router();
const courseService = require('../services/courseService');

router.get('/', async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const course = await courseService.addCourse(req.body);
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id/enroll', async (req, res) => {
  try {
    const { id } = req.params;
    const { student } = req.query;
    const course = await courseService.enrollStudent(id, student);
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id/progress', async (req, res) => {
  try {
    const { id } = req.params;
    const { student, progress } = req.query;
    const course = await courseService.updateProgress(id, student, parseInt(progress));
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id/quiz', async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await courseService.getQuiz(id);
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:id/quiz', async (req, res) => {
  try {
    const { id } = req.params;
    const { student, score } = req.query;
    const result = await courseService.submitQuiz(id, student, parseInt(score));
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;