function TypingArea({
  englishText,
  setEnglishText,
  hindiText,
  suggestions = [],
  onSuggestionClick = () => {},
}) {
  return (
    <div className="typing-container">

      {/* English Box */}
      <div className="box">

        <h3>English Typing</h3>

        <textarea
          value={englishText}
          onChange={(e) => setEnglishText(e.target.value)}
          placeholder="Type here..."
        />

        {suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.map((item, index) => (
              <button
                key={index}
                className="suggestion-btn"
                onClick={() => onSuggestionClick(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* Hindi Box */}
      <div className="box">

        <h3>Hindi Output</h3>

        <textarea
          value={hindiText}
          readOnly
        />

      </div>

    </div>
  );
}

export default TypingArea;