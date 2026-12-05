import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/rollplayAI.css';

import '../public/js/rollplayAI.js';

function RollPlayAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Roll Play AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RollPlayAIView />
  </React.StrictMode>
);