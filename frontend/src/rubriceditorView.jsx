import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/rubriceditor.css';

import '../public/js/rubriceditor.js';

function RubricEditorView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Rubric Editor</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RubricEditorView />
  </React.StrictMode>
);