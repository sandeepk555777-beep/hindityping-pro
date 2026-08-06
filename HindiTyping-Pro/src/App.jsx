import "./App.css";

function App() {
  return (
    <div className="app">

      <div className="card">

        <h1>Hindi Typing Pro</h1>

        <p>
          Fast • Accurate • Free Hindi Typing Tool
        </p>

        <div className="typing-area">

          <textarea
            placeholder="Type English here..."
          />

          <textarea
            placeholder="Hindi Translation..."
            readOnly
          />

        </div>

        <div className="buttons">

          <button>📋 Copy</button>

          <button>🗑 Clear</button>

          <button>⬇ Download</button>

        </div>

        <div className="counter">

          <span>Characters : 0</span>

          <span>Words : 0</span>

        </div>

      </div>

    </div>
  );
}

export default App;