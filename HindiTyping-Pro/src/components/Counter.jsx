function Counter({ englishText }) {

  const characters = englishText.length;

  const words =
    englishText.trim() === ""
      ? 0
      : englishText.trim().split(/\s+/).length;

  return (
    <div className="counter">

      <span>Characters : {characters}</span>

      <span>Words : {words}</span>

    </div>
  );
}

export default Counter;