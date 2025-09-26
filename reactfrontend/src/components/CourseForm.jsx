import React, { useState } from "react";
import { addCourse } from "../api";

function CourseForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quiz, setQuiz] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const quizQuestions = quiz.split("\n").filter((q) => q.includes("*"));
    addCourse({ title, description, quizQuestions }).then(() => {
      alert("Course added!");
      setTitle("");
      setDescription("");
      setQuiz("");
    });
  };

  return (
    <div className="course-form">
      <h2>Add Course</h2>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
        <textarea value={quiz} onChange={(e) => setQuiz(e.target.value)} placeholder="Quiz questions (question*answer)" rows="6" />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default CourseForm;
