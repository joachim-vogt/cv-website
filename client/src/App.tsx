import { useState } from "react";
import cat_wizard from "./assets/crow-cat-wizard-crop.png";
import crow_cropped from "./assets/crow-cropped.png";
import "./App.css";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Now breathe, you are on the Path of Righteousness</h1>
      <div>
        <a href="http://localhost:5173/" target="_blank">
          <img src={crow_cropped} className="logo crow" alt="Crow logo" />
        </a>
        <a href="http://localhost:5173/" target="_blank">
          <img src={cat_wizard} className="logo cat" alt="Cat logo" />
        </a>
      </div>
      <h1>And here I am, Joachim.</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>{count}</button>
      </div>
      <p className="read-the-docs">
        You are not forgotten, neither have you been forsaken.
      </p>
    </>
  );
}

export default App;
