import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const handleClick = (value) => {
    if (value === '=') {
      try {
        setAnswer(eval(question) || "Math Error");
        setQuestion('');
      } catch {
        setAnswer("Math Error");
      }
    } else if (value === 'C') {
      setQuestion('');
      setAnswer('');
    } else if (value === 'CE') {
      setQuestion(question.slice(0, -1));
    } else {
      setQuestion(question + value);
    }
  };

  const buttons = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '.', '0', '=', '*', 'C', 'CE', '/'];

  return (
    <div className="calculator">
      <h2>React Calculator</h2>
      <div className="screen">
        <input type="text" value={question} readOnly />
        <input type="text" value={answer} readOnly />
      </div>
      <div className="buttons">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
