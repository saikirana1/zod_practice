import { useState } from "react";

import "./App.css";
import ZodPractice from "./ZodPractice";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>hi</h1>
      <ZodPractice />
    </>
  );
}

export default App;
