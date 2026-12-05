import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/rubricAI.css';

import '../public/js/rubricAI.js';

function RubricAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Rubric AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RubricAIView />
  </React.StrictMode>
);