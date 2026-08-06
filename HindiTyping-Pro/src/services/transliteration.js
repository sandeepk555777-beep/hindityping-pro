class TransliterationService {
  constructor() {
    this.engine = null;
  }

  async initialize() {
    // Engine later
    return true;
  }

  transliterate(text) {
    if (!text) return "";
    return text;
  }
}

const transliterationService = new TransliterationService();

export default transliterationService;