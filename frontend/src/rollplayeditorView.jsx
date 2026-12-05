import React from 'react';
import ReactDOM from 'react-dom/client';

import '../public/css/rollplayeditor.css';

import '../public/js/rollplayeditor.js';

function RollPlayEditorView() {

  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (
    <h2>Roll Play Editor</h2>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RollPlayEditorView />
  </React.StrictMode>
);