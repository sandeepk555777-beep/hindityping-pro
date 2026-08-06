import { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import TypingArea from "./components/TypingArea";
import Counter from "./components/Counter";
import ActionButtons from "./components/ActionButtons";
import transliterationService from "./services/transliteration";

function App() {
  const [englishText, setEnglishText] = useState("");
  const [hindiText, setHindiText] = useState("");

  useEffect(() => {
    setHindiText(transliterationService.transliterate(englishText));
  }, [englishText]);

  return (
    <div className="app">

      <Header />

      <TypingArea
        englishText={englishText}
        setEnglishText={setEnglishText}
        hindiText={hindiText}
      />

      <Counter englishText={englishText} />

      <ActionButtons
  hindiText={hindiText}
  setEnglishText={setEnglishText}
  setHindiText={setHindiText}
/>

    </div>
  );
}

export default App;