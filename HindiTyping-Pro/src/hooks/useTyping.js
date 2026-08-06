import { useState } from "react";

export function useTyping() {
  const [englishText, setEnglishText] = useState("");
  const [hindiText, setHindiText] = useState("");

  return {
    englishText,
    setEnglishText,
    hindiText,
    setHindiText,
  };
}