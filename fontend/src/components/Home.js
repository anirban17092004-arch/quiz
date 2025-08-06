
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const startQuiz = () => {
    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

 
    navigate("/quiz", { state: { name } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <div className="bg-white p-8 rounded shadow-md max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-4">🧠 Welcome to the Quiz!</h1>
        <p className="mb-4 text-gray-600">Enter your name to begin:</p>
        <input
          type="text"
          className="border border-gray-300 rounded w-full px-4 py-2 mb-4"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={startQuiz}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 w-full"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default HomePage;
