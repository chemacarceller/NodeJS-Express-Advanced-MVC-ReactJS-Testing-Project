import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/myrubricAI.css';

import '../public/js/myrubricAI.js';

function MyRubricAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>My Rubric AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MyRubricAIView />
  </React.StrictMode>
);