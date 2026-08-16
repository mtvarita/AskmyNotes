import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("");

  const handleFileChange = async (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) {
      setStatus("No file selected.");
      return;
    }

    setStatus(`Uploading ${selectedFile.name}...`);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("http://localhost:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setStatus(data.message || "Upload complete!");

    } catch (error) {
      console.error(error);
      setStatus("Failed to upload file.");
    }
  };

  const askQuestion = async () => {

    if (!question.trim()) {
      setStatus("Please enter a question.");
      return;
    }

    setStatus("Generating answer...");
    setAnswer("");

    try {
      const response = await fetch(
        "http://localhost:8000/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: question,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      setAnswer(data.answer);

      setStatus("Done!");

    } catch (error) {
      console.error(error);
      setAnswer("Unable to connect to backend.");
      setStatus("Backend connection error.");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>

      <h1>📚 AskMyNotes</h1>

      <h2>Upload Your Notes</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      <p>{status}</p>

      <h2>Ask a Question</h2>

      <textarea
        rows="5"
        placeholder="Type your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
        }}
      />

      <br />
      <br />

      <button onClick={askQuestion}>
        Ask My Notes
      </button>

      <h2>Answer</h2>

      <p>{answer}</p>

    </div>
  );
}

export default App;