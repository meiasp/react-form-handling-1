import "./App.css";
import { useState } from 'react';

function App() {
  const [greetText,setGreetText] = useState("Greeting Message");
  const [inputText, setInputText] = useState("");

  const handleUpdate = () => {
    if (inputText.trim() === "") return;   
    setGreetText(inputText);
    setInputText("");                      
  };

  return (
    <div className="App">
      <div className="greeting-container">{greetText}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message" 
          type="text" 
          value={inputText} 
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleUpdate}>Update text</button>
      </div>
    </div>
  );
}

export default App;
