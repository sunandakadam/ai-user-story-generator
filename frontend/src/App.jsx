import { useState } from "react";
import "./App.css";

function App() {
  const MAX_CHARACTERS = 500;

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
    setGeneratedStory(requirement.trim());
  };

  const handleClear = () => {
    setRequirement("");
    setGeneratedStory("");
    setError("");
  };

  return (
    <div className="app-container">
      <h1>AI User Story Generator</h1>

      <p className="subtitle">
        Convert business requirements into user stories using AI.
      </p>

      <form onSubmit={handleGenerate}>
        <label htmlFor="requirement">
          Enter Business Requirement
        </label>

        <textarea
          id="requirement"
          rows="5"
          maxLength={MAX_CHARACTERS}
          placeholder="Example: Customer should be able to download invoices."
          value={requirement}
          onChange={(event) => {
            setRequirement(event.target.value);
            setError("");
          }}
        />

        <div className="character-counter">
          {requirement.length} / {MAX_CHARACTERS} characters
        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <div className="button-group">
          <button type="submit" className="generate-btn">
            Generate User Story
          </button>

          <button
            type="button"
            className="clear-btn"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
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