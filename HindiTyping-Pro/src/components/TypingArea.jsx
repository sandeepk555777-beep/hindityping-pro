function TypingArea({
  englishText,
  setEnglishText,
  hindiText,
}) {

  return (

    <div className="typing-container">

      <div className="box">

        <h3>English Typing</h3>

        <textarea
          value={englishText}
          onChange={(e) => setEnglishText(e.target.value)}
          placeholder="Type here..."
        />

      </div>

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

