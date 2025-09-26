import React, { useState, useEffect } from "react";
import { getQuiz, submitQuiz } from "../api";
import { useParams } from "react-router-dom";

function QuizPage() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const student = "john_doe";

  useEffect(() => {
    getQuiz(id).then(setQuestions);
  }, [id]);

  const handleChange = (q, val) => {
    setAnswers({ ...answers, [q]: val });
  };

  const handleSubmit = () => {
    let score = 0;
    questions.forEach((q) => {
      const [question, correct] = q.split("*");
      if (answers[question] === correct) score++;
    });
    submitQuiz(id, student, score).then(() => alert(`You scored ${score}/${questions.length}`));
  };

  return (
    <div className="quiz-page">
      <h2>Quiz</h2>
      {questions.map((q, i) => {
        const [question] = q.split("*");
        return (
          <div key={i}>
            <p>{question}</p>
            <input onChange={(e) => handleChange(question, e.target.value)} />
          </div>
        );
      })}
      <button onClick={handleSubmit}>Submit Quiz</button>
    </div>
  );
}

export default QuizPage;
