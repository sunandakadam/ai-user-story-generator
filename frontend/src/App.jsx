import { useState } from "react";
import "./App.css";

function App() {
  const MAX_CHARACTERS = 500;

  const [requirement, setRequirement] = useState("");
  const [generatedStory, setGeneratedStory] = useState(null);
  const [error, setError] = useState("");

  const handleGenerate = (event) => {
    event.preventDefault();

    if (!requirement.trim()) {
      setError("Please enter a requirement.");
      setGeneratedStory(null);
      return;
    }

    setError("");

    // Temporary sample response.
    // Later, this will come from Spring Boot + Gemini AI.
    const sampleResponse = {
      userStory:
        `As a user, I want ${requirement.trim()} so that I can complete my task.`,

      acceptanceCriteria: [
        "The user can access the required functionality.",
        "The system processes the request successfully.",
        "An appropriate message is displayed if the operation fails."
      ],

      testCases: [
        "Verify the functionality works with valid input.",
        "Verify the system handles invalid input.",
        "Verify the expected result is displayed."
      ]
    };

    setGeneratedStory(sampleResponse);
  };

  const handleClear = () => {
    setRequirement("");
    setGeneratedStory(null);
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
          <h2>Generated User Story</h2>
          <p>{generatedStory.userStory}</p>

          <h3>Acceptance Criteria</h3>
          <ol>
            {generatedStory.acceptanceCriteria.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ol>

          <h3>Test Cases</h3>
          <ol>
            {generatedStory.testCases.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

export default App;