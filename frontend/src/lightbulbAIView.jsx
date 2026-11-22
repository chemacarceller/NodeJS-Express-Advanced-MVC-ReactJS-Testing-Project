import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/lightbulbAI.css';

import '../public/js/lightbulbAI.js';

function LightBulbAIView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Colored Light Bulb AI</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LightBulbAIView />
  </React.StrictMode>
);