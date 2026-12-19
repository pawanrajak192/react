import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [input, setInput] = useState("");

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", "."
  ];

  // Button click handle karne ka function
  const handleClick = (value) => {
    if (value === "C") {
      setInput(""); // Poori screen clear
    } 
    else if (value === "DEL") {
      setInput(input.slice(0, -1)); // Aakhiri character hatana
    } 
    else if (value === "=") {
      try {
        // String expression ko calculate karke wapas string banana
        const result = eval(input).toString();
        setInput(result);
      } catch (error) {
        setInput("Error"); // Galat expression (jaise "5++") par Error dikhana
      }
    } 
    else {
      // Agar pehle se "Error" likha hai to usko hatakar naya number likho
      if (input === "Error") {
        setInput(value);
      } else {
        setInput(input + value); // Baaki numbers aur operators ko jodna
      }
    }
  };

  return (
    <div className='calculator'>
      <div className="display">{input || "0"}</div>

      <div className="buttons">
        {buttons.map((btn, index) => (
          <button key={index} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
