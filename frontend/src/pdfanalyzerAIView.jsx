import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/pdfanalyzerAI.css';

import '../public/js/pdfanalyzerAI.js';

function PDFAnalyzerAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>PDF Analyzer AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PDFAnalyzerAIView />
  </React.StrictMode>
);