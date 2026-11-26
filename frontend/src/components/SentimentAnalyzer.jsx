import React, { useState } from 'react';
import { Send, Loader } from 'lucide-react';
import '../styles/SentimentAnalyzer.css';

export default function SentimentAnalyzer({ onAnalyze, isLoading }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    if (text.trim().length < 3) {
      setError('Text must be at least 3 characters long');
      return;
    }

    setError('');
    await onAnalyze(text);
  };

  const handleClear = () => {
    setText('');
    setError('');
  };

  const exampleTexts = [
    'I love this product! It is amazing and works perfectly.',
    'This is terrible. I hate it. Worst purchase ever.',
    'It is okay, nothing special but it works.',
  ];

  const handleExample = (example) => {
    setText(example);
  };

  return (
    <div className="sentiment-analyzer">
      <div className="analyzer-header">
        <h2>Sentiment Analysis</h2>
        <p>Enter text or tweet to analyze its sentiment</p>
      </div>

      <form onSubmit={handleSubmit} className="analyzer-form">
        <div className="input-group">
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError('');
            }}
            placeholder="Enter text here... (e.g., tweets, reviews, feedback)"
            className="text-input"
            rows="5"
            disabled={isLoading}
          />
          <div className="char-count">
            {text.length} / 5000 characters
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className="btn btn-primary"
          >
            {isLoading ? (
              <>
                <Loader size={18} className="spinner" />
                Analyzing...
              </>
            ) : (
              <>
                <Send size={18} />
                Analyze Sentiment
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading}
            className="btn btn-secondary"
          >
            Clear
          </button>
        </div>
      </form>

      <div className="examples-section">
        <h3>Try Examples:</h3>
        <div className="examples-grid">
          {exampleTexts.map((example, idx) => (
            <button
              key={idx}
              onClick={() => handleExample(example)}
              disabled={isLoading}
              className="example-btn"
              title={example}
            >
              Example {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
