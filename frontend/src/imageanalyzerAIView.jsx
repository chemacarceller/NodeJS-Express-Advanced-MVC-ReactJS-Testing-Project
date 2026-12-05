import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/imageanalyzerAI.css';

import '../public/js/imageanalyzerAI.js';

function ImageAnalyzerAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Image Analyzer AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ImageAnalyzerAIView />
  </React.StrictMode>
);