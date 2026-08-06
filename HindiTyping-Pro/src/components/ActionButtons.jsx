import { copyText } from "../services/clipboard";
import { downloadText } from "../services/download";

function ActionButtons({
  hindiText,
  setEnglishText,
  setHindiText,
}) {

  function handleClear() {
    setEnglishText("");
    setHindiText("");
  }

  async function handleCopy() {
    const success = await copyText(hindiText);

    if (success) {
      alert("Copied Successfully!");
    } else {
      alert("Nothing to copy!");
    }
  }

  function handleDownload() {
    if (!hindiText.trim()) {
      alert("Nothing to download!");
      return;
    }

    downloadText(hindiText);
  }

  return (
    <div className="buttons">

      <button onClick={handleCopy}>
        📋 Copy
      </button>

      <button onClick={handleClear}>
        🗑 Clear
      </button>

      <button onClick={handleDownload}>
        ⬇ Download
      </button>

    </div>
  );
}

export default ActionButtons;