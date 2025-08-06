// QuizPage.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const QuizPage = () => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const location = useLocation();
  const name = location.state?.name || "Guest";

  useEffect(() => {
    axios
      .get("http://localhost:3001/questions")
      .then((res) => setQuestions(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleAnswer = () => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    setSelected("");

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  if (questions.length === 0) return <div className="p-6">Loading...</div>;

  if (finished)
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold mb-4">🎉 Well done, {name}!</h1>
        <p className="text-xl">Your score: {score} / {questions.length}</p>
      </div>
    );

  const q = questions[current];

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-xl font-semibold mb-4">👋 Hello, {name}!</h2>
      <p className="mb-3 font-medium">{current + 1}. {q.text}</p>
      {q.options.map((opt) => (
        <label key={opt} className="block mb-2">
          <input
            type="radio"
            name="option"
            value={opt}
            checked={selected === opt}
            onChange={() => setSelected(opt)}
          />
          <span className="ml-2">{opt}</span>
        </label>
      ))}
      <button
        onClick={handleAnswer}
        disabled={!selected}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
      >
        Submit Answer
      </button>
    </div>
  );
};

export default QuizPage;
