import { useState, useRef, useEffect } from "react";
import Keyboard from "react-simple-keyboard";
import "react-simple-keyboard/build/css/index.css";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [showKeyboard, setShowKeyboard] = useState(false);

  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setShowKeyboard(false); // hide keyboard
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="app-container" ref={containerRef}>
      

      <input
        ref={inputRef}
        value={input}
        readOnly
        onFocus={() => setShowKeyboard(true)}
        className="text-input"
        placeholder="Click and Search Here.."
      />

      {showKeyboard && (
        <Keyboard
          onChange={(value) => setInput(value)}
          keyboardClassName="custom-keyboard"
          onKeyPress={(button) => {
            if (button === "{enter}") setShowKeyboard(false); // hide keyboard on Enter
          }}
        />
      )}
    </div>
  );
}

export default App;
