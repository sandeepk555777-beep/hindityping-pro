import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import TypingArea from "./components/TypingArea";
import Counter from "./components/Counter";
import ActionButtons from "./components/ActionButtons";
import transliterationService from "./services/transliteration";
import basicEngine from "./services/engines/basicEngine";

import dictionary from "./data/dictionary";
import { getSuggestions } from "./utils/getSuggestions";

function App() {
  const [englishText, setEnglishText] = useState("");
  const [hindiText, setHindiText] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Initialize engine once
  useEffect(() => {
    transliterationService.setEngine(basicEngine);
  }, []);

  // Convert English → Hindi
 useEffect(() => {
  setHindiText(
    transliterationService.transliterate(englishText)
  );

  setSuggestions(
    getSuggestions(englishText, dictionary)
  );
}, [englishText]);

  return (
  <div className="app">

    <Header />

    <main className="container">

      <TypingArea
  englishText={englishText}
  setEnglishText={setEnglishText}
  hindiText={hindiText}
  suggestions={suggestions}
  onSuggestionClick={(word) => {

    const words = englishText.split(" ");

    words[words.length - 1] = word;

    setEnglishText(words.join(" ") + " ");

  }}
/>

      <Counter englishText={englishText} />

      <ActionButtons
        hindiText={hindiText}
        setEnglishText={setEnglishText}
        setHindiText={setHindiText}
      />

    </main>

  </div>
);
}

export default App;