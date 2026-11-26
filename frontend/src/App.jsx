import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import SentimentAnalyzer from './components/SentimentAnalyzer';
import ResultDisplay from './components/ResultDisplay';
import AnalysisHistory from './components/AnalysisHistory';
import Statistics from './components/Statistics';
import sentimentService from './api/sentimentService';
import './styles/App.css';

export default function App() {
  const [result, setResult] = useState(null);
  const [currentAnalysis, setCurrentAnalysis] = useState('');
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiStatus, setApiStatus] = useState('checking');
  const [activeTab, setActiveTab] = useState('analyzer');

  // Check API status on mount
  useEffect(() => {
    const checkAPI = async () => {
      try {
        await sentimentService.healthCheck();
        setApiStatus('connected');
      } catch (err) {
        setApiStatus('disconnected');
        setError('API server is not running. Please start the API on http://localhost:8000');
      }
    };

    checkAPI();

    // Load history from localStorage
    const savedHistory = localStorage.getItem('sentimentHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('sentimentHistory', JSON.stringify(history));
  }, [history]);

  const handleAnalyze = async (text) => {
    if (apiStatus !== 'connected') {
      setError('API is not available. Please ensure the server is running on http://localhost:8000');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const data = await sentimentService.analyzeSentiment(text);
      
      setResult(data);
      setCurrentAnalysis(text);

      // Add to history
      const newHistoryItem = {
        text: text,
        sentiment: data.sentiment,
        timestamp: new Date().toISOString(),
      };

      setHistory([newHistoryItem, ...history.slice(0, 99)]); // Keep last 100 analyses
    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all analysis history?')) {
      setHistory([]);
      setResult(null);
      setCurrentAnalysis('');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Sentiment Analysis</h1>
            <p>AI-powered sentiment detection and visualization</p>
          </div>
          <div className={`api-status ${apiStatus}`}>
            {apiStatus === 'connected' ? (
              <>
                <CheckCircle size={20} />
                <span>API Connected</span>
              </>
            ) : apiStatus === 'checking' ? (
              <>
                <div className="spinner-small"></div>
                <span>Checking...</span>
              </>
            ) : (
              <>
                <AlertCircle size={20} />
                <span>API Disconnected</span>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-alert">
            <AlertCircle size={20} />
            <div>
              <strong>Error:</strong> {error}
            </div>
            <button
              onClick={() => setError('')}
              className="close-btn"
            >
              ×
            </button>
          </div>
        )}

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'analyzer' ? 'active' : ''}`}
            onClick={() => setActiveTab('analyzer')}
          >
            Analyzer
          </button>
          <button
            className={`tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History ({history.length})
          </button>
          <button
            className={`tab ${activeTab === 'statistics' ? 'active' : ''}`}
            onClick={() => setActiveTab('statistics')}
          >
            Statistics
          </button>
        </div>

        <div className="content">
          {activeTab === 'analyzer' && (
            <div className="analyzer-section">
              <SentimentAnalyzer onAnalyze={handleAnalyze} isLoading={isLoading} />
              {result && (
                <ResultDisplay result={result} analysis={currentAnalysis} />
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <AnalysisHistory
              history={history}
              onClearHistory={handleClearHistory}
            />
          )}

          {activeTab === 'statistics' && (
            <Statistics history={history} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Sentiment Analysis Tool © 2026 | Powered by Machine Learning</p>
      </footer>
    </div>
  );
}
