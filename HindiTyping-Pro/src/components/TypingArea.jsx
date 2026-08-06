function TypingArea({
  englishText,
  setEnglishText,
  hindiText,
}) {
  return (
    <div className="typing-area">
      <textarea
        placeholder="Type English here..."
        value={englishText}
        onChange={(e) => setEnglishText(e.target.value)}
      />

      <textarea
        placeholder="Hindi Output"
        value={hindiText}
        readOnly
      />
    </div>
  );
}

export default TypingArea;