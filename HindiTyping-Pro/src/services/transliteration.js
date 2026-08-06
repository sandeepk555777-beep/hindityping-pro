import dictionary from "../data/dictionary";
import { romanToHindi } from "./romanToHindi";

class TransliterationService {
  transliterate(text) {
    if (!text) return "";

    return text
      .split(" ")
      .map((word) => {
        const lower = word.toLowerCase();

        if (dictionary[lower]) {
          return dictionary[lower];
        }

        return romanToHindi(word);
      })
      .join(" ");
  }
}

export default new TransliterationService();