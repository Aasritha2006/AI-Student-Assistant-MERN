import React, { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("explain");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input) return;

    setLoading(true);
    setResponse("");

    try {
      const res = await axios.post("http://localhost:5000/api/ai", {
        text: input,
        mode: mode
      });

      setResponse(res.data.result);
    } catch (error) {
      setResponse("Error generating response.");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>🤖 AI Student Assistant</h2>

        <textarea
          style={styles.textarea}
          rows="5"
          placeholder="Enter your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <select
          style={styles.select}
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="explain">Explain a concept</option>
        </select>

        <button style={styles.button} onClick={handleSubmit}>
          Generate Response
        </button>

        {loading && <p style={styles.loading}>Generating response...</p>}

        {response && (
          <div style={styles.responseBox}>
            <h3>Response:</h3>
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "linear-gradient(to right, #667eea, #764ba2)",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial"
  },
  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "500px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  heading: {
    color: "#4c51bf",
    marginBottom: "20px"
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "15px",
    fontSize: "14px"
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "15px"
  },
  button: {
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    width: "100%"
  },
  loading: {
    color: "#ff9800",
    marginTop: "10px"
  },
  responseBox: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f3f4f6",
    borderRadius: "8px",
    textAlign: "left"
  }
};

export default App;