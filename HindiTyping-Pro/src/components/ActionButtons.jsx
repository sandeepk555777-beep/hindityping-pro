function ActionButtons({
  englishText,
  hindiText,
  setEnglishText,
  setHindiText,
}) {

  function clearText() {
    setEnglishText("");
    setHindiText("");
  }

  async function copyText() {

    if (hindiText.trim() === "") {
      alert("Nothing to copy!");
      return;
    }

    try {
      await navigator.clipboard.writeText(hindiText);
      alert("Copied Successfully!");
    } catch {
      alert("Copy Failed!");
    }

  }

  function downloadText() {

    if (hindiText.trim() === "") {
      alert("Nothing to download!");
      return;
    }

    const blob = new Blob([hindiText], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "hindityping.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (

    <div className="buttons">

      <button onClick={copyText}>📋 Copy</button>

      <button onClick={clearText}>🗑 Clear</button>

      <button onClick={downloadText}>⬇ Download</button>

    </div>

  );

}

export default ActionButtons;