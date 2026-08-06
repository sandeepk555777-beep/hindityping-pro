import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import TypingArea from "./components/TypingArea";
import ActionButtons from "./components/ActionButtons";
import Counter from "./components/Counter";

function App() {
  const [englishText, setEnglishText] = useState("");

  // अभी Translation बाद में जोड़ेंगे
  const hindiText = "";

  return (
    <div className="app">
      <div className="card">
        <Header />

        <TypingArea
          englishText={englishText}
          setEnglishText={setEnglishText}
          hindiText={hindiText}
        />

        <ActionButtons />

        <Counter englishText={englishText} />
      </div>
    </div>
  );
}

export default App;