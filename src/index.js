import React from 'react';
import ReactDOM from 'react-dom/client';
import PrincipalRoute from './routers/PrincipalRoute';
import { AuthProvider } from './context/AuthContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <PrincipalRoute />
    </AuthProvider>
  </React.StrictMode>
);
