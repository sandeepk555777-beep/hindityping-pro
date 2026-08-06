import { useState } from "react";

function TypingBox() {

  const [englishText, setEnglishText] = useState("");

  return (

    <div>

      <div className="typing-container">

        <textarea
          placeholder="Type English here..."
          value={englishText}
          onChange={(e) => setEnglishText(e.target.value)}
        />

        <textarea
          placeholder="Hindi Translation..."
          readOnly
        />

      </div>

      <br />

      <h3>Characters : {englishText.length}</h3>

      <h3>
        Words :
        {
          englishText.trim() === ""
            ? 0
            : englishText.trim().split(/\s+/).length
        }
      </h3>

    </div>

  );

}

export default TypingBox;