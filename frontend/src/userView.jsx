import React from 'react';
import ReactDOM from 'react-dom/client';
import UserPanel from "./components/users/UserPanel";

// We import the CSS for this page; this is not strictly necessary since we are using React.
// The code is specific to each individual component.
import '../public/css/users.css';
import '../public/js/users.js';

const THIS_HOST = import.meta.env.VITE_THIS_HOST || '127.0.0.1';
const THIS_PORT = import.meta.env.VITE_THIS_PORT || '4502';
const THIS_URL = `http://${THIS_HOST}:${THIS_PORT}`;

// Component : UserView
function UserView() {
  
  const data = window.__INITIAL_DATA__ || {};
  if (data.title) document.title = data.title;

  return (

    // We load the UserPanel component
    <UserPanel 
      initialUsers={data.usersList || []} 
      initialShowingActive={data.showingActive ?? true} 
      THIS_URL={THIS_URL}
    />
  );
}

// Take your <UserView /> component (along with everything it contains) 
// and render it inside a specific HTML container.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UserView />
  </React.StrictMode>
);