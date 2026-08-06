class TransliterationService {
  constructor() {
    this.engine = null;
  }

  setEngine(engine) {
    this.engine = engine;
  }

  transliterate(text) {
    if (!text) return "";

    if (!this.engine) {
      return text;
    }

    return this.engine.transliterate(text);
  }
}

export default new TransliterationService();