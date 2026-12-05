import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/characterAI.css';

import '../public/js/characterAI.js';

function CharacterAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Character Animations AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CharacterAIView />
  </React.StrictMode>
);