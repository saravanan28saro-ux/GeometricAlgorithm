import React, { useState } from "react";
import Canvas from "./components/canvas";
import Controls from "./components/Controls";
import "./App.css";

function App() {
  const [points, setPoints] = useState([]);
  const [result, setResult] = useState({});

  const addPoint = (p) => {
    setPoints((prev) => [...prev, p]);
  };

  return (
    <div className="App">
      <h1>Geometric Algorithms Visualizer</h1>

      <Controls
        points={points}
        setPoints={setPoints}
        setResult={setResult}
      />

      <Canvas
        points={points}
        result={result}
        onAddPoint={addPoint}
      />

      {result?.distance > 0 && (
        <p>Distance: {result.distance.toFixed(2)}</p>
      )}
    </div>
  );
}

export default App;