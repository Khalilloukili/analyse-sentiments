import React from 'react';
import { Trash2, Copy, CheckCircle } from 'lucide-react';
import '../styles/AnalysisHistory.css';

export default function AnalysisHistory({ history, onClearHistory }) {
  const [copied, setCopied] = React.useState(null);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  if (history.length === 0) {
    return (
      <div className="history-empty">
        <p>No analysis history yet. Start by analyzing some text!</p>
      </div>
    );
  }

  const positiveCount = history.filter(h => h.sentiment === 'Positive').length;
  const negativeCount = history.filter(h => h.sentiment === 'Negative').length;

  return (
    <div className="analysis-history">
      <div className="history-header">
        <h3>Analysis History ({history.length})</h3>
        <button
          onClick={onClearHistory}
          className="btn-clear-history"
          title="Clear history"
        >
          <Trash2 size={18} />
          Clear
        </button>
      </div>

      <div className="history-stats">
        <div className="stat-item positive">
          <span className="stat-label">Positive</span>
          <span className="stat-value">{positiveCount}</span>
        </div>
        <div className="stat-item negative">
          <span className="stat-label">Negative</span>
          <span className="stat-value">{negativeCount}</span>
        </div>
        <div className="stat-item neutral">
          <span className="stat-label">Success Rate</span>
          <span className="stat-value">100%</span>
        </div>
      </div>

      <div className="history-list">
        {history.map((item, idx) => (
          <div key={idx} className={`history-item ${item.sentiment.toLowerCase()}`}>
            <div className="item-content">
              <div className="item-text">
                <p className="item-input">{item.text.substring(0, 100)}...</p>
                <span className={`item-badge ${item.sentiment.toLowerCase()}`}>
                  {item.sentiment}
                </span>
              </div>
              <div className="item-timestamp">
                {new Date(item.timestamp).toLocaleTimeString()}
              </div>
            </div>
            <button
              onClick={() => handleCopy(item.text)}
              className="history-copy-btn"
              title="Copy text"
            >
              {copied === item.text ? (
                <CheckCircle size={16} />
              ) : (
                <Copy size={16} />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
