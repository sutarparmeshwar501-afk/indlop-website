import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import AdminApp from './AdminApp';

const container = document.getElementById('admin-root');
if (container) {
  const root = createRoot(container);
  root.render(<BrowserRouter basename="/admin"><AdminApp /></BrowserRouter>);
}
