function TypingBox() {
  return (
    <div className="typing-container">

      <textarea
        placeholder="Type English here..."
      ></textarea>

      <textarea
        placeholder="Hindi Translation..."
        readOnly
      ></textarea>

    </div>
  );
}

export default TypingBox;