import React, { useEffect, useState } from "react";
import { fetchCourses, enrollInCourse } from "../api";
import { useNavigate } from "react-router-dom";

function CourseList() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();
  const student = "john_doe";

  useEffect(() => {
    fetchCourses().then(setCourses);
  }, []);

  const handleEnroll = (id) => {
    enrollInCourse(id, student).then(() => alert("Enrolled successfully!"));
  };

  return (
    <div className="course-list">
      <h2>All Courses</h2>
      {courses.map((course) => (
        <div key={course._id} className="course-card">
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <button onClick={() => handleEnroll(course._id)}>Enroll</button>
          <button onClick={() => navigate(`/progress/${course._id}`)}>Progress</button>
          <button onClick={() => navigate(`/quiz/${course._id}`)}>Take Quiz</button>
        </div>
      ))}
    </div>
  );
}

export default CourseList;
