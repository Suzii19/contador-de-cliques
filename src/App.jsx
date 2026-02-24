import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const cores = ["#ff4081", "#ff9800", "#4caf50", "#2196f3", "#9c27b0"];

  return (
    <div className="container">
      <h1>🌟 Contador de Estrelas 🌟</h1>

      <h2>Total: {count}</h2>

      <div className="stars">
        {Array.from({ length: count }).map((_, index) => (
          <span
            key={index}
            style={{ color: cores[index % cores.length] }}
          >
            ★
          </span>
        ))}
      </div>

      <button onClick={() => setCount(count + 1)}>
        Adicionar Estrela 
      </button>

      {count > 0 && (
        <button className="reset" onClick={() => setCount(0)}>
          Resetar 
        </button>
      )}
    </div>
  );
}

export default App;