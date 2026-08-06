import "./App.css";
import Navbar from "./components/Navbar";
import TypingBox from "./components/TypingBox";

function App() {
  return (
    <>
      <Navbar />

      <div className="container">
        <TypingBox />
      </div>
    </>
  );
}

export default App;