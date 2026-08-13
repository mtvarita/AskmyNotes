import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Welcome to React");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Language Switcher</h1>

      <button onClick={() => setMessage("Welcome to React")}>
        English
      </button>

      <button
        onClick={() => setMessage("రియాక్ట్‌కు స్వాగతం")}
        style={{ marginLeft: "10px" }}
      >
        Telugu
      </button>

      <h2>{message}</h2>
    </div>
  );
}

export default App;