import { useState } from "react";
import "./App.css";

function App() {
  const [requirement, setRequirement] = useState("");
  const [generatedStory, setGeneratedStory] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = (event) => {
    event.preventDefault();

    if (!requirement.trim()) {
      setError("Please enter a requirement.");
      setGeneratedStory("");
      return;
    }

    setError("");

    // Temporary output.
    // Later, Spring Boot and Gemini AI will generate this.
    setGeneratedStory(requirement.trim());
  };

  return (
    <div className="app-container">
      <h1>AI User Story Generator</h1>

      <p className="subtitle">
        Convert business requirements into user stories
        using AI.
      </p>

      <form onSubmit={handleGenerate}>
        <label htmlFor="requirement">
          Enter Business Requirement
        </label>

        <textarea
          id="requirement"
          rows="5"
          placeholder="Example: Customer should be able to download invoices."
          value={requirement}
          onChange={(event) => {
            setRequirement(event.target.value);
            setError("");
          }}
        />

        {error && <p className="error" role="alert">{error}</p>}

        <button type="submit">
          Generate User Story
        </button>
      </form>

      {generatedStory && (
        <div className="result">
          <h2>Your Requirement</h2>
          <p>{generatedStory}</p>
        </div>
      )}
    </div>
  );
}

export default App;