var _s = $RefreshSig$();
import { useState, useEffect } from "react";
import { evaluate } from "mathjs";


function App() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => setInput("");
  const handleDelete = () => setInput((prev) => prev.slice(0, -1));

  const handleEqual = () => {
    try {
      const result = evaluate(input);
      setHistory((prev) => [...prev, `${input} = ${result}`]);
      setInput(String(result));
    } catch {
      setInput("Error");
      setTimeout(() => setInput(""), 1500);
    }
  };

  // ✅ Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((/[0-9+\-*/.%]/).test(e.key)) setInput((prev) => prev + e.key);
      if (e.key === "Enter") handleEqual();
      if (e.key === "Backspace") handleDelete();
      if (e.key === "Escape") handleClear();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="outerCalc">
      {/* Left section */}
      <div className="left">
        <h1 className="h1">CALCULATOR</h1>
        <div className="name">JAVASCRIPT PROJECT</div>
        <p>&#10555;</p>
        {/* Show calculation history */}
        <div className="history">
          {history.slice(-5).map((item, idx) => (
            <div key={idx}>{item}</div>
          ))}
        </div>
      </div>

      {/* Calculator UI */}
      <div className="calc">
        <input className="input" type="text" value={input} readOnly />
        <div className="buttons">
          {[
            ["AC", "DEL", "%", "/"],
            ["7", "8", "9", "*"],
            ["4", "5", "6", "-"],
            ["1", "2", "3", "+"],
            ["00", "0", ".", "="],
          ].map((row, i) => (
            <div key={i} className="row">
              {row.map((btn) => (
                <button
                  key={btn}
                  className={btn === "=" ? "equal" : ""}
                  onClick={() =>
                    btn === "AC"
                      ? handleClear()
                      : btn === "DEL"
                      ? handleDelete()
                      : btn === "="
                      ? handleEqual()
                      : handleClick(btn)
                  }
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
