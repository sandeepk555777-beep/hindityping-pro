import dictionary from "../../data/dictionary";
import { searchWord } from "../../utils/searchWord";

const basicEngine = {
  transliterate(text) {
    if (!text) return "";

    return text
      .split(/\s+/)
      .map((word) => {
        return searchWord(word, dictionary) || word;
      })
      .join(" ");
  },
};

export default basicEngine;