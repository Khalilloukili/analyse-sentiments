import React from 'react';
import { ThumbsUp, ThumbsDown, Copy, CheckCircle } from 'lucide-react';
import '../styles/ResultDisplay.css';

export default function ResultDisplay({ result, analysis }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const text = `Text: "${analysis}"\nSentiment: ${result.sentiment}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!result) return null;

  const isPositive = result.sentiment === 'Positive';
  const confidence = result.confidence ?? 0;

  return (
    <div className={`result-display ${isPositive ? 'positive' : 'negative'}`}>
      <div className="result-header">
        <div className="sentiment-badge">
          {isPositive ? (
            <ThumbsUp className="icon positive-icon" />
          ) : (
            <ThumbsDown className="icon negative-icon" />
          )}
          <span className="sentiment-label">{result.sentiment}</span>
        </div>
        <button onClick={handleCopy} className="copy-btn" title="Copy result">
          {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
        </button>
      </div>

      <div className="confidence-section">
        <div className="confidence-header">
          <span>Confidence Level</span>
          <span className="confidence-value">{confidence}%</span>
        </div>
        <div className="confidence-bar">
          <div
            className={`confidence-fill ${isPositive ? 'positive' : 'negative'}`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      <div className="analyzed-text">
        <h3>Analyzed Text:</h3>
        <p className="text-preview">"{analysis}"</p>
      </div>

      <div className="result-info">
        <div className="info-item">
          <span className="info-label">Sentiment Type</span>
          <span className={`info-value ${isPositive ? 'positive-text' : 'negative-text'}`}>
            {isPositive ? 'Positive' : 'Negative'}
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Detection Method</span>
          <span className="info-value">TF-IDF + Logistic Regression</span>
        </div>
      </div>
    </div>
  );
}
