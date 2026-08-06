import dictionary from "../data/dictionary";

class TransliterationService {

  transliterate(text) {

    if (!text) return "";

    return text
      .split(" ")
      .map(word => dictionary[word.toLowerCase()] || word)
      .join(" ");

  }

}

export default new TransliterationService();