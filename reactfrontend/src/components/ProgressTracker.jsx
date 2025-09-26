import React, { useState, useEffect } from "react";
import { fetchCourses, updateProgress } from "../api";
import { useParams } from "react-router-dom";

function ProgressTracker() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [progress, setProgressValue] = useState(0);
  const student = "john_doe";

  useEffect(() => {
    fetchCourses().then((data) => {
      const course = data.find((c) => c.id === parseInt(id));
      setCourse(course);
      setProgressValue(course?.progress?.[student] || 0);
    });
  }, [id]);

  const handleUpdate = () => {
    updateProgress(id, student, progress).then(() => alert("Progress updated"));
  };

  if (!course) return <p>Loading...</p>;

  return (
    <div className="progress-tracker">
      <h2>{course.title} - Progress</h2>
      <input
        type="number"
        value={progress}
        onChange={(e) => setProgressValue(e.target.value)}
        min="0"
        max="100"
      />
      <button onClick={handleUpdate}>Update Progress</button>
    </div>
  );
}

export default ProgressTracker;
