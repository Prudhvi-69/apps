const courseService = require('../services/courseService');

const courseController = {
  async getAllCourses(req, res) {
    try {
      const courses = await courseService.getAllCourses();
      res.json(courses);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async addCourse(req, res) {
    try {
      const course = await courseService.addCourse(req.body);
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async enrollStudent(req, res) {
    try {
      const { id } = req.params;
      const { student } = req.query;
      const course = await courseService.enrollStudent(id, student);
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async updateProgress(req, res) {
    try {
      const { id } = req.params;
      const { student, progress } = req.query;
      const course = await courseService.updateProgress(id, student, parseInt(progress));
      res.json(course);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getQuiz(req, res) {
    try {
      const { id } = req.params;
      const quiz = await courseService.getQuiz(id);
      res.json(quiz);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async submitQuiz(req, res) {
    try {
      const { id } = req.params;
      const { student, score } = req.query;
      const result = await courseService.submitQuiz(id, student, parseInt(score));
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = courseController;