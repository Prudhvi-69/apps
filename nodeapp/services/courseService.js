const CourseModule = require('../models/CourseModule');

class CourseService {
  async getAllCourses() {
    return await CourseModule.find();
  }

  async addCourse(courseData) {
    const course = new CourseModule(courseData);
    return await course.save();
  }

  async enrollStudent(id, student) {
    const course = await CourseModule.findById(id);
    if (!course) throw new Error('Course not found');
    
    if (!course.enrolledStudents.includes(student)) {
      course.enrolledStudents.push(student);
      await course.save();
    }
    return course;
  }

  async updateProgress(id, student, progress) {
    const course = await CourseModule.findById(id);
    if (!course) throw new Error('Course not found');
    
    course.progress.set(student, progress);
    await course.save();
    return course;
  }

  async getQuiz(id) {
    const course = await CourseModule.findById(id);
    if (!course) throw new Error('Course not found');
    return course.quizQuestions;
  }

  async submitQuiz(id, student, score) {
    const course = await CourseModule.findById(id);
    if (!course) throw new Error('Course not found');
    
    course.scores.set(student, score);
    await course.save();
    return 'Score submitted!';
  }
}

module.exports = new CourseService();