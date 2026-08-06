import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import TypingArea from "./components/TypingArea";
import Counter from "./components/Counter";
import ActionButtons from "./components/ActionButtons";
import Toolbar from "./components/Toolbar";
import { transliterate } from "./services/transliteration";

function App() {
  const [englishText, setEnglishText] = useState("");
  const [hindiText, setHindiText] = useState("");

  useEffect(() => {
  setHindiText(transliterate(englishText));
}, [englishText]);

  return (
    <div className="app">

      <Header />

      <div className="main-container">

        <TypingArea
          englishText={englishText}
          setEnglishText={setEnglishText}
          hindiText={hindiText}
        />

      </div>

      <Counter englishText={englishText} />

     <ActionButtons
  englishText={englishText}
  hindiText={hindiText}
  setEnglishText={setEnglishText}
  setHindiText={setHindiText}
/>
<Toolbar
  onCopy={() => {}}
  onClear={() => {}}
  onDownload={() => {}}
/>

    </div>
  );
}

export default App;