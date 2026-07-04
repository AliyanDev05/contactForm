import { useState } from "react";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Form from "./components/Form";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Navbar />
      <Contact />
    </div>
  );
}

export default App;
